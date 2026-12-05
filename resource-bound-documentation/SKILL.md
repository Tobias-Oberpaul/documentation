---
name: resource-bound-documentation
description: Erstellt und pflegt ressourcennahe Dokumentation für Agents mit Aufgabenwegen, Verantwortlichkeiten, Änderungsfolgen und belegten Entscheidungen. Nutze den Skill zur Einführung lokaler Gruppen- und Ordnerdokus, zur Pflege bei Ressourcenänderungen oder für einen Dokumentationsaudit.
---

# Resource Bound Documentation
Dokumentiere für nachfolgende Agents: Sie sollen den Änderungsort finden, Abhängigkeiten erkennen und die geltenden Verträge erhalten können. Die Dokumentation liegt bei den Ressourcen.

## Verbindliches Schema

- Gruppiere Dateien im selben Ordner nach ihrem Namen bis zum ersten Punkt: `sword.ts` und `sword.test.ts` gehören zu `sword`.
- Jede Gruppe erhält im selben Ordner `<gruppe>-documentation.md`. Nenne darin jede Datei der Gruppe in Backticks und beschreibe kurz ihre konkrete Aufgabe.
- Ordner mit mehreren Dateien erhalten `<ordnername>-documentation.md`. Für durchgehende Navigation verwende auch in übrigen berücksichtigten Ordnern eine lokale Ordner-Doku. Wenn eine Gruppe wie der Ordner heißt, übernimmt diese eine Datei beide Rollen.
- Innerhalb von `assets/` reicht die jeweilige Ordner-Doku. Nenne jedes Rezept bzw. jede Assetdatei dort mit einem erklärenden Satz; erzeuge keine Gruppendokus für einzelne Assets.
- Jedes Dokument dieses Systems beginnt mit `# name`, gefolgt von einer Kurzbeschreibung direkt in der nächsten Zeile. `name` ist der Gruppen- oder Ordnername, ohne `-documentation.md`.
- Ausgenommen sind `node_modules`, `out`, `dist`, Dotfiles und Dotordner sowie `package.json`, `tsconfig*.json` und `vite.config.*`. Dateien mit dem Suffix `-documentation.md` sind selbst die Dokumentation und lösen keine neuen Ressourcengruppen aus.
- Ordner-Dokus erklären ihren eigenen Bereich und verlinken lokale Gruppendokus und direkte Unterordner. Ihre Kurzbeschreibungen werden als Auswahlhilfe im Wegweiser angezeigt. Erzeuge keine zentrale Bibliothek und keine Kopien fachlicher Erklärungen.

Lies [references/format.md](references/format.md) beim Einführen oder strukturellen Überarbeiten für Beispiele, lokale Entscheidungen und die Integration der Prüfkommandos.

## Bestand und Auftrag

Lies zuerst vorhandene `AGENTS.md`, insbesondere „Dokumentation“, und ermittle die Projektwurzel. Erhalte vorhandene Anweisungen und die Sprache des Projekts. Bei einer Namenskollision mit einer bestehenden Doku integriere die Inhalte sorgfältig; überschreibe keine unbekannte Bedeutung.

- **Einführen:** Erfasse die berücksichtigten Ressourcen, erstelle lokale Gruppen- und Ordner-Dokus, verankere den Einstieg und richte die Prüfkommandos ein.
- **Pflegen:** Folge der Ordner-Doku vom Projekteinstieg zum betroffenen Bereich. Lies die geänderten Ressourcen und relevanten Verträge; aktualisiere deren lokale Dokus und betroffene Verweise.
- **Audit:** Prüfe den angefragten Bereich und berichte Lücken mit Pfaden. Bei einem reinen Prüfauftrag keine Dateien ändern und `docs:index` nicht ausführen, weil es Wegweiser schreibt.

## Qualitätsmaßstab für Agents

Schreibe knappes Arbeitswissen. Keine Einführung für Endnutzer, Marketingtexte, nacherzählten Dateinamen oder Listen sämtlicher Funktionen. Ein einfacher Helfer braucht einen präzisen Satz; eine zentrale Ressource braucht ihre entscheidenden Zusammenhänge. Lege keine leeren Standardabschnitte, redundanten Statusfelder oder Zeitstempel zur vermeintlichen Aktualitätsbestätigung an.

Die lokale Doku beantwortet im relevanten Umfang:

