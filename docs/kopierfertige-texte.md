# Paw&Co. – Kopierfertige Texte (Stand 2026-12-09)

Diese Texte habe ich **nicht** selbst eingebaut, weil sie Rechtstexte betreffen oder eine
geschäftliche Entscheidung von dir voraussetzen. Grundlage sind ausschließlich die aktuellen
Shop-Einstellungen (Versandzone und Markt: nur Deutschland, kostenloser Versand ohne
Mindestbestellwert, 14 Tage Widerrufsrecht) und die bestehenden Seitentexte.

---

## 1. Versandseite `/pages/versand` – nur nötig, wenn du weiterhin nur nach Deutschland lieferst

**Wo:** Shopify-Admin → Onlineshop → Seiten → „Versand & Lieferung“ → Inhalt (HTML-Ansicht `<>`)

Ersetze die Abschnitte **Versandkosten**, **Liefergebiet**, **Lieferzeit** und **Zölle bei
Lieferungen außerhalb der EU** durch:

```html
<h2>Versandkosten</h2>
<p>Der Versand innerhalb Deutschlands ist bei uns <strong>kostenlos – ohne Mindestbestellwert</strong>.</p>
<h2>Liefergebiet</h2>
<p>Wir liefern derzeit ausschließlich innerhalb <strong>Deutschlands</strong>. Maßgeblich sind die im Checkout angebotenen Lieferländer.</p>
<h2>Lieferzeit</h2>
<p>Deine Bestellung wird in der Regel innerhalb von 1–3 Werktagen bearbeitet. Die gesamte Lieferzeit innerhalb Deutschlands beträgt in der Regel 5–14 Werktage.</p>
<p>Bei Zahlung per Vorkasse beginnt die Frist am Tag nach Erteilung des Zahlungsauftrags, bei allen anderen Zahlungsarten am Tag nach Vertragsschluss.</p>
```

Die Abschnitte „Sendungsverfolgung“, „Teillieferungen“ und „Beschädigte oder falsche Lieferung“
bleiben unverändert. Den Abschnitt „Zölle …“ entfernen.

**SEO-Titel:** `Versand & Lieferung – Lieferzeiten in Deutschland | Paw&Co.`

**Meta-Beschreibung:** `Kostenloser Versand innerhalb Deutschlands ohne Mindestbestellwert: Lieferzeiten, Sendungsverfolgung und Hilfe bei beschädigten Lieferungen bei Paw&Co.`

## 2. AGB `/pages/agb` – § 5 und § 6 (bitte vor Übernahme rechtlich prüfen lassen)

**§ 5 Preise und Versandkosten**

> Alle Preise sind Endpreise in Euro und enthalten die gesetzliche Umsatzsteuer. Der Versand innerhalb Deutschlands ist kostenlos.

**§ 6 Lieferung** (erster Absatz)

> Wir liefern derzeit ausschließlich innerhalb Deutschlands. Maßgeblich sind die im Checkout angebotenen Lieferländer.

**§ 6 Lieferung** (zweiter Absatz, erster Satz)

> Die Lieferzeit beträgt innerhalb Deutschlands in der Regel 5–14 Werktage.

Der Rest von § 6 (Fristbeginn, Samstag/Sonntag/Feiertag, Teillieferungen) bleibt unverändert.

> Hinweis: Willst du stattdessen wieder ins Ausland liefern, ist der richtige Weg umgekehrt:
> Versandzonen und Markt in Shopify für diese Länder einrichten. Die Texte auf Versandseite und
> in den AGB passen dann wieder, und die strukturierten Daten des Themes übernehmen die Länder
> automatisch (siehe Änderungsprotokoll).

## 3. Startseiten-Titel und Meta-Beschreibung

**Wo:** Shopify-Admin → Onlineshop → Einstellungen (Präferenzen) → „Titel und Meta-Beschreibung“

Aktuell: Titel „Premium Hundezubehör & Katzenzubehör online kaufen – Paw&Co.“

**Titel (Vorschlag, 47 Zeichen):**

```
Hundezubehör, Spielzeug & Pflege | Paw&Co.
```

**Meta-Beschreibung (Vorschlag, ca. 150 Zeichen):**

```
Entdecke Hundezubehör bei Paw&Co.: Spielzeug, Leinen, Geschirre, Betten und Pflege für deinen Hund. Kostenloser Versand in Deutschland.
```

„Kostenloser Versand in Deutschland“ ist durch die aktuelle Versandeinstellung belegt (DE, 0,00 €,
ohne Mindestbestellwert). Falls du Katzenkunden ansprechen willst (Napf, Rollleine, Fusselbürste
eignen sich laut Produktangaben auch für Katzen), alternativ:

```
Hundezubehör & Katzenzubehör: Spielzeug, Leinen & Pflege | Paw&Co.
```

## 4. Geschäftliche E-Mail-Adresse (optional)

Impressum, Datenschutz, AGB, Kontakt- und Versandseite nennen eine Gmail-Adresse. Eine Adresse
unter der eigenen Domain (z. B. `service@pawco.eu`) wirkt vertrauenswürdiger. Erst einrichten und
eine Testmail senden und empfangen, **dann** die Adresse auf allen Seiten austauschen.
