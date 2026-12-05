# Agentanweisungen
Dieses Repository entwickelt den wiederverwendbaren Skill Resource Bound Documentation und wendet dessen Regeln selbst an.

## Dokumentation

Jede Änderung an Dateien muss die Projekt-Doku aktuell halten. Beginne bei [documentation-documentation.md](documentation-documentation.md) und folge den lokalen Wegweisern zum relevanten Bereich. Dokumentation liegt bei den Ressourcen; erzeuge keine separate gesammelte Bibliothek.

- Gruppiere Dateien über den Namen bis zum ersten Punkt: `sword.ts` und `sword.test.ts` gehören zu `sword`.
- Jede Gruppe hat eine `<gruppe>-documentation.md` im selben Ordner. Sie nennt jede Datei der Gruppe in Backticks und beschreibt kurz ihre Aufgabe und den belegbaren Grund für ihre Existenz.
- Ordner mit mehreren Dateien haben eine `<ordnername>-documentation.md`. Für die durchgehende Navigation besitzen auch andere berücksichtigte Ordner eine solche Doku. Heißt eine Gruppe wie ihr Ordner, deckt die Ordner-Doku sie mit ab.
- Im Unterbaum von `assets/` reicht die jeweilige Ordner-Doku. Sie nennt jedes direkte Rezept bzw. Asset mit einem erklärenden Satz; Unterordner werden auf ihre eigene Doku verlinkt.
- Jede Doku dieses Systems beginnt mit `# name` und einer Kurzbeschreibung direkt in der nächsten Zeile.
- Ausgenommen sind `node_modules`, `out`, `dist`, Dotfiles und Dotordner sowie `package.json`, `tsconfig*.json` und `vite.config.*`. Dateien mit dem Suffix `-documentation.md` sind die Dokumentation selbst und werden nicht erneut gruppiert.
- Ordner-Dokus erklären ihren eigenen Bereich und verlinken lokale Gruppendokus, direkte Unterordner sowie den Elternordner. Automatisch erzeugte Wegweiser stehen innerhalb der Marker `resource-bound:index:start` und `resource-bound:index:end`; fachliche Erklärungen stehen außerhalb.
- Bei Änderungen, Umbenennungen, Verschiebungen und Löschungen die lokalen Erklärungen und eingehenden Links mitpflegen. Gründe nicht erfinden; unbekannte historische Entscheidungen ausdrücklich als unbekannt kennzeichnen.

### Qualität für Agents

Die Dokus sind Arbeitswissen für Agents. Beschreibe konkrete Verantwortlichkeiten, relevante Abhängigkeiten, nicht offensichtliche Verträge und Änderungsfolgen. Verlinke Produzenten, Verbraucher und passende Tests direkt an ihren lokalen Orten. Eine Dateigruppe muss fachliche Beziehungen zu anderen Gruppen sichtbar machen, wenn sie für Änderungen wichtig sind.

Kurzbeschreibungen in Zeile 2 dienen im generierten Wegweiser als Auswahlhilfe. Ergänze bei Bedarf wenige Aufgabenrouten außerhalb des Blocks: Aufgabe → zuständige lokale Gruppe → betroffene Schnittstelle oder Prüfung. Einfache Ressourcen brauchen einen präzisen Satz; komplexe Bereiche brauchen zusätzlich ihren Änderungskontext. Keine Endnutzeranleitung, leeren Standardabschnitte oder vollständigen Inhaltskopien anlegen.

Belege wichtige Aussagen an Code, Tests oder bestehenden Entscheidungen. Trenne aktuelle Rolle, geltenden Vertrag und historische Begründung. Relevante Unsicherheit explizit markieren. Kleine Gründe bleiben lokal in der Gruppendoku; folgenreiche Entscheidungen mit Alternativen können eine lokale ADR erhalten. Bestehende ADR-Konventionen erhalten, kein zentrales Archiv einführen.

Prüfe nach Änderungen außerdem einen konkreten Aufgabenweg von der Wurzel zur Ressource und kontrolliere die wichtigen Aussagen am Bestand. Ein erfolgreicher Strukturcheck allein belegt keine fachliche Qualität.

Nach Dateiänderungen immer ausführen:

```sh
npm run docs:index
npm run docs:check
```

Eine Änderungsaufgabe ist erst fertig, wenn `docs:check` ohne Fehler durchläuft. Bei Änderungen am Prüfwerkzeug zusätzlich `npm test` ausführen. Ein grüner Strukturcheck beweist nicht die fachliche Richtigkeit der Erklärungen.
