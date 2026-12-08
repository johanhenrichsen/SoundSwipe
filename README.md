# SoundSwipe

Swipe til højre eller venstre på sange, og gem dem du kan lide som en playlist på Spotify.

## Mappestruktur

```
index.html                Viser ikke noget selv - sender bare videre til html/forside.html.
                          Skal ligge i roden, fordi Vercel og Spotify-login går til roden.

html/                     Siderne (det man ser)
  forside.html            Forsiden med "Start"-knappen.
  swipe.html              Swipe-siden: vælg genrer, swipe sange, få en playlist.
  social.html             Den sociale side: se matches og folk.

css/                      Udseendet
  faelles.css             Farver, skrift, logo, knapper og links i toppen, som alle sider bruger.
  forside.css             Kun forsiden.
  swipe.css               Kun swipe-siden.
  social.css              Kun den sociale side.

billeder/                 Billederne til galleriet på forsiden.

js/                       Det, der sker i browseren. Én mappe pr. side + det, der deles.
  faelles/                Bruges af flere sider
    indstillinger.js      Faste værdier (client ID, adresser, sidenavne). Ret dem kun her.
    hjaelp.js             Små hjælpefunktioner (goerSikker, forkort).
    login.js              Log ind og ud med Spotify og hold login'et gyldigt.
    spotify.js            Hent sange og playlister, og gem playlister på Spotify.
  data/                   Faste lister
    fast-data.js          Faste sange og playlister, så vi ikke kalder Spotify, mens vi udvikler.
    personer.js           Faste testpersoner med playlister til den sociale side.
  forside/
    forside.js            Det, der sker på forsiden.
  swipe/                  Alt til swipe-siden
    variabler.js          Data og elementer på siden, som swipe-filerne deler.
    genrer.js             Genrevalget: genre-knapperne og Start.
    playlist.js           Vis playlisten og gem den på Spotify.
    anbefalinger.js       Anbefalede playlister med yndlingskunstneren.
    swipe.js              Selve swipet: hent sange, swipe, fortryd, træk kortet, knapper og opstart.
  social/
    social.js             Det, der sker på den sociale side (matches og folk).

Hvor ligger koden? Hører den til én side, ligger den i sidens mappe.
Bruges den af flere sider, ligger den i faelles/. Er det bare en fast liste, ligger den i data/.

api/                      Kører på Vercels server, IKKE i browseren
  sange.js                Henter sange fra Spotify, uden at brugeren skal logge ind.
  playlister.js           Henter anbefalede playlister fra Spotify.
```

Mappen `api/` skal hedde præcis `api` og ligge i roden - ellers finder Vercel den ikke.

## Rækkefølgen af scripts

Filerne deler funktioner med hinanden, så rækkefølgen i HTML'en betyder noget:
først filerne i `faelles/` og `data/`, så sidens egne filer, og sidens hovedfil til sidst.

- Forsiden: `faelles/indstillinger.js` → `faelles/login.js` → `forside/forside.js`
- Swipe-siden: `faelles/indstillinger.js` → `faelles/hjaelp.js` → `faelles/login.js` → `data/fast-data.js` → `faelles/spotify.js` → `swipe/variabler.js` → `swipe/genrer.js` → `swipe/playlist.js` → `swipe/anbefalinger.js` → `swipe/swipe.js`
- Den sociale side: `faelles/indstillinger.js` → `faelles/hjaelp.js` → `data/fast-data.js` → `data/personer.js` → `social/social.js`

## Kør lokalt

Åbn projektet med Live Server på `http://127.0.0.1:5500`. Spotify tillader ikke
`localhost` som redirect-adresse. Lokalt hentes sangene fra API'et på Vercel.
