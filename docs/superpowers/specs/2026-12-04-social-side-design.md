# Social side: swipe på playlister og match med folk

Dato: 2026-12-04

## Hvorfor

SoundSwipe skal have en social funktion: man deler sin playliste, ser andre folk og matcher med folk, der har samme musiksmag. Projektet afleveres af fire studerende (Johan, Danial, Eline og Elisabeth), så funktionen skal kunne bygges og forklares med det, gruppen kan: arrays, objekter, løkker og localStorage.

## Mål

- En ny side, `html/social.html`, hvor man kan se folk og sine matches.
- Man swiper på andres playlister, aldrig på personer.
- Et match kræver gensidigt like (se Matchregel).

## Ikke-mål

- Ingen database og ingen rigtige brugere. Personerne er faste testpersoner i et array.
- Ingen chat. Forsidens tekst nævner "så I kan snakke sammen". Den bør rettes, eller chat bliver en senere opgave.
- Intet krav om Spotify-login for at bruge siden.

## Anti-mål

- Man må ikke kunne swipe på en person eller et profilbillede. Kortet viser altid en playliste.
- Testpersonerne må ikke ligne rigtige fremmede mennesker. De har navne og et farvet bogstav, ikke fotos.

## Tilgange

1. **Faste testpersoner (valgt).** Personer og playlister ligger i et array. Lille opgave, passer til gruppens niveau, og den samme kode kan senere få data fra en database.
2. Faste testpersoner plus egen profil i en database på Vercel. Fravalgt indtil videre: kræver en ny tjeneste og ny serverkode, og Spotifys development mode tillader kun få brugere alligevel.
3. Fuldt socialt medie med rigtige brugere. Fravalgt: for stort (database, sikkerhed, persondata).

## Matchregel (valgt: gensidigt like)

- Du swiper ♥ eller ✖ på en persons playliste.
- Hver testperson "kan lide" dig, hvis din playliste har mindst 2 kunstnere, som personen selv har i sine playlister. Kunstneren er det første navn i `sang.kunstner`, ligesom i `yndlingsKunstner()` i `js/sider/swipe.js`.
- Har du liket mindst én af personens playlister, og kan personen lide dig, er I et match.
- Siden viser, hvor mange kunstnere I har til fælles, fx "Eline – 4 fælles kunstnere".

## Din egen playliste

- `js/sider/swipe.js` gemmer playlisten i localStorage under nøglen `min_playlist`, når den vises (i `visPlaylist()`).
- Findes `min_playlist` ikke, viser den sociale side "Lav først en playliste" med et link til swipe-siden.

## Data

- Ny fil `js/data/personer.js` med arrayet `personer`: Johan, Danial, Eline, Elisabeth og 4 opdigtede personer.
- Hver person: `{ navn, farve, playlister: [ { navn, sange: [...] } ] }`.
- Sangene tages fra `FASTE_SANGE` i `js/spotify/fast-data.js`, så de er rigtige Spotify-sange med billeder. Siden kalder ingen API.
- Personerne skal tilsammen dække flere genrer, så nogen matcher, og andre ikke gør.

## Siden

```
SoundSwipe                                   ← Forside   Swipe

Swipe på playlister
 ┌────────────────────────────┐
 │ [albumcover]               │
 │ "Sommer i bilen"           │
 │ af Eline                   │
 │ Dua Lipa – Houdini         │
 │ Avicii – Levels   (+8)     │
 └────────────────────────────┘
        ✖              ♥

Dine matches
 (E) Eline – 4 fælles kunstnere      [se playlister]

Folk på SoundSwipe
 (J) Johan   (D) Danial   (E) Eline   (E) Elisabeth ...
```

- **Swipe på playlister:** ét kort ad gangen, med de samme knapper og samme stil som swipe-siden. Når alle playlister er swipet, står der "Du har set alle playlister".
- **Dine matches:** personer med gensidigt like. Klik viser deres playlister og sange.
- **Folk:** alle personer med navn og antal playlister. Man kan ikke swipe dem.
- Likes gemmes i localStorage, så matches stadig er der, når siden genindlæses.
- Links: forsiden og swipe-sidens playliste får et link til den sociale side.

## Filer

- Nye: `html/social.html`, `css/social.css`, `js/sider/social.js`, `js/data/personer.js`.
- Ændres: `js/sider/swipe.js` (gem `min_playlist`), `html/forside.html` eller `js/sider/forside.js` (link), `README.md` (mappestruktur).
- Kodestil som resten af projektet: dansk, `let`, almindelige `for`-løkker, kommentarer der forklarer, og `goerSikker()` på tekst, der sættes ind med innerHTML.

## Overladt til den, der bygger

- Navne på de 4 opdigtede personer og deres playlister.
- Præcis layout og farver i `css/social.css`, inden for stilen i `css/faelles.css`.
- Om `goerSikker()` flyttes til en fælles fil, eller kopieres.
