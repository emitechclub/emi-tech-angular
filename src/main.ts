import { Component, ElementRef, signal, viewChild } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { domains, navIds, site } from "./data/site";
import { dictionaries } from "./i18n/dictionaries";
import { Terminal } from "./terminal.component";
import { Sponsor } from "./sponsor.component";

@Component({
  selector: "emi-root",
  imports: [Terminal, Sponsor],
  templateUrl: "./home.html",
  host: { "(document:keydown.escape)": "menu.set(false)" },
})
class Home {
  readonly fr = !location.pathname.startsWith("/en");
  readonly t = dictionaries[this.fr ? "fr" : "en"];
  readonly menu = signal(false);
  readonly nav = navIds;
  readonly domains = domains;
  readonly selected = signal(0);
  readonly site = site;
  readonly links = [
    ["LinkedIn", site.linkedin], ["Instagram", site.instagram], ["GitHub", site.github],
  ];
  readonly events = this.fr ? [
    ["Décembre 2026", "CTF local", "1 journée · Niveau intermédiaire", "Une compétition à l’EMI ouverte à toutes les catégories."],
    ["Avril 2027", "CTF interuniversitaire", "2 jours · Équipes de 4 à 6", "Forme une équipe avec tes camarades pour relever les défis de cybersécurité."],
  ] : [
    ["December 2026", "Local CTF", "1 day · Intermediate", "A competition at EMI open to all categories."],
    ["April 2027", "Inter-university CTF", "2 days · Teams of 4 to 6", "Build a team with your classmates to solve cybersecurity challenges."],
  ];
  readonly terminal = viewChild.required(Terminal);
  readonly sponsor = viewChild.required(Sponsor);
  readonly tabs = viewChild.required<ElementRef<HTMLElement>>("tabs");

  constructor() {
    document.documentElement.lang = this.t.htmlLang;
    document.title = "EMI Tech | " + this.t.school;
    const meta = document.createElement("meta");
    meta.name = "description";
    meta.content = this.t.description;
    document.head.append(meta);
  }

  moveTab(event: KeyboardEvent) {
    const last = domains.length - 1;
    const keys: Record<string, number> = {
      ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1,
      Home: -this.selected(), End: last - this.selected(),
    };
    const step = keys[event.key];
    if (step === undefined) return;
    event.preventDefault();
    this.selected.set((this.selected() + step + domains.length) % domains.length);
    this.tabs().nativeElement.querySelectorAll("button")[this.selected()].focus();
  }
}

bootstrapApplication(Home).catch(console.error);
