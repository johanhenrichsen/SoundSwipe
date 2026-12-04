# SoundSwipe

Swipe til højre eller venstre på sange, og gem dem du kan lide som en playlist på Spotify.

## Mappestruktur

```
index.html                Viser ikke noget selv - sender bare videre til html/forside.html.
                          Skal ligge i roden, fordi Vercel og Spotify-login går til roden.

html/                     Siderne (det man ser)
  forside.html            Forsiden med "Start"-knappen.
  swipe.html              Swipe-siden: vælg genrer, swipe sange, få en playlist.
  social.html             Den sociale side: swipe på andres playlister, se matches og folk.

css/                      Udseendet
  faelles.css             Farver, skrift og knapper, som begge sider bruger.
  forside.css             Kun forsiden.
  swipe.css               Swipe-siden. Den sociale side bruger den også til kortet og knapperne.
  social.css              Kun den sociale side.

js/                       Det, der sker i browseren
  spotify/                Alt, der taler med Spotify
    indstillinger.js      Faste værdier (client ID, adresser, sidenavne). Ret dem kun her.
    login.js              Log ind og ud med Spotify og hold login'et gyldigt.
    api.js                Hent sange og playlister, og gem playlister på Spotify.
    fast-data.js          Faste sange og playlister, så vi ikke kalder Spotify, mens vi udvikler.
  data/
    personer.js           Faste testpersoner med playlister til den sociale side.
  swipe/                  Swipe-sidens kode, delt op efter hvad den gør
    faelles.js            Data, elementer på siden og hjælpefunktioner, som de andre filer deler.
    genrer.js             Genrevalget: genre-knapperne og Start.
    sangeSwipe.js         Hent sange, swipe, fortryd og træk kortet.
    playlist.js           Vis playlisten og gem den på Spotify.
    anbefalinger.js       Anbefalede playlister med yndlingskunstneren.
  sider/                  Én fil pr. side
    forside.js            Det, der sker på forsiden.
    swipe.js              Starter swipe-siden og sætter knapperne op (resten ligger i swipe/).
    social.js             Det, der sker på den sociale side (swipe på playlister, matches).

api/                      Kører på Vercels server, IKKE i browseren
  sange.js                Henter sange fra Spotify, uden at brugeren skal logge ind.
  playlister.js           Henter anbefalede playlister fra Spotify.
```

Mappen `api/` skal hedde præcis `api` og ligge i roden - ellers finder Vercel den ikke.

## Rækkefølgen af scripts

Filerne deler funktioner med hinanden, så de skal indlæses i denne rækkefølge
i HTML'en: `spotify/indstillinger.js` → `spotify/login.js` → `spotify/api.js` → filen i `sider/`.

`spotify/fast-data.js` skal komme før `spotify/api.js` og `data/personer.js`, som bruger den.
Swipe-siden indlæser filerne i `swipe/` mellem `spotify/api.js` og `sider/swipe.js`, med `swipe/faelles.js` først.
Den sociale side indlæser kun: `spotify/indstillinger.js` → `spotify/fast-data.js` → `data/personer.js` → `sider/social.js`.

## Kør lokalt

Åbn projektet med Live Server på `http://127.0.0.1:5500`. Spotify tillader ikke
`localhost` som redirect-adresse. Lokalt hentes sangene fra API'et på Vercel.
