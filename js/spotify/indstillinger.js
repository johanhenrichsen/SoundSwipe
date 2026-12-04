// =============================================================
// js/spotify/indstillinger.js
// Faste værdier, som resten af koden bruger. Ret dem kun her.
// Vi bruger const, fordi værdierne aldrig ændres, mens siden kører.
// =============================================================

// Client ID fra Spotify Developer Dashboard.
// Det er offentligt, så det må gerne stå her.
// Læg ALDRIG en "client secret" i koden - den ligger kun på Vercel.
const SPOTIFY_CLIENT_ID = "851074342da743c78e66289c1f5ab9f4";

// Hvad appen beder brugeren om lov til hos Spotify.
const SPOTIFY_SCOPES = "user-read-private playlist-modify-private playlist-modify-public";

// Sidernes filnavne, så de kun står ét sted. Alle sider ligger i mappen html/.
const SIDE_FORSIDE = "forside.html";
const SIDE_SWIPE = "swipe.html";
const SIDE_SOCIAL = "social.html";

// Adressen på den side, vi kører på lige nu, fx "127.0.0.1" eller "soundswipe-bice.vercel.app".
let adresse = window.location.hostname;

// Kører vi lokalt med Live Server?
let erLokal = false;
if (adresse == "127.0.0.1" || adresse == "localhost") {
    erLokal = true;
}

// Adressen Spotify sender brugeren tilbage til efter login.
// Begge adresser skal stå PRÆCIS sådan under "Redirect URIs" i Spotify-dashboardet.
// Spotify tillader ikke "localhost", så lokalt bruges 127.0.0.1:5500.
let SPOTIFY_REDIRECT_URI = "https://soundswipe-bice.vercel.app/";
if (erLokal) {
    SPOTIFY_REDIRECT_URI = "http://127.0.0.1:5500/";
}

// Vores egne API'er på Vercel (se mappen api/).
// Live Server kan ikke køre serverkode, så lokalt bruger vi dem, der ligger på Vercel.
let SANGE_API = "/api/sange";
let PLAYLISTER_API = "/api/playlister";
if (erLokal) {
    SANGE_API = "https://soundswipe-bice.vercel.app/api/sange";
    PLAYLISTER_API = "https://soundswipe-bice.vercel.app/api/playlister";
}

// Fast data i stedet for API-kald, mens vi udvikler (se js/spotify/fast-data.js).
//   true:  sange og playlister læses fra arrays i fast-data.js. Der sendes ingen kald til Spotify.
//   false: sange og playlister hentes fra vores API'er som normalt. Brug false, når vi afleverer.
// At gemme en playlist på brugerens konto kalder altid Spotify, også når den står på true.
const BRUG_FAST_DATA = true;
