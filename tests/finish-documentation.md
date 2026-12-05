# finish
Sichert den einmaligen lokalen Dokumentationsabschluss ohne zusätzliche Erfolgsausgaben ab.

`finish.test.mjs` erzeugt temporäre Projekte mit echten npm-Kommandos und prüft deren Reihenfolge, den Abbruch bei einem Indexfehler, begrenzte Diagnosen, den CLI-Exitcode bei Checkfehlern und die knappe Erfolgsausgabe. Die Tests sichern die Verträge der [Abschlussroutine](../resource-bound-documentation/scripts/finish-documentation.md) unabhängig von einer Agentoberfläche ab.

Bei Änderungen des Wrappers mit `npm test` die betroffenen Verträge prüfen. Diese Tests beweisen nicht, dass ein Agent die verbindliche Abschlussregel befolgt; das Auslösen bleibt Teil seiner Arbeitsanweisungen.
