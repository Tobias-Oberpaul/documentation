# Resource Bound Documentation
Ein wiederverwendbarer Skill für Agent-Dokumentation direkt bei den Ressourcen eines Projekts.

Dateien mit gleichem Namen bis zum ersten Punkt teilen sich eine lokale `<gruppe>-documentation.md`. Die Ordner-Doku erklärt ihren eigenen Bereich und verlinkt Gruppen und direkte Unterordner. Agents folgen diesen Wegweisern bis zum relevanten Ort, ohne vorher die gesamte Projektdokumentation zu lesen.

Erklärungen bleiben neben Code, Tests, Konfiguration, Rezepten und Assets. Sie halten fest, was eine Ressource macht, warum sie gebraucht wird und welche Verträge bei Änderungen zählen. Unbekannte Entscheidungsgründe werden als offen markiert. Es entsteht keine separate Dokumentationsbibliothek.

Die erzeugte Projektdokumentation richtet sich ausschließlich an Agents. Sie liefert knappen Änderungskontext: Zuständigkeit, relevante Produzenten und Verbraucher, nicht offensichtliche Verträge und konkrete Prüfwege. Die Wegweiser zeigen die Kurzbeschreibung jedes Ziels, damit ein Agent den passenden Bereich vor dem Öffnen auswählen kann. Kleine Gründe stehen in der lokalen Gruppendoku; folgenreiche Entscheidungen können eine dort verlinkte lokale ADR bekommen.

## Einstieg

- [Lokaler Projektwegweiser](documentation-documentation.md)
- [Installierbarer Skill](resource-bound-documentation/SKILL.md)
- [Formatbeispiele und Integration](resource-bound-documentation/references/format.md)
- [Verbindliche Projektregel](AGENTS.md#dokumentation)

## Installation

Kopiere den vollständigen Ordner `resource-bound-documentation/` in das Skill-Verzeichnis deines Agents, für Codex beispielsweise `~/.codex/skills/resource-bound-documentation/`. Das Repository ist das Distributionsprojekt; der Unterordner ist der installierbare Skill. Er benötigt keine GitHub-Verbindung und keine projektspezifischen Abhängigkeiten.

Beispielaufträge:

```text
Nutze $resource-bound-documentation, um dieses Projekt erstmals zu dokumentieren.
Pflege mit $resource-bound-documentation die Doku zu meinen Dateiänderungen.
Prüfe mit $resource-bound-documentation die bestehende Projektdokumentation.
```

Bei der Einführung richtet der Skill lokale Dokus, den Verweis in den Projektanweisungen und die npm-Kommandos ein. Andere Agents nutzen die lokale `AGENTS.md` und die Markdown-Dokus; die automatische Erkennung ihrer Anweisungsdateien hängt vom Agent ab.

## Sparsamer Abschluss pro Prompt

Der Agent führt nach einem Prompt mit Dateiänderungen einmal `npm run --silent docs:finish` aus. Die [lokale Abschlussroutine](resource-bound-documentation/scripts/finish-documentation.md) ruft `docs:index` und `docs:check` nacheinander auf. Erfolgreiche Einzelausgaben bleiben beim Skript; zurück kommt nur eine kurze Erfolgszeile. Es gibt keinen Modellaufruf im Skript und keine zusätzliche AI-Prüfrunde bei Erfolg. Reine Fragen lösen keinen Dokumentationslauf aus.

Der Agent liest und pflegt nur die betroffenen lokalen Dokus. Wenn deren Aussagen korrekt bleiben, ist keine Dokuänderung nötig. Die fachliche Aktualität bleibt Teil der normalen Änderungsarbeit.

Da der Agent seine Dateiänderungen kennt, braucht der Abschluss keinen Start-Hook, keine Git-Snapshots und keinen Sitzungszustand. Die [Formatreferenz](resource-bound-documentation/references/format.md) beschreibt die Einrichtung der drei npm-Kommandos in weiteren Projekten. Das Auslösen bleibt eine verbindliche Agentregel; eine unabhängig erkennende Lifecycle-Überwachung ist nicht eingerichtet.

## Prüfung dieses Repos

Voraussetzung ist Node.js ab Version 18 mit npm. Keine Installation von Paketen nötig.

```sh
npm run --silent docs:finish
npm test
```

`docs:index` aktualisiert nur Navigationsblöcke in lokalen Ordner-Dokus. `docs:check` prüft Struktur und Dateiverweise. Zweck, Entscheidungsgründe und fachliche Verträge müssen zusätzlich gegen den tatsächlichen Bestand geprüft werden.
