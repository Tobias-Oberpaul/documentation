# documentation
Implementiert die lokale Navigation und die strukturelle Prüfung des Dokumentationsschemas.

`documentation.mjs` stellt die Modi `index` und `check` sowie die importierbare Funktion `run(mode, target)` bereit. Es ermittelt Gruppen vor dem ersten Punkt, vereinigt Ordner- und gleichnamige Gruppendoku, behandelt Assets auf Ordnerebene und überspringt die vereinbarten Ausnahmen. Das hält dieselben Regeln für Indexierung und Prüfung an einem ausführbaren Ort.

## Verhalten und Grenzen

- `index` prüft alle erwarteten Dokus vor dem Schreiben und aktualisiert nur die Wegweiserblöcke der Ordnerdokus. Die Auswahlhilfen stammen aus Zeile 2 der jeweiligen Gruppendoku oder Unterordnerdoku; Formatierungen und relative Markdown-Links werden dabei entfernt. Es erzeugt keine fehlenden Erklärungen. Fachtext außerhalb der Marker bleibt erhalten; Zeilenenden werden bei veränderten Dateien auf LF normalisiert.
- `check` liest den Bestand, kontrolliert Titel, Kurzbeschreibungen, Dateinennungen mit erklärendem Text, erwartete Navigation und relative Inline-Dateilinks. Als Absatz oder Listeneintrag beginnende Dateinennungen werden außerdem auf gelöschte lokale Ressourcen geprüft. Der Prozess endet bei Fehlern mit Exitcode 1.
- Symlinks werden nicht rekursiv betreten und Dokus müssen reguläre Dateien sein. Lokale Links dürfen den Zielprojektbereich nicht verlassen oder über einen Symlink in einen fremden Baum führen.
- Der Check kann weder fachliche Richtigkeit noch den tatsächlichen Existenzgrund einer Ressource beweisen. Externe URLs, Markdown-Anker und Referenzlinks werden nicht aufgelöst. Die genaue Semantik einer Erklärung bleibt eine manuelle Prüfung.
- Indexschreibvorgänge starten erst nach erfolgreicher Vorprüfung; mehrere Schreibvorgänge sind keine atomare Transaktion. Bei einem Dateisystemfehler den Fehler beheben und den idempotenten Befehl erneut ausführen.

## Verbraucher und Änderungsfolgen

Die [npm-Kommandos](../../package.json) rufen die CLI auf; die [Verhaltenstests](../../tests/documentation-documentation.md) importieren `run`. Die [Integrationsreferenz](../references/format-documentation.md) erklärt das Kopieren in Zielprojekte. Änderungen an Modi, Argumenten oder Markern müssen diese Verbraucher berücksichtigen.

Die [Abschlussroutine](finish-documentation.md) ruft dieselben npm-Kommandos auf, wenn der Agent sie am Aufgabenende startet. Sie hält erfolgreiche Einzelausgaben zurück und erzeugt keine fachlichen Erklärungen. Eine Änderung der Kommandonamen muss auch diesen Verbraucher berücksichtigen.

Bei Änderungen der Navigation auch den Fall einer geänderten Kurzbeschreibung und den Erhalt lokaler Linkziele prüfen. `npm test` führt die Verhaltenstests aus. Danach einmal `npm run --silent docs:finish` gegen den echten Repositorybestand ausführen; dies bündelt Indexierung und Prüfung. Die Texte der Zielbeschreibungen sind redaktionelle Auswahlhilfen; der Checker kann ihre Relevanz nicht bewerten.
