import { Component, ElementRef, input, signal, viewChild } from "@angular/core";
import { site } from "./data/site";
import { fmt } from "./i18n/config";
import type { Dict } from "./i18n/dictionaries";

@Component({
  selector: "emi-sponsor",
  template: `
    <dialog #dialog class="dialog" aria-labelledby="sponsor-title" (close)="reset()">
      <div class="dialog-head">
        <div><h2 id="sponsor-title">{{t().title}}</h2><p>{{t().intro}}</p></div>
        <button class="dialog-close" [attr.aria-label]="t().close" (click)="dialog.close()">×</button>
      </div>
      @if (result(); as message) {
        <div class="dialog-done" role="status">
          <h3>{{message.title}}</h3>
          <p>{{message.text}}</p>
          @if (message.file) {
            <a [href]="message.file" download="EMI-Tech.txt" class="btn btn-primary">{{t().download}}</a>
          }
          <button class="btn btn-ghost" (click)="dialog.close()">{{t().done}}</button>
        </div>
      } @else {
        <form #form class="form" (submit)="$event.preventDefault(); submit(form)">
          <div class="field-row">
            <label class="field">{{t().organisation}}<input required name="organisation" maxlength="120"></label>
            <label class="field">{{t().contact}}<input required name="contact" maxlength="120"></label>
            <label class="field">{{t().email}}<input type="email" required name="email" maxlength="160"></label>
            <label class="field">{{t().phone}}<input type="tel" name="phone" maxlength="40"></label>
          </div>
          <fieldset class="field checks-field">
            <legend>{{t().support}}</legend>
            <div class="checks">
              @for (option of t().options; track option) {
                <label class="check"><input type="checkbox" name="support" [value]="option"><span>{{option}}</span></label>
              }
            </div>
          </fieldset>
          <label class="field">{{t().message}}<textarea name="message" maxlength="1500" rows="4"></textarea></label>
          <input name="website" hidden tabindex="-1" autocomplete="off">
          @if (error()) { <p class="form-error" role="alert">{{error()}}</p> }
          <div class="form-actions">
            <button class="btn btn-primary" type="submit" [disabled]="sending()">{{sending() ? t().sending : t().submit}}</button>
            <button class="btn btn-ghost" type="button" (click)="dialog.close()">{{t().cancel}}</button>
          </div>
        </form>
      }
    </dialog>
  `,
})
export class Sponsor {
  readonly t = input.required<Dict["sponsor"]>();
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>("dialog");
  readonly sending = signal(false);
  readonly error = signal("");
  readonly result = signal<{title: string; text: string; file?: string} | null>(null);
  private request?: AbortController;

  open() {
    this.dialog().nativeElement.showModal();
  }

  reset() {
    this.request?.abort();
    this.sending.set(false);
    this.error.set("");
    this.result.set(null);
  }

  async submit(form: HTMLFormElement) {
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const payload = {
      organisation: value("organisation"), contact: value("contact"), email: value("email"),
      phone: value("phone"), support: data.getAll("support"), message: value("message"), website: value("website"),
    };
    const t = this.t();
    this.sending.set(true);
    this.error.set("");
    const controller = this.request = new AbortController();
    try {
      const res = await fetch("/api/sponsor", {
        method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload), signal: controller.signal,
      });
      if (res.ok) this.result.set({title: t.sentTitle, text: t.sentText});
      else if (res.status === 503) {
        const summary = Object.entries(t.summary)
          .filter(([key]) => String(payload[key as keyof typeof payload]))
          .map(([key, label]) => label + " : " + payload[key as keyof typeof payload]);
        const body = encodeURIComponent([...summary, "", payload.message].join("\n"));
        if (site.email) {
          const subject = encodeURIComponent(fmt(t.mailSubject, {org: payload.organisation}));
          location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
          this.result.set({title: t.mailTitle, text: t.mailText});
        } else {
          this.result.set({title: t.draftTitle, text: t.draftText, file: "data:text/plain;charset=utf-8," + body});
        }
      } else this.error.set(res.status === 400 ? t.errInvalid : t.errServer);
    } catch {
      if (!controller.signal.aborted) this.error.set(t.errNetwork);
    } finally {
      if (!controller.signal.aborted) this.sending.set(false);
    }
  }
}
