# Bewerbungstracking

Eine responsive Web-App von Jeremy Leung zum Organisieren von Lehrstellen, Dokumenten und Bewerbungsfortschritt. Die 20 vorbereiteten Firmen werden ausschliesslich für `jeremyleungfotos@gmail.com` vorgeladen. Andere Konten beginnen leer.

Beim Wechsel von einer älteren Version werden vorhandene Firmen, Häkchen, Texte und Dateien regulärer Konten automatisch übernommen. Neue Angaben wie Bereich, Sterne, Versandstatus, Kontaktperson, Schnupperstatus und Kartenfarbe werden ergänzt. Lösche deshalb vor dem Update nicht die Browserdaten der bisherigen Seite.

## Auf GitHub Pages veröffentlichen

1. Erstelle auf GitHub ein neues Repository.
2. Lade **den Inhalt dieses Ordners** in die oberste Ebene des Repositorys hoch.
3. Öffne auf GitHub `Settings` → `Pages`.
4. Wähle unter `Build and deployment` die Quelle **GitHub Actions**.
5. Pushe auf den Branch `main`. Der enthaltene Workflow veröffentlicht die Seite automatisch.

Die Seite benötigt keinen Build-Schritt. GitHub Pages führt HTML, CSS und JavaScript direkt aus. Java kann auf GitHub Pages nicht als Server laufen; für Anmeldung, Datenbank und Dateien nutzt dieses Projekt deshalb optional Supabase.

## Echte Konten und Synchronisierung aktivieren

Für sichere, geräteübergreifende Konten, Admin-Nachrichten und Uploads:

1. Erstelle ein Projekt unter [supabase.com](https://supabase.com/).
2. Öffne in Supabase den `SQL Editor` und führe die Datei `supabase-schema.sql` vollständig aus.
3. Öffne `Project Settings` → `API` und kopiere die **Project URL** und den **Publishable Key**.
4. Trage beide Werte in `config.js` ein:

   ```js
   SUPABASE_URL: "https://DEIN-PROJEKT.supabase.co",
   SUPABASE_PUBLISHABLE_KEY: "DEIN-PUBLISHABLE-KEY"
   ```

5. Verwende niemals den Secret Key oder `service_role` Key im Browsercode.
6. Öffne in Supabase `Authentication` → `URL Configuration` und trage deine GitHub-Pages-Adresse als `Site URL` ein.
7. Stelle unter `Authentication` → `Providers` sicher, dass E-Mail/Passwort aktiviert ist.
8. Committe `config.js` und pushe erneut.
9. Registriere das Konto `jeremyleungfotos@gmail.com`. Dieses Konto erhält automatisch den Admin-Tab und die vorgeladenen Firmen.

Der Publishable Key darf im Frontend stehen. Die privaten Daten werden durch die Row-Level-Security-Regeln in `supabase-schema.sql` getrennt. Der Administrator kann Profile verwalten und Nachrichten senden, sieht über die App aber keine fremden Bewerbungsdateien.

## Enthaltene Funktionen

- 20 Firmen aus der bereitgestellten Tabelle
- farbcodierte Karten und Fortschrittsbalken
- vollständig grüne Karten, sobald alle Aufgaben erledigt sind
- sechs Checklistenpunkte pro Lehrstelle
- Bewerbungsschreiben als Text oder Datei
- Dateien an jedem Checklistenpunkt
- universelle Dokumente für alle Lehrstellen
- Dark Mode mit gespeicherter Einstellung
- frei erstellbare, umbenennbare und sortierbare Lehrstellenbereiche
- direkte Bereichsauswahl auf jeder Karte, inklusive „Neuen Bereich erstellen“
- Firmenbild oder Firmenlogo pro Lehrstelle
- getrennte Links für Firmenwebsite und Yousty
- Kontaktperson mit Name, Funktion, E-Mail und Telefonnummer
- Datum „Bewerben möglich ab“ sowie optionale Bewerbungsfrist
- eigener Schnupperlehre-Hebel mit Datum und Bestätigungs-Upload
- Unterstützung für PDF, Bilder, Word-Dateien und gespeicherte E-Mails als Schnupperbestätigung
- frei wählbare Grundfarbe pro Karte; sie bleibt als Unterkante auch bei fertigen grünen Karten sichtbar
- Wunschstärke von 1 bis 5 Sternen direkt auf jeder Karte
- Filter für Alle, Offen und Fertig
- Sortierung nach Sternen, Abschickdatum, Erstellungsdatum, Bewerbungsstart, Fortschritt oder Firma
- Versand-Hebel mit Konfetti und gespeichertem Abschickzeitpunkt
- Textfeld für die Rückmeldungs-E-Mail nach dem Abschicken
- Zusage-Hebel mit Konfetti und persönlicher Belohnung
- beliebige weitere Berufe und Firmen
- Ort und Notizen
- Profilbild, Name und sechs Akzentfarben
- eigene Daten pro Nutzerkonto
- Admin-Nutzerliste, Sperren und Nachrichten an einzelne oder alle Nutzer
- Nachrichten-Pop-up mit Schliessen-X
- reparierte Schliessen-Schaltflächen in allen Firmen- und Statusfenstern
- Datenschutz- und Nutzungsbedingungen
- optimiertes Desktop-, Tablet- und Smartphone-Layout

## Lokal öffnen

Starte im Projektordner einen einfachen Webserver, beispielsweise:

```bash
python -m http.server 8000
```

Öffne danach `http://localhost:8000` im Browser.

## Dateien

- `index.html` – Seitenstruktur
- `styles.css` – Design und responsive Layouts
- `app.js` – komplette Logik
- `config.js` – optionale Supabase-Verbindung
- `supabase-schema.sql` – Datenbank, Dateispeicher und Sicherheitsregeln
- `.github/workflows/pages.yml` – automatische GitHub-Pages-Veröffentlichung

© 2026 Jeremy Leung
