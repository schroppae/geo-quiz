# Geo-Quiz: USA, Europa und Deutschland

Ein Geografie-Quiz fürs Handy: US-Bundesstaaten, Länder Europas, die Welt nach Kontinenten, deutsche Bundesländer und Großstädte, jeweils auch mit Hauptstädten und Flaggen, dazu „Welt erkunden“ zum Durchtippen ohne Punkte, außerdem Österreich, die Schweiz, Kfz-Kennzeichen sowie Flüsse, Gebirge und Meere. Eintippen, Karte beschriften oder Orte auf der Karte finden, auf Deutsch und Englisch, mit Scorecard zum Teilen und dunklem Modus. Läuft offline, sobald die Seite einmal geöffnet wurde, und lässt sich auf den Homescreen legen.

Keine Cookies, kein Tracking, keine externen Server: Schriften, Karten und die QR-Bibliothek liegen im Repository. Quellen und Lizenzen stehen in [NOTICE.md](NOTICE.md) und in der App unter „Datenschutz & Lizenzen“.

## Auf GitHub Pages veröffentlichen

1. Auf github.com ein neues **öffentliches** Repository anlegen, zum Beispiel `geo-quiz`. (GitHub Pages ist im kostenlosen Tarif nur für öffentliche Repositories verfügbar.)
2. Den **Inhalt** dieses Ordners hochladen, also `index.html` usw. direkt im Hauptverzeichnis, nicht in einem Unterordner. Im Browser geht das über „Add file“ → „Upload files“. Die versteckte Datei `.nojekyll` gehört mit dazu.
3. Im Repository unter **Settings → Pages** bei „Build and deployment“ die Quelle **Deploy from a branch** wählen, Branch **main**, Ordner **/ (root)**, speichern.
4. Nach ein bis zwei Minuten läuft die App unter `https://<dein-nutzername>.github.io/geo-quiz/`.

Der Teilen-Link und der QR-Code in der App nehmen automatisch die Adresse, unter der die App gerade läuft. Daran musst du nichts ändern.

## Auf den Homescreen legen

- iPhone (Safari): Teilen-Symbol → „Zum Home-Bildschirm“.
- Android (Chrome): Menü → „App installieren“ oder „Zum Startbildschirm hinzufügen“.

## Änderungen veröffentlichen

Nach jeder Änderung an den Dateien in `sw.js` die Zeile `const VERSION = "geo-quiz-v1";` hochzählen (v2, v3, …). Sonst sehen Geräte, die die App schon offline gespeichert haben, weiter die alte Version.

## Lizenz

Der App-Code steht unter der MIT-Lizenz ([LICENSE](LICENSE)). Kartendaten, Schriften und die QR-Bibliothek haben eigene Lizenzen, siehe [NOTICE.md](NOTICE.md).
