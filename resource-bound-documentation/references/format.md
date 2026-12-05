# Format und Integration
Diese Referenz erklärt lokale Dokus, ihre Wegweiser und die wiederverwendbaren Prüfkommandos.

## Beispiel direkt bei den Ressourcen

```text
weapons/
  weapons-documentation.md
  sword.ts
  sword.test.ts
  sword-documentation.md
  bow.ts
  bow-documentation.md
  effects/
    effects-documentation.md
    glow.ts
    glow-documentation.md
```

`sword-documentation.md`:

```markdown
# sword
Erzeugt Schwertangriffe und sichert deren Schadensvertrag ab.

- `sword.ts` berechnet Reichweite und Schaden eines Schwertangriffs. Die gemeinsame Berechnung hält Trefferanzeige und Spielzustand konsistent.
- `sword.test.ts` prüft Reichweitengrenzen und verhindert doppelte Schadensvergabe pro Angriff.

## Verträge und Entscheidungen

Ein Angriff darf ein Ziel höchstens einmal treffen. Der historische Grund für die aktuelle Reichweitenformel ist unbekannt; ihre Randfälle sind im Test festgehalten.
```

Dies ist ein Formatbeispiel. Übernimm dessen fachliche Behauptungen nur, wenn sie im Zielprojekt belegt sind. Optional sind Abschnitte zu Schnittstellen, Invarianten, Herkunft und offenen Fragen; ein kurzer Text genügt für einfache Ressourcen.

`weapons-documentation.md`:

```markdown
# weapons
Enthält die Angriffslogik für die ausrüstbaren Waffen.

Für Schadensberechnung wähle die jeweilige Waffengruppe; visuelle Trefferreaktionen liegen im Unterordner effects.

<!-- resource-bound:index:start -->
## Wegweiser

- Gruppe [bow](bow-documentation.md)
- Gruppe [sword](sword-documentation.md)
- Ordner [effects/](effects/effects-documentation.md)
<!-- resource-bound:index:end -->
```

Die Marker begrenzen den automatisch aktualisierten Teil. Schreibe fachliche Erklärungen außerhalb dieses Blocks. Unterordner erhalten im Block außerdem einen relativen Elternlink. Es werden nur lokale Nachbarn und direkte Unterordner verlinkt; Inhalte bleiben an ihrem ursprünglichen Ort.

Heißt z. B. eine Datei `weapons.ts` im Ordner `weapons/`, enthält `weapons-documentation.md` zusätzlich deren Dateierklärung außerhalb des Blocks. Es entsteht keine zweite Doku derselben Gruppe.

## Assets und Ausnahmen

Im gesamten Unterbaum eines Ordners namens `assets` reichen lokale Ordner-Dokus. Jede nennt die direkten Assetdateien bzw. Rezeptdateien in Backticks und erklärt sie mit jeweils einem Satz. Unterordner haben eigene Ordner-Dokus und bleiben verlinkt.

Die Ausnahmen aus dem Skill gelten auf jeder Ordnerebene. Andere Ressourcen, z. B. Tests und Lockdateien, werden regulär gruppiert. Leere berücksichtigte Ordner erhalten für die Navigation ebenfalls eine Ordner-Doku. Symlinks werden als lokale Ressourcen dokumentiert; das Werkzeug folgt ihnen nicht in fremde Verzeichnisbäume.

Dokumentationsdateien enden exakt auf `-documentation.md` und lösen keine neue Gruppendoku aus. Ihr Name ist für dieses System reserviert. Verwaiste Gruppendokus werden beim Check gemeldet. Die Doku beginnt ohne Leerzeile mit `# gruppenname` bzw. `# ordnername` und einer Beschreibung in Zeile 2.

## Kommandos im Zielprojekt einrichten

Das mitgelieferte `scripts/documentation.mjs` arbeitet ohne externe Pakete mit Node.js ab Version 18. Kopiere es bei der Einführung beispielsweise nach `scripts/resource-bound-docs.mjs` im Zielprojekt und dokumentiere es dort nach dem Gruppenschema. Der Skill muss später nicht installiert sein, um die Projektprüfung auszuführen.

Ergänze die bestehende `package.json`, ohne andere Skripte oder Metadaten zu überschreiben:

```json
{
  "scripts": {
    "docs:index": "node scripts/resource-bound-docs.mjs index",
    "docs:check": "node scripts/resource-bound-docs.mjs check"
  }
}
```

Ohne `package.json` lege für die angeforderten npm-Kommandos eine minimale private Datei mit diesen Skripten an. Keine Abhängigkeiten installieren. Bei einem vorhandenen gleichnamigen Prüfkommando integriere die lokale Prüfung nach Prüfung seines Zwecks, statt es blind zu ersetzen. Der Projektpfad ist standardmäßig das Arbeitsverzeichnis; ein expliziter Pfad ist als drittes Argument möglich:

```sh
node /pfad/zum/documentation.mjs check /pfad/zum/projekt
```

`index` prüft vor dem Schreiben, ob alle erwarteten Dokus vorhanden sind und die Marker gültig sind. Fehlende Erklärungen erzeugt es nicht automatisch. Danach ersetzt bzw. ergänzt es nur die Navigationsblöcke der Ordner-Dokus. `check` arbeitet lesend und meldet fehlende oder verwaiste Dokus, falsche Titel, fehlende Kurzbeschreibungen, fehlende Dateinennungen mit Erklärung, veraltete Wegweiser und kaputte lokale Dateilinks in diesen Dokus. Dateieinträge für entfernte Dateien werden erkannt, wenn sie wie im Beispiel als Absatz oder Listenpunkt mit dem Dateinamen in Backticks beginnen. Anker, externe URLs und fachliche Richtigkeit werden nicht automatisch geprüft. Links in Codeblöcken sind Beispiele und werden ignoriert. Verwendet werden Inline-Links mit relativen Pfaden; kodiere Leerzeichen und Klammern im Linkziel.

## Agentanweisungen

Verankere im Zielprojekt unter `AGENTS.md`, Abschnitt „Dokumentation“, das vollständige Schema aus dem Skill und die beiden Abschlusskommandos. Nenne dort den tatsächlichen Dateinamen der lokalen Wurzel-Doku. Verwende keine Links auf das Distributionsrepo als Ersatz für die ressourcennahe Projektdokumentation.
