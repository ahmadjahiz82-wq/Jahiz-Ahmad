# SEO- & Shop-Bericht pawco.eu – 09.12.2026

Theme: „PAW & CO. – Premium (neu)“ (ID 210618384724, live).
Sicherung vor allen Änderungen: Theme-Duplikat ID 211178127700 („SICHERUNG 2026-12-09 …“), Redirect-Liste vorher in `backups/2026-12-09/redirects-vorher.tsv`.

## 1. Bestätigte Probleme (nach Priorität)

| # | Problem | Status |
|---|---|---|
| 1 | Produktberater zeigte den Platzhalter „[größe]“, außerdem Empfehlungen für Größen, die es nicht gibt (Kauspielzeug nur bis ca. 25 kg) | im Theme behoben (gespeichert, Veröffentlichung offen) |
| 2 | 25 Weiterleitungen führten auf 404-Seiten oder über 2 Sprünge (u. a. /impressum) | behoben, live |
| 3 | /pages/kontakt war 404 (aus FAQ verlinkt) | Redirect auf /pages/contact angelegt + FAQ-Link korrigiert |
| 4 | Product-JSON-LD nannte ~200 Versand-/Rückgabeländer, obwohl nur DE beliefert wird | im Theme behoben (nur Länder, die im Shop aktiv sind) |
| 5 | Versandseite + AGB versprechen Lieferung EU/USA/CA/AE – Shopify-Versand ist nur DE | Entscheidung offen, Texte vorbereitet |
| 6 | Startseiten-Vergleich „Paw&Co. vs Standard-Tierbedarf“ mit unbelegten Aussagen | Sektion deaktiviert (nicht gelöscht) |
| 7 | Ausverkaufte Futterstation im Bestseller-Slider der Startseite | Slider blendet Ausverkauftes jetzt aus (Produktseite bleibt) |
| 8 | Kategorie-Titel „…| Paw&Co | Paw&Co.“ (Marke doppelt) | behoben, live |
| 9 | Organisation/Shopname in strukturierten Daten als „Paw&amp;Co.“ | behoben (Theme) |
| 10 | /search indexierbar (in GSC mit Impressionen) | noindex,follow für Suchergebnisse (Theme) |
| 11 | FAQ-Seite ohne H1 | H1 gesetzt (Theme) |
| 12 | 2 Ratgeber-Artikel ohne Meta-Beschreibung | ergänzt, live |
| 13 | Kontakt-E-Mail ist Gmail | Empfehlung, nicht geändert |
| 14 | Je 1 Judge.me-Bewertung auf 2 Produkten, nicht als verifizierter Kauf markiert | Echtheit nicht prüfbar – bitte selbst prüfen |
| 15 | Produktbeschreibungs-Bilder von cf.cjdropshipping.com ohne Größenangabe | offen (Empfehlung: in Shopify hochladen) |
| 16 | Alle Produkte tragen „NEU“ | offen |

Nicht bestätigt: „Ausverkauft + In den Warenkorb“ und „Sale ohne Preisänderung“ traten bei den Tests nicht auf. Der Quietschball 2er-Set lässt sich wählen und in den Warenkorb legen; Preis und Verfügbarkeit im JSON-LD stimmen mit dem Admin überein.

## 2. Umgesetzte Änderungen

**Live (Shop-Daten):**
- 25 Redirects neu verlinkt (je 1 Sprung, Ziel 200) – siehe Backup-TSV
- Neuer Redirect /pages/kontakt → /pages/contact
- Kollektion hundebetten-boxen-gehege: SEO-Titel „Hundebetten, Hundeboxen & Gehege kaufen | Paw&Co.“
- Meta-Beschreibung: Artikel hundebett-groesse-richtig-waehlen, hundebox-eingewoehnen-tipps

**Theme (veröffentlicht am 09.12.2026 nach Freigabe):**
- Startseite: H1 „Hundezubehör für einen entspannten Alltag mit deinem Hund.“, Subline mit Sortiment + belegtem Versandversprechen, Trust „14 Tage Widerrufsrecht“, Vergleichssektion deaktiviert, Bestseller ohne Ausverkauftes
- Produktberater: nur Größenfrage, keine Platzhalter, ehrliche Empfehlungen je Größe mit Links; Anzeige „Größe deines Hundes: …“
- FAQ (Startseite, /pages/faq, /pages/contact): Berater-Antwort korrigiert, Kontaktlink korrigiert, /pages/faq mit H1
- JSON-LD: Lieferländer/Rückgabeländer = aktive Shop-Länder; Verkäufer-/Organisationsname korrekt
- layout/theme.liquid: noindex,follow auf Suchergebnisseiten
- FAQ-Versandantwort (Startseite, /pages/faq, /pages/contact): „Wir liefern derzeit nur innerhalb Deutschlands.“
- Startseiten-SEO-Titel und -Meta: vom Inhaber im Admin eingetragen, live bestätigt

