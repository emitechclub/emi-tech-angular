import { Component, ElementRef, input, signal, viewChild } from "@angular/core";
import type { Dict } from "./i18n/dictionaries";
import { execute, LineData } from "./terminal";

@Component({
  selector: "emi-terminal",
  template: `
    <div class="terminal" id="terminal" role="region" [attr.aria-label]="t().region">
      <div class="terminal-bar"><span class="terminal-mark"></span>emitech&#64;emi:~</div>
      <div class="terminal-body">
        <div #output class="terminal-out" role="log">
          @for (line of lines(); track $index) {
            <div class="t-line t-{{line.kind}}">
              @if (line.href) { <a [href]="line.href">{{line.text}}</a> }
              @else { {{line.text}} }
            </div>
          }
        </div>
        <form class="terminal-input" (submit)="$event.preventDefault(); run(command.value)">
          <span class="t-prompt">&gt;</span>
          <input #command [attr.aria-label]="t().input" autocomplete="off" spellcheck="false"
            (keydown.arrowup)="recall(-1)" (keydown.arrowdown)="recall(1)">
        </form>
      </div>
      <div class="terminal-chips">
        @for (cmd of t().chips; track cmd) { <button (click)="run(cmd)">{{cmd}}</button> }
      </div>
    </div>
  `,
})
export class Terminal {
  readonly t = input.required<Dict["terminal"]>();
  readonly lines = signal<LineData[]>([]);
  readonly command = viewChild.required<ElementRef<HTMLInputElement>>("command");
  readonly output = viewChild.required<ElementRef<HTMLElement>>("output");
  private history: string[] = [];
  private cursor = 0;

  ngOnInit() {
    this.lines.set([{kind: "dim", text: this.t().bootEnd}]);
  }

  recall(step: number) {
    this.cursor = Math.max(0, Math.min(this.history.length, this.cursor + step));
    this.command().nativeElement.value = this.history[this.cursor] ?? "";
  }

  run(value: string) {
    const cmd = value.trim();
    if (!cmd) return;
    const result = execute(cmd, this.t());
    this.history.push(cmd);
    this.cursor = this.history.length;
    this.lines.update(lines => result.clear ? [] : [
      ...lines, {kind: "cmd", text: "> " + cmd}, ...result.lines,
    ].slice(-150) as LineData[]);
    const field = this.command().nativeElement;
    field.value = "";
    field.focus({preventScroll: true});
    requestAnimationFrame(() => {
      const output = this.output().nativeElement;
      output.scrollTop = output.scrollHeight;
    });
  }

  challenge() {
    this.run("ctf");
    this.output().nativeElement.closest(".terminal")?.scrollIntoView({block: "center"});
  }
}
