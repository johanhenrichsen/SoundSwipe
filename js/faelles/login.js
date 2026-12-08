// Log ind og ud med Spotify


// Sender brugeren til Spotifys login-side
async function loginMedSpotify() {
    let verifier = tilfaeldigTekst(64);
    localStorage.setItem("spotify_code_verifier", verifier);

    let challenge = await lavCodeChallenge(verifier);

    let adresse = "https://accounts.spotify.com/authorize" +
        "?client_id=" + SPOTIFY_CLIENT_ID +
        "&response_type=code" +
        "&redirect_uri=" + encodeURIComponent(SPOTIFY_REDIRECT_URI) +
        "&scope=" + encodeURIComponent(SPOTIFY_SCOPES) +
        "&code_challenge_method=S256" +
        "&code_challenge=" + challenge;

    window.location.href = adresse;
}

// Laver en tilfældig tekst af bogstaver og tal
function tilfaeldigTekst(laengde) {
    let tegn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let tilfaeldigeTal = crypto.getRandomValues(new Uint8Array(laengde));
    let resultat = "";
    for (let i = 0; i < laengde; i++) {
        let index = tilfaeldigeTal[i] % tegn.length;
        resultat = resultat + tegn[index];
    }
    return resultat;
}

// Laver den kode, Spotify kræver ved login
async function lavCodeChallenge(verifier) {
    let data = new TextEncoder().encode(verifier);
    let hash = new Uint8Array(await crypto.subtle.digest("SHA-256", data));

    let tekst = "";
    for (let i = 0; i < hash.length; i++) {
        tekst = tekst + String.fromCharCode(hash[i]);
    }

    return btoa(tekst)
        .replaceAll("=", "")
        .replaceAll("+", "-")
        .replaceAll("/", "_");
}

// Bytter koden fra Spotify til et token
async function hentToken(code) {
    let verifier = localStorage.getItem("spotify_code_verifier");

    let svar = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "client_id=" + SPOTIFY_CLIENT_ID +
            "&grant_type=authorization_code" +
            "&code=" + encodeURIComponent(code) +
            "&redirect_uri=" + encodeURIComponent(SPOTIFY_REDIRECT_URI) +
            "&code_verifier=" + verifier
    });
    let data = await svar.json();

    if (data.access_token == undefined) {
        throw new Error("Kunne ikke hente token");
    }
    gemToken(data);
}

// Gemmer tokenet og hvornår det udløber
function gemToken(data) {
    localStorage.setItem("spotify_access_token", data.access_token);

    if (data.refresh_token != undefined) {
        localStorage.setItem("spotify_refresh_token", data.refresh_token);
    }

    let udloeb = Date.now() + data.expires_in * 1000;
    localStorage.setItem("spotify_token_udloeb", udloeb);
}

// Henter et nyt token, når det gamle er udløbet
async function fornyToken() {
    let refresh = localStorage.getItem("spotify_refresh_token");
    if (refresh == null) {
        return false;
    }

    let svar = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "client_id=" + SPOTIFY_CLIENT_ID +
            "&grant_type=refresh_token" +
            "&refresh_token=" + encodeURIComponent(refresh)
    });
    let data = await svar.json();

    if (data.access_token == undefined) {
        return false;
    }
    gemToken(data);
    return true;
}

// Giver et gyldigt token, eller null hvis man ikke er logget ind
async function gyldigToken() {
    let token = localStorage.getItem("spotify_access_token");
    let udloeb = Number(localStorage.getItem("spotify_token_udloeb"));

    if (token != null && Date.now() < udloeb - 60000) {
        return token;
    }

    let fornyet = await fornyToken();
    if (fornyet) {
        return localStorage.getItem("spotify_access_token");
    }
    return null;
}

// Logger ud og går til forsiden
function logUd() {
    localStorage.removeItem("spotify_access_token");
    localStorage.removeItem("spotify_refresh_token");
    localStorage.removeItem("spotify_token_udloeb");
    localStorage.removeItem("spotify_code_verifier");
    window.location.href = SIDE_FORSIDE;
}

// Sender videre til den adresse, Spotify kender (fx localhost -> 127.0.0.1)
function sendTilRigtigAdresse() {
    let rigtigAdresse = new URL(SPOTIFY_REDIRECT_URI).origin;
    if (window.location.origin == rigtigAdresse) {
        return false;
    }
    window.location.replace(rigtigAdresse + window.location.pathname + window.location.search);
    return true;
}
