# Drittanbieter-Inhalte und Lizenzen

Diese App enthält Werke Dritter. Alle Dateien werden mit der App ausgeliefert, es wird nichts von fremden Servern geladen.

| Inhalt | Urheber | Lizenz | Geändert |
|---|---|---|---|
| USA-Karte (`data.js`, Teil `us`) | [us-atlas](https://github.com/topojson/us-atlas), Mike Bostock; Daten: U.S. Census Bureau (gemeinfrei) | ISC, siehe `licenses/ISC-us-atlas.txt` | in SVG-Pfade umgewandelt, gerundet |
| Deutschlandkarte (`data.js`, Teil `de.states`) | „Map of Germany“ aus [svg-maps](https://github.com/VictorCazanave/svg-maps), Victor Cazanave | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | in absolute Koordinaten umgerechnet, gerundet, deutsche Namen |
| Europakarte (`data.js`, Teil `eu`) | [world-atlas](https://github.com/topojson/world-atlas), Mike Bostock; Daten: [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei) | ISC, siehe `licenses/ISC-world-atlas.txt` | auf Europa zugeschnitten, neu projiziert (Lambert flächentreu), Krim der Ukraine zugeordnet |
| Weltkarten (`world.js`) | [world-atlas](https://github.com/topojson/world-atlas), Mike Bostock; Daten: [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei) | ISC, siehe `licenses/ISC-world-atlas.txt` | je Kontinent zugeschnitten, neu projiziert, vereinfacht; Krim zur Ukraine, Nordzypern zu Zypern, Somaliland zu Somalia |
| Österreich und Schweiz (`dach.js`) | [Natural Earth](https://www.naturalearthdata.com/) Admin-1 (Länder und Kantone), über [natural-earth-vector](https://github.com/nvkelso/natural-earth-vector) | gemeinfrei | zugeschnitten, flächentreu projiziert, vereinfacht |
| Kfz-Kennzeichen (`kfz.js`) | [openpotato/kfz-kennzeichen](https://github.com/openpotato/kfz-kennzeichen), Quelle dort: Kraftfahrt-Bundesamt | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), siehe `licenses/ODbL-kfz-kennzeichen.txt` | Namen vereinheitlicht, gültige Antworten ergänzt. `kfz.js` ist eine abgeleitete Datenbank und steht ebenfalls unter der ODbL 1.0. |
| Flüsse, Gebirge, Meere, Seen (`nature.js`) | [Natural Earth](https://www.naturalearthdata.com/) 10m (Flüsse, Flüsse Europa, Seen, geografische Regionen, Meeresflächen) | gemeinfrei | ausgewählt, zugeschnitten, projiziert, vereinfacht; Lage der deutschen Mittelgebirge eigene Näherung |
| Städte (`data.js`, Teil `de.cities`) | [GeoNames](https://www.geonames.org/) über das Paket [all-the-cities](https://github.com/zeke/all-the-cities) | GeoNames: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); Paket: MIT, siehe `licenses/MIT-all-the-cities.txt` | Städte ab 100.000 Einwohnern ausgewählt, Namen angepasst, auf die Karte projiziert |
| Flaggen (`flags.js`) | [flag-icons](https://github.com/lipis/flag-icons) 7.8.0, Panayiotis Lipiridis | MIT, siehe `licenses/MIT-flag-icons.txt` | 195 Flaggen ausgewählt, mit svgo verkleinert, 26 sehr detailreiche als WebP-Bild (320×240), in `flags.js` eingebettet |
| Flaggen der US-Staaten sowie der deutschen und österreichischen Bundesländer (`stateflags.js`) | Zeichnungen aus [Wikimedia Commons](https://commons.wikimedia.org/), bezogen über [@johnmorrisdotca/hata](https://github.com/johnmorrisdotca/hata) 1.37.1 | Zeichnungen gemeinfrei (Mississippi: vom Rechteinhaber für jeden Zweck freigegeben); Paket MIT, siehe `licenses/MIT-hata.txt` | als WebP-Bilder (192 px breit) in `stateflags.js` eingebettet. Nur Landesflaggen, keine Dienstflaggen. |
| Fakten zu Ländern und Bundesländern (`facts.js`) | eigene Zusammenstellung | wie der App-Code (MIT) | – |
| Schrift Inter (`fonts/inter-*`) | The Inter Project Authors, Dateien von [Fontsource](https://fontsource.org/) | SIL Open Font License 1.1, siehe `licenses/OFL-Inter.txt` | nein |
| Schrift Archivo (`fonts/archivo-*`) | The Archivo Project Authors, Dateien von Fontsource | SIL Open Font License 1.1, siehe `licenses/OFL-Archivo.txt` | nein |
| QR-Code-Bibliothek (`vendor/qrcode.js`) | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), Kazuhiko Arase | MIT (Hinweis im Dateikopf) | nein |

„QR Code“ ist eine eingetragene Marke der DENSO WAVE INCORPORATED.

Grenzen sind vereinfacht dargestellt und keine Aussage über Gebietsansprüche.
