# documentation
Sichert das beobachtbare Verhalten der Gruppierung, Ordnernavigation und Prüfmeldungen ab.

`documentation.test.mjs` prüft gemeinsame Gruppen, die Vereinigung mit der Ordnerdoku, Assets, Ausnahmen, fehlende Dateierklärungen, gelöschte Dateien in bestehenden Gruppen, verwaiste Dokus, falsche Titel und Marker, lokale Links sowie die Wiederholbarkeit der Indexierung. Das verhindert, dass die Prüfung bei späteren Änderungen unvollständige Dokumentation stillschweigend akzeptiert oder Fachtext überschreibt.

Die Testprojekte entstehen im temporären Verzeichnis des Betriebssystems und werden nach jedem Test entfernt. Der Indexer wird über seine exportierte Funktion ausgeführt; die Projektkommandos prüfen ergänzend den echten Repositorybestand.