- **Ort und Zuständigkeit:** Welche Verantwortung hat die Gruppe, was gehört in andere Bereiche? Formuliere die Kurzbeschreibung in Zeile 2 so, dass ein Agent damit den passenden Zweig wählen kann.
- **Dateirollen:** Nenne jede Datei in Backticks mit konkreter Aufgabe und ihrer Rolle im Zusammenspiel. Beschreibe Tests über den geschützten Vertrag, Assets über Verwendung und Herkunft.
- **Beziehungen:** Verlinke relevante Produzenten, Verbraucher, gemeinsame Datenformate und Tests am tatsächlichen Ort. Dateigruppen sind eine Ablagekonvention; fachliche Abhängigkeiten können andere Gruppen und Ordner verbinden.
- **Änderungsfolgen:** Benenne konkrete Auslöser und Konsequenzen, etwa „Bei Änderung des Rezeptformats Parser und Validierung anpassen; Kompatibilität mit diesem Test prüfen.“ Nenne einen passenden vorhandenen Test bzw. ein verifiziertes Prüfkommando. Behaupte keine vollständige Auswirkungsliste, wenn der Bestand sie nicht belegt.
- **Verträge und Gründe:** Erhalte nicht offensichtliche Invarianten, Seiteneffekte, Fehlerverhalten und begründete Trade-offs. Erkläre vor allem Wissen, das sich nicht zuverlässig aus einer einzelnen Datei ablesen lässt.

Lies die Ressource und ihre relevanten Aufrufer, Tests und Entscheidungen, bevor du diese Aussagen festschreibst. Verlinke die konkrete Quelle nahe einer wichtigen Aussage; nutze bevorzugt stabile Dateipfade und benannte Symbole statt schnell veraltender Zeilennummern. Unterscheide beobachtetes Verhalten, geltenden Vertrag und historische Begründung. Markiere eine Vermutung oder eine für Änderungen relevante offene Frage ausdrücklich. Erfinde keine historische Entscheidung und verteile keine inhaltsleeren „Warum unbekannt“-Sätze über alle Dateien.

Verwende vorhandene Kommentare und Fachdokumente als maßgebliche Detailquellen. Kopiere keine API-Referenzen, Funktionssignaturen oder veränderlichen Standardwerte, die ein Agent direkt an der verlinkten Quelle nachlesen kann. Geheimniswerte und personenbezogene Inhalte gehören nicht in die Doku.

## Lokale Entscheidungen und ADRs

Kurze Gründe bleiben in der zuständigen Gruppendoku. Verwende eine eigene ADR nur für eine folgenreiche, nicht offensichtliche Entscheidung mit ernsthaften Alternativen, beispielsweise einen Persistenzvertrag oder eine Kompatibilitätsgrenze. Erhalte vorhandene ADR-Konventionen. Neue ADRs liegen bei dem verantwortlichen Bereich, werden aus betroffenen Gruppendokus verlinkt und enthalten Kontext, Status, Alternativen, Grund und Konsequenzen. Das Namensbeispiel in der Referenz hält sie in derselben Ressourcengruppe. Keine ADR pro Datei und kein separates zentrales Entscheidungsarchiv einführen.

Bei einer abgelösten Entscheidung dokumentiere den Nachfolger und aktualisiere die aktuell geltenden Verträge. Historische Begründungen dürfen nicht als heutiges Verhalten erscheinen.

## Pflege bei jeder Änderung

Dateianlage, Verhaltensänderung, Umbenennung, Verschiebung und Löschung müssen im selben Arbeitsauftrag die Doku aktuell halten. Entferne veraltete Dateinennungen. Aktualisiere bei Verschiebungen die alte und neue Gruppendoku sowie eingehende Links. Entferne eine nicht mehr benötigte Gruppendoku nur, wenn ihre noch relevanten Erklärungen erhalten sind. Die Ordner-Doku bleibt bestehen, wenn sie als Wegweiser gebraucht wird.

## Sparsamer Abschluss pro Prompt

