# SKILL
Definiert Agent-Arbeitswissen, lokale Aufgabenwege und die Qualitätsprüfung ressourcennaher Dokumentation.

`SKILL.md` macht den Skill auffindbar und steuert Einführung, Pflege und Audit. Es fordert erreichbare Verbraucher, konkrete Änderungsfolgen und belegte Verträge, damit ein Agent Änderungen beurteilen kann. Der Abschluss verlangt Strukturprüfung und eine zum Auftrag passende fachliche Kontrolle. Die Prüfung erfolgt mit `docs:finish` einmal pro Prompt mit Änderungen. Unverändert korrekte Dokus brauchen keine künstlichen Änderungen.

Die [Integrationsreferenz](references/format-documentation.md) erklärt die lokalen Kommandos. Der normale Pflegeauftrag liest die betroffenen lokalen Dokus, ohne eine zusätzliche AI-Runde oder einen vollständigen Dokumentationsaudit auszulösen. Anfangssnapshots und zusätzliche Änderungserkennung sind nicht erforderlich; der Agent stößt den Abschluss anhand seiner eigenen Arbeit an.

Bei Änderungen an Schema oder Qualitätsmaßstab die [Formatbeispiele](references/format-documentation.md) und die [Projektanweisungen](../AGENTS-documentation.md) konsistent halten. Änderungen am maschinellen Format betreffen außerdem das [Prüfwerkzeug](scripts/documentation-documentation.md). Eine reine Änderung der Formulierungen erfordert keinen neuen Verhaltenstest.
