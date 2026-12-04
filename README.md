# Palabras – Spanisch-Dungeon

**▶ Jetzt spielen: https://johnsweat.github.io/Palabras/**

Browserspiel zum Spanischlernen ab null. Du baust ein Dorf auf, lernst Wörter als Zauber, kämpfst rundenbasiert im Dungeon, knackst Grammatik-Rätseltüren und redest mit NPCs.

- Variante: Spanisch Lateinamerika (ustedes statt vosotros)
- Inhalt: 50 Wörter, 5 Grammatik-Schriftrollen, 8 Dialoge, 16 Satzbau-Rätsel
- Grammatik-Reihenfolge orientiert sich an der A1-Lektionsfolge von elon.io

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Spiel (Code, Design, Logik) |
| `content.js` | Alle Inhalte: Wörter, Grammatik, Rätsel, Dialoge. Neue Inhalte nur hier ergänzen. |

## Auf GitHub Pages veröffentlichen

1. Neues Repository anlegen (öffentlich), z. B. `palabras`.
2. `index.html` und `content.js` hochladen (Add file → Upload files).
3. Settings → Pages → unter „Build and deployment“ bei Source „Deploy from a branch“ wählen, Branch `main`, Ordner `/ (root)`, Save.
4. Nach ein bis zwei Minuten läuft das Spiel unter https://johnsweat.github.io/Palabras/.

## Bedienung

- **Esc** oder 📊 = Chef-Knopf (Tabellen-Ansicht)
- Spielstand liegt im Browser (localStorage). Übertragen zwischen Geräten: ⚙️ → Code kopieren → auf dem anderen Gerät einfügen.
- Aussprache nutzt die eingebaute Sprachausgabe des Browsers (Chrome/Edge empfohlen).