- Lies nur die Dokus entlang des Aufgabenwegs und die betroffenen Verträge. Führe für normale Änderungen keinen vollständigen Dokumentationsaudit aus.
- Prüfe fachliche Aktualität während der ohnehin nötigen Änderungsarbeit. Bleiben die dokumentierten Aussagen wahr, ändere die Doku nicht künstlich. Keine Zeitstempel, Prüfbestätigungen oder neuen ADRs allein zum Nachweis einer Pflege hinzufügen.
- Prüfe einmal am Ende eines Prompts mit Dateiänderungen, bevor die Aufgabe als abgeschlossen gilt. Nicht nach jedem einzelnen Edit. Bei reinen Fragen ohne Änderungen entfällt die Prüfung.
- Der Abschluss besteht aus lokalen Skripten ohne Modellaufruf. Starte keine zusätzliche AI-Runde zur Dokuprüfung. Die normale Erfolgsausgabe bleibt kurz; nur Fehler erhalten konkrete Pfade und Hinweise. Wiederhole die Prüfung erst nach weiteren Änderungen oder zur Fehlerkorrektur.
- Nutze `npm run --silent docs:finish` für den einmaligen lokalen Abschluss. Das Kommando bündelt Indexierung und Prüfung, hält erfolgreiche Einzelausgaben zurück und erzeugt keine automatischen Korrekturschleifen. Nach einem Fehler behebt der arbeitende Agent die konkrete Ursache und prüft erneut; bei einem unverändert wiederholten Fehler ohne sichere Korrekturmöglichkeit meldet er den Blocker, statt endlos weiterzuarbeiten.

Der Agent weiß aus seiner Arbeit, ob er Dateien geändert hat. Verlange deshalb keine Anfangssnapshots, zusätzliche Git-Scans, Sitzungsmarker oder Aktivierung von Lifecycle-Hooks allein zur Änderungserkennung. Die Abschlussregel gilt für alle Agents, die die Projektanweisungen befolgen; das Skript erzwingt nicht von selbst, dass es aufgerufen wird.

Starte später im lokalen Wurzeldokument und folge nur den relevanten Ordner- und Gruppenlinks. Ordner-Dokus können außerhalb des generierten Blocks wenige konkrete Aufgabenrouten enthalten, etwa „Rezeptformat ändern → Parsergruppe → verlinkter Verbraucher“. Formuliere das als Aufgabe und verlinke die jeweils nächste zuständige lokale Doku. Lies den tatsächlichen Bestand vor einer Änderung; eine Doku kann veraltet sein. Bei Widersprüchen kläre anhand von Code, Tests und geltenden Entscheidungen, welcher Stand korrekt ist, und repariere den Widerspruch im autorisierten Umfang. Folge bereichsübergreifenden Verträgen gezielt, statt sämtliche Dokus zu laden.

## Projektintegration und Abschluss

Verlinke die lokale Wurzel-Doku aus dem vorhandenen Projekteinstieg. Ergänze die vorhandene `AGENTS.md` unter „Dokumentation“ um das Schema, die Navigation, den Qualitätsmaßstab für Agents und die Pflegepflicht. Ohne bestehende Agentanweisungen lege eine entsprechende `AGENTS.md` an. Behaupte keine garantierte Erkennung durch alle Agentprodukte.

Richte beim Einführen `docs:index`, `docs:check` und den gebündelten Aufruf `docs:finish` nach der Referenz ein; erhalte vorhandene npm-Skripte. `docs:index` aktualisiert ausschließlich die markierten Navigationsabschnitte der lokalen Ordner-Dokus. Es schreibt keine fachlichen Erklärungen und legt fehlende Dokus nicht als inhaltsleere Platzhalter an.

Am Ende eines Prompts mit Dateiänderungen führt der Agent einmal aus:

```sh
npm run --silent docs:finish
```

Dieses Kommando führt `docs:index` und `docs:check` in dieser Reihenfolge aus. Nicht zusätzlich beide Einzelschritte starten. In einem bestehenden Projekt ohne Wrapper ist dieselbe Folge aus den beiden Einzelkommandos zulässig. Eine Änderungsaufgabe ist erst fertig, wenn `docs:check` ohne Fehler durchläuft. Falls Laufzeit oder Projektkommandos fehlen, behebe dies im autorisierten Einführungsumfang; andernfalls melde den konkreten Blocker und behaupte keinen erfolgreichen Abschluss.

Prüfe zusätzlich die Nutzbarkeit für Agents: Folge für eine konkrete Aufgabe vom Wurzeldokument bis zum Änderungsort. Sind die betroffene Ressource, relevante Verbraucher und eine passende Prüfung erreichbar, ohne den gesamten Baum zu lesen? Verifiziere die wesentlichen Aussagen gegen den Bestand. Beim Einführen wähle repräsentative Aufgaben aus unterschiedlichen Bereichen; bei Pflege genügt die konkrete Änderung. Berichte Strukturprüfung und fachliche Prüfung getrennt und benenne offene Lücken. Ein grüner Checker beweist keine fachliche Aktualität.
