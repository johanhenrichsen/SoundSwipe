# SoundSwipe

Swipe til højre eller venstre på sange, og gem dem du kan lide som en playlist på Spotify.

## Mappestruktur

```
index.html                Viser ikke noget selv - sender bare videre til html/forside.html.
                          Skal ligge i roden, fordi Vercel og Spotify-login går til roden.

html/                     Siderne (det man ser)
  forside.html            Forsiden med "Start"-knappen.
  swipe.html              Swipe-siden: vælg genrer, swipe sange, få en playlist.

css/                      Udseendet
  faelles.css             Farver, skrift og knapper, som begge sider bruger.
  forside.css             Kun forsiden.
  swipe.css               Kun swipe-siden.

js/                       Det, der sker i browseren
  spotify/                Alt, der taler med Spotify
    indstillinger.js      Faste værdier (client ID, adresser, sidenavne). Ret dem kun her.
    login.js              Log ind og ud med Spotify og hold login'et gyldigt.
    api.js                Hent sange og playlister, og gem playlister på Spotify.
  sider/                  Én fil pr. side
    forside.js            Det, der sker på forsiden.
    swipe.js              Det, der sker på swipe-siden (genrer, sangkort, playlist, anbefalinger).

api/                      Kører på Vercels server, IKKE i browseren
  sange.js                Henter sange fra Spotify, uden at brugeren skal logge ind.
  playlister.js           Henter anbefalede playlister fra Spotify.
```

Mappen `api/` skal hedde præcis `api` og ligge i roden - ellers finder Vercel den ikke.

## Rækkefølgen af scripts

Filerne deler funktioner med hinanden, så de skal indlæses i denne rækkefølge
i HTML'en: `spotify/indstillinger.js` → `spotify/login.js` → `spotify/api.js` → filen i `sider/`.

## Kør lokalt

Åbn projektet med Live Server på `http://127.0.0.1:5500`. Spotify tillader ikke
`localhost` som redirect-adresse. Lokalt hentes sangene fra API'et på Vercel.
