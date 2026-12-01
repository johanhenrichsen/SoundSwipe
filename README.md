# SoundSwipe

Swipe til højre eller venstre på sange, og gem dem du kan lide som en playlist på Spotify.

## Mappestruktur

```
index.html              Forsiden. Spotify sender også brugeren hertil efter login.
swipe.html              Swipe-siden.

css/
  faelles.css           Stil der bruges på begge sider.
  forside.css           Kun forsiden.
  swipe.css             Kun swipe-siden.

js/
  indstillinger.js      Faste værdier (client ID, adresser, sidenavne). Ret dem kun her.
  spotify/
    login.js            Log ind og ud med Spotify (PKCE) og hold tokenet gyldigt.
    api.js              Hent sange og gem playlister hos Spotify.
  sider/
    forside.js          Det der sker på forsiden.
    swipe.js            Det der sker på swipe-siden (sangkort, swipe, playlist).

api/
  sange.js              Kører på Vercels server, ikke i browseren. Henter sange
                        fra Spotify uden at brugeren skal logge ind.
```

## Rækkefølgen af scripts

Filerne deler funktioner med hinanden, så de skal indlæses i denne rækkefølge
i HTML'en: `indstillinger.js` → `spotify/login.js` → `spotify/api.js` → filen i `sider/`.

## Kør lokalt

Åbn projektet med Live Server på `http://127.0.0.1:5500`. Spotify tillader ikke
`localhost` som redirect-adresse. Lokalt hentes sangene fra API'et på Vercel.
