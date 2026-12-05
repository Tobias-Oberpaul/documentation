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

Ein Angriff darf ein Ziel höchstens einmal treffen. Die Grenze wird in [sword.test.ts](sword.test.ts) geprüft. Der historische Grund für die aktuelle Reichweitenformel ist unbekannt.

## Änderungsfolgen

- Bei Änderung der Reichweite die Grenzfälle in [sword.test.ts](sword.test.ts) und die Vorschau als Verbraucher der Berechnung prüfen.
- Wenn sich das Trefferereignis ändert, die [visuellen Verbraucher](effects/effects-documentation.md) mit anpassen.
```

Dies ist ein Formatbeispiel. Übernimm dessen fachliche Behauptungen nur, wenn sie im Zielprojekt belegt sind. Verlinke im tatsächlichen Projekt auch den konkreten Verbraucher der Vorschau. Entscheidend sind erreichbare Quellen und Änderungsfolgen; ein kurzer Text genügt für einfache Ressourcen. Lege keine leeren Rubriken für nicht vorhandene Informationen an.

`weapons-documentation.md`:

```markdown
# weapons
Enthält die Angriffslogik für die ausrüstbaren Waffen.

Aufgaben:
- Schwertschaden ändern → [Schwertlogik und Grenztests](sword-documentation.md).
- Trefferreaktion ändern → [visuelle Effekte](effects/effects-documentation.md).

<!-- resource-bound:index:start -->
## Wegweiser

- Gruppe [bow](bow-documentation.md) — Berechnet Pfeilflug und Bogentreffer.
- Gruppe [sword](sword-documentation.md) — Erzeugt Schwertangriffe und sichert deren Schadensvertrag ab.
- Ordner [effects/](effects/effects-documentation.md) — Zeichnet visuelle Trefferreaktionen.
<!-- resource-bound:index:end -->
```

Die Marker begrenzen den automatisch aktualisierten Teil. Schreibe fachliche Erklärungen und die wenigen hilfreichen Aufgabenrouten außerhalb dieses Blocks. Unterordner erhalten im Block außerdem einen relativen Elternlink. Die Auswahlhilfe hinter jedem Gruppen- und Unterordnerlink stammt aus Zeile 2 der Zieldoku. Formuliere diese Kurzbeschreibung konkret genug, dass ein Agent den passenden Zweig wählen kann. Relative Links und Formatierungen aus der Kurzbeschreibung werden beim Übernehmen in den Wegweiser entfernt. Nur diese knappe Auswahlhilfe wird übernommen; die Erklärung selbst bleibt bei der Ressource.

Heißt z. B. eine Datei `weapons.ts` im Ordner `weapons/`, enthält `weapons-documentation.md` zusätzlich deren Dateierklärung außerhalb des Blocks. Es entsteht keine zweite Doku derselben Gruppe.

## Entscheidungen am verantwortlichen Ort

Ein kurzer Grund steht direkt bei der Dateigruppe. Eine eigene ADR lohnt sich, wenn ein Agent andernfalls eine folgenreiche Entscheidung mit ernsthaften Alternativen versehentlich rückgängig machen könnte. Verwende vorhandene Konventionen; ohne solche kann z. B. `sword.decision-single-hit.md` neben `sword.ts` liegen. Sie gehört damit weiterhin zur Gruppe `sword` und wird in deren Doku als Datei erklärt und verlinkt.

Eine solche ADR hält knapp fest:

- **Status:** gilt, vorgeschlagen oder durch eine verlinkte Entscheidung abgelöst. Eine nachträglich rekonstruierte Begründung als solche kennzeichnen.
- **Kontext:** konkrete Einschränkung oder zu lösendes Problem mit Quelle.
- **Entscheidung und Alternativen:** welche Option warum gewählt bzw. verworfen wurde; keine plausiblen Gründe nachträglich erfinden.
- **Konsequenzen:** geltender Vertrag, bewusste Nachteile und Auslöser für eine Neubewertung.
- **Nachweise:** relevante Implementierung, Tests oder bestehende Entscheidungsquellen verlinken.

Es gibt keinen Zwang zu einer ADR pro Gruppe. Lege kein neues zentrales Archiv an. Bei bereichsübergreifenden Entscheidungen liegt die Erklärung beim verantwortlichen Bereich; andere Gruppen verlinken sie. Die aktuelle Gruppendoku beschreibt den geltenden Stand und verweist für die Historie auf die Entscheidung.

## Fachliche Abschlussprüfung

Wähle eine konkrete Aufgabe und folge den Wegweisern vom Einstieg zur Ressource. Prüfe, ob du ohne Volllektüre den Änderungsort, seine wichtigen Verbraucher und einen passenden vorhandenen Test findest. Kontrolliere die relevanten Aussagen an diesen Quellen. Bei einer Pflegeaufgabe ist das die tatsächliche Änderung, bei Einführung eine Auswahl repräsentativer Aufgaben. Die Strukturprüfung kann diesen Nutzbarkeitstest nicht ersetzen.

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
