# documentation
Sichert das beobachtbare Verhalten der Gruppierung, Ordnernavigation und Prüfmeldungen ab.

`documentation.test.mjs` prüft gemeinsame Gruppen, die Vereinigung mit der Ordnerdoku, Assets, Ausnahmen, fehlende Dateierklärungen, gelöschte Dateien in bestehenden Gruppen, verwaiste Dokus, falsche Titel und Marker, lokale Links sowie die Wiederholbarkeit der Indexierung. Außerdem sichert es Auswahlhilfen aus den Zielbeschreibungen, ihre Aktualisierung und den Erhalt des Linkkontexts ab. Das verhindert, dass die Prüfung unvollständige Dokumentation stillschweigend akzeptiert oder Fachtext überschreibt.

Die Testprojekte entstehen im temporären Verzeichnis des Betriebssystems und werden nach jedem Test entfernt. Der Indexer wird über seine exportierte Funktion ausgeführt; die Projektkommandos prüfen ergänzend den echten Repositorybestand.

Bei Änderung des [Prüfwerkzeugs](../resource-bound-documentation/scripts/documentation-documentation.md) die tatsächlich veränderten Verträge mit `npm test` prüfen. Die fachliche Qualität erzeugter Texte wird durch diese Strukturtests nicht bewiesen.
