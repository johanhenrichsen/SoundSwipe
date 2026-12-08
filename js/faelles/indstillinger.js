// Faste værdier til hele siden

// Client ID fra Spotify (må gerne være offentligt, client secret må ikke)
const SPOTIFY_CLIENT_ID = "851074342da743c78e66289c1f5ab9f4";

// Det, vi beder Spotify om lov til
const SPOTIFY_SCOPES = "user-read-private playlist-modify-private playlist-modify-public";

// Sidernes filnavne
const SIDE_FORSIDE = "forside.html";
const SIDE_SWIPE = "swipe.html";
const SIDE_SOCIAL = "social.html";

let adresse = window.location.hostname;

// Kører vi lokalt med Live Server?
let erLokal = false;
if (adresse == "127.0.0.1" || adresse == "localhost") {
    erLokal = true;
}

// Hvor Spotify sender brugeren hen efter login
let SPOTIFY_REDIRECT_URI = "https://soundswipe-bice.vercel.app/";
if (erLokal) {
    SPOTIFY_REDIRECT_URI = "http://127.0.0.1:5500/";
}

// Vores API'er (lokalt bruges dem på Vercel)
let SANGE_API = "/api/sange";
let PLAYLISTER_API = "/api/playlister";
if (erLokal) {
    SANGE_API = "https://soundswipe-bice.vercel.app/api/sange";
    PLAYLISTER_API = "https://soundswipe-bice.vercel.app/api/playlister";
}

// true = brug data fra fast-data.js i stedet for Spotify
const BRUG_FAST_DATA = true;
