# finish
Führt die beiden lokalen Dokumentationsprüfungen am Aufgabenende mit knapper Ausgabe aus.

`finish.mjs` ruft nacheinander `docs:index` und `docs:check` über npm auf. Erfolgsausgaben der Unterprozesse bleiben lokal; der Abschluss liefert nur eine kurze Erfolgszeile. Bei einem Fehler endet die Kette mit Exitcode 1 und einem begrenzten Fehlertext. Das bündelt den Abschluss in einem Agent-Toolaufruf ohne eigenen Modellaufruf.

Der Agent startet `docs:finish` einmal am Ende eines Prompts mit Dateiänderungen. Das Skript hat keine Änderungserkennung, keinen Anfangssnapshot, keinen Sitzungszustand und keine automatischen Korrekturschleifen. Es erzeugt keine fachlichen Erklärungen und committet keine Dateien. Eine bereits korrekte Doku muss nicht künstlich geändert werden.

## Verbraucher und Änderungsfolgen

Die [npm-Kommandos](../../package.json) starten die CLI; die [Verhaltenstests](../../tests/finish-documentation.md) prüfen die exportierte Funktion `finish(root)` und den Prozessausgang. Die [Formatreferenz](../references/format-documentation.md) erklärt das Kopieren in Zielprojekte. Bei Änderung der Kommandonamen beide Verbraucher sowie die Referenz und die Agentanweisungen aktualisieren.

Jeder Kindprozess hat ein Zeitlimit von 30 Sekunden. Fehlerausgaben werden auf zwölf Zeilen und 2.000 Zeichen begrenzt; längere Diagnosen erfordern einen gezielten erneuten Aufruf des fehlgeschlagenen Einzelkommandos. `npm test` prüft die Reihenfolge, den Fehlerabbruch, knappe Ausgaben und Exitcodes.