**Seite „Versand & Lieferung“ (/pages/versand), live:** nur Deutschland, Lieferzeit 5–14 Werktage, Zoll-Abschnitt entfernt; neuer SEO-Titel und neue Meta-Beschreibung. Sicherung: `backups/2026-12-09/versand-vorher.md`. Die Versandrichtlinie konnte per API nicht geändert werden (fehlende Berechtigung `write_legal_policies`).

## 3. Funktionstests (Playwright gegen Live-Shop, vor Veröffentlichung)
- www → Apex: 1×301 ✔
- 48 Sitemap-URLs: 200, Self-Canonical, kein noindex ✔
- Parameter-/Varianten-/Kollektions-Produkt-URLs: Canonical korrekt ✔; echte 404 liefern 404 ✔
- Quietschball: Variantenwechsel + In den Warenkorb (Desktop + Mobil) ✔
- Redirects: alle 26 mit 1 Sprung auf 200 ✔
- Theme-Screenshot (Desktop + Mobil) nach Änderungen: Hero, Berater, Slider korrekt dargestellt ✔
- Checkout bis Zahlung: nicht durchgeführt (keine Testbestellung ohne Freigabe)

### Nach Veröffentlichung (live, Desktop + iPhone 13)
- Startseite: H1 neu, Titel/Meta neu, keine Vergleichstabelle, kein „[größe]“, Bestseller ohne Ausverkauft-Hinweis ✔
- Berater: alle 4 Größen liefern passende Empfehlung + Link (S → Kauspielzeug, M → Spielzeug-Kollektion, L/XL → Quietschball) ✔
- Quietschball 2er-Set: Variantenwahl ändert URL, In den Warenkorb → Warenkorb 1 Artikel ✔
- Checkout: /checkout leitet per 302 zum Shopify-Checkout weiter; Checkout-Seite selbst im Test-Sandbox nicht ladbar (shop.app gesperrt) – kein Shopfehler
- Produkt-JSON-LD: Lieferland nur DE ✔; Name „Paw&Co.“ ✔
- /pages/faq: H1 „Häufige Fragen“ ✔; FAQ und Kontaktseite: nur Deutschland, keine USA-Erwähnung ✔
- /search: noindex, follow ✔; Startseite: kein robots-Meta (indexierbar) ✔
- Keine JavaScript-Fehler ✔

## 4. Messwerte (Labor, nur „vorher“)
Moto-G4-Emulation, CPU 4× gedrosselt, Netz ungedrosselt; Drittanbieter im Sandbox blockiert.

| Seite | TTFB | FCP | LCP | CLS | Requests | Größe |
|---|---|---|---|---|---|---|
| Startseite | 1096 ms | 2116 ms | 2216 ms | 0 | 191 | ~1,67 MB |
| Produktseite | 585 ms | 1332 ms | 1780 ms | 0 | 277 | ~2,4 MB |
| Kollektion | – | 1184 ms | 1216 ms | 0 | – | – |

GSC (90 Tage): 13 Impressionen, 2 Klicks, Ø-Position 16,9. Der Shop ist indexiert, aber kaum sichtbar.

## 5. Offene Punkte / benötigte Zugänge
- Versandrichtlinie (/policies/shipping-policy) und AGB nennen weiterhin EU/USA/CA/VAE (Widerspruch zum Checkout, relevant für „Falschdarstellung“ im Merchant Center)
- Merchant Center: Firmenname „Jazy&Co.“ → „Paw&Co.“, Domain https://pawco.eu bestätigen, Telefonnummer, Versand nur DE
- Lieferländer: nur DE (Texte in `kopierfertige-texte.md`) oder internationalen Versand in Shopify aktivieren
- Domain-E-Mail einrichten, erst nach Funktionstest im Shop hinterlegen
- Merchant-Center-Zugang (Checkliste unten)
- Judge.me-Bewertungen prüfen
- CJ-Bilder in Shopify hochladen; „NEU“-Tag nur für echte Neuheiten

### Merchant-Center-Checkliste
1. Lieferländer im Feed = Shopify-Versandzonen = Versandseite
2. Versand- und Rückgabeeinstellungen im MC passend zu AGB/Widerruf
3. Impressum, Kontakt, Widerruf, Datenschutz erreichbar (geprüft ✔)
4. Preise/Verfügbarkeit Feed = Seite = JSON-LD (Stichprobe ✔)
5. GTIN/MPN oder „identifier_exists = no“ korrekt
6. Keine unbelegten Werbeaussagen in Titeln/Beschreibungen
7. Bilder ohne Text-Overlays/Wasserzeichen
