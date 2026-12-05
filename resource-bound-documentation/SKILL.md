---
name: resource-bound-documentation
description: Erstellt und pflegt Dokumentation direkt neben Projektressourcen mit lokalen Gruppen- und Ordnerdokumenten sowie verlinkten Wegweisern für Agents. Nutze den Skill zur Einführung dieses Systems, bei Änderungen in entsprechend dokumentierten Projekten oder für einen Dokumentationsaudit.
---

# Resource Bound Documentation
Dokumentiere Ressourcen dort, wo sie liegen, und führe Agents über lokale Wegweiser zum relevanten Bereich.

## Verbindliches Schema

- Gruppiere Dateien im selben Ordner nach ihrem Namen bis zum ersten Punkt: `sword.ts` und `sword.test.ts` gehören zu `sword`.
- Jede Gruppe erhält im selben Ordner `<gruppe>-documentation.md`. Nenne darin jede Datei der Gruppe in Backticks und beschreibe kurz ihre konkrete Aufgabe.
- Ordner mit mehreren Dateien erhalten `<ordnername>-documentation.md`. Für durchgehende Navigation verwende auch in übrigen berücksichtigten Ordnern eine lokale Ordner-Doku. Wenn eine Gruppe wie der Ordner heißt, übernimmt diese eine Datei beide Rollen.
- Innerhalb von `assets/` reicht die jeweilige Ordner-Doku. Nenne jedes Rezept bzw. jede Assetdatei dort mit einem erklärenden Satz; erzeuge keine Gruppendokus für einzelne Assets.
- Jedes Dokument dieses Systems beginnt mit `# name`, gefolgt von einer Kurzbeschreibung direkt in der nächsten Zeile. `name` ist der Gruppen- oder Ordnername, ohne `-documentation.md`.
- Ausgenommen sind `node_modules`, `out`, `dist`, Dotfiles und Dotordner sowie `package.json`, `tsconfig*.json` und `vite.config.*`. Dateien mit dem Suffix `-documentation.md` sind selbst die Dokumentation und lösen keine neuen Ressourcengruppen aus.
- Ordner-Dokus erklären ihren eigenen Bereich und verlinken lokale Gruppendokus und direkte Unterordner. Erzeuge keine zentrale Bibliothek und keine Inhaltskopien.

Lies [references/format.md](references/format.md) für Beispiele, Navigation und die Integration der Prüfkommandos.

## Bestand und Auftrag

Lies zuerst vorhandene `AGENTS.md`, insbesondere „Dokumentation“, und ermittle die Projektwurzel. Erhalte vorhandene Anweisungen und die Sprache des Projekts. Bei einer Namenskollision mit einer bestehenden Doku integriere die Inhalte sorgfältig; überschreibe keine unbekannte Bedeutung.

- **Einführen:** Erfasse die berücksichtigten Ressourcen, erstelle lokale Gruppen- und Ordner-Dokus, verankere den Einstieg und richte die Prüfkommandos ein.
- **Pflegen:** Folge der Ordner-Doku vom Projekteinstieg zum betroffenen Bereich. Lies die geänderten Ressourcen und relevanten Verträge; aktualisiere deren lokale Dokus und betroffene Verweise.
- **Audit:** Prüfe den angefragten Bereich und berichte Lücken mit Pfaden. Bei einem reinen Prüfauftrag keine Dateien ändern und `docs:index` nicht ausführen, weil es Wegweiser schreibt.

## Erklären statt nacherzählen

Beschreibe für jede Datei **was sie tut** und **warum sie gebraucht wird**. Lies dafür Implementierung, Verbraucher, Tests und vorhandene Entscheidungen. Halte den Kontext fest, den ein nachfolgender Agent für Änderungen braucht: Verantwortung, Verträge, Seiteneffekte, Invarianten und überraschende Einschränkungen. Halte belegte Gründe und Vermutungen auseinander. Wenn der historische Entscheidungsgrund unbekannt ist, sage das und beschreibe die belegbare aktuelle Rolle.

Verwende vorhandene Kommentare und Fachdokumente als maßgebliche Detailquellen und verlinke sie aus der lokalen Gruppendoku. Erfinde keine Entscheidungen und kopiere keine komplette API-Referenz. Geheimniswerte und personenbezogene Inhalte gehören nicht in die Doku. Dokumentiere eine Konfiguration über ihre Wirkung, einen Test über den geschützten Vertrag und ein Asset über Verwendung und Herkunft.

## Pflege bei jeder Änderung

Dateianlage, Verhaltensänderung, Umbenennung, Verschiebung und Löschung müssen im selben Arbeitsauftrag die Doku aktuell halten. Entferne veraltete Dateinennungen. Aktualisiere bei Verschiebungen die alte und neue Gruppendoku sowie eingehende Links. Entferne eine nicht mehr benötigte Gruppendoku nur, wenn ihre noch relevanten Erklärungen erhalten sind. Die Ordner-Doku bleibt bestehen, wenn sie als Wegweiser gebraucht wird.

Starte später im lokalen Wurzeldokument und folge nur den relevanten Ordner- und Gruppenlinks. Lies den tatsächlichen Bestand vor einer Änderung; eine Doku kann veraltet sein. Folge bereichsübergreifenden Verträgen gezielt, statt sämtliche Dokus zu laden.

## Projektintegration und Abschluss

Verlinke die lokale Wurzel-Doku aus dem vorhandenen Projekteinstieg. Ergänze die vorhandene `AGENTS.md` unter „Dokumentation“ um das Schema, die Navigation und die Pflegepflicht. Ohne bestehende Agentanweisungen lege eine entsprechende `AGENTS.md` an. Behaupte keine garantierte Erkennung durch alle Agentprodukte.

Richte beim Einführen `docs:index` und `docs:check` nach der Referenz ein; erhalte vorhandene npm-Skripte. `docs:index` aktualisiert ausschließlich die markierten Navigationsabschnitte der lokalen Ordner-Dokus. Es schreibt keine fachlichen Erklärungen und legt fehlende Dokus nicht als inhaltsleere Platzhalter an.

Nach Dateiänderungen immer in dieser Reihenfolge ausführen:

```sh
npm run docs:index
npm run docs:check
```

Eine Änderungsaufgabe ist erst fertig, wenn `docs:check` ohne Fehler durchläuft. Falls Laufzeit oder Projektkommandos fehlen, behebe dies im autorisierten Einführungsumfang; andernfalls melde den konkreten Blocker und behaupte keinen erfolgreichen Abschluss. Der strukturelle Check ersetzt keine fachliche Kontrolle: Prüfe im bearbeiteten Umfang Aussagen, Gründe und Verträge gegen die Ressourcen sowie einen Navigationspfad von der Wurzel zum Änderungsort.
