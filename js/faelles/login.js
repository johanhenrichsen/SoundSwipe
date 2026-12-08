// =============================================================
// js/faelles/login.js
// Log ind og ud med Spotify. Bruges af begge sider.
// Kræver: js/faelles/indstillinger.js
//
// BEMÆRK: Login-delen er Spotifys faste opskrift ("Authorization Code med PKCE").
// Den bruger ting, som ikke er en del af pensum (fetch, async/await, crypto).
// Det vigtige er at kunne forklare, HVAD der sker:
//   1. loginMedSpotify() sender brugeren til Spotifys login-side.
//   2. Spotify sender brugeren tilbage til vores side med ?code=... i adressen.
//   3. hentToken(code) bytter koden til et "token" (en adgangsnøgle).
//   4. Tokenet gemmes i localStorage (browserens hukommelse) og bruges til alle kald.
//
// Om fetch, async og await:
//   fetch(adresse) spørger en anden computer om data over internettet.
//   Det tager tid, så vi skriver "await" foran: "vent på svaret, før du går videre".
//   En funktion, der bruger await, skal have "async" foran.
// =============================================================


// ---------- 1. Send brugeren til Spotify ----------

async function loginMedSpotify() {
    // En tilfældig hemmelighed, som kun vi kender.
    // Spotify får kun et "fingeraftryk" af den (code_challenge).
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

// Laver en tilfældig tekst med bogstaver og tal.
// crypto.getRandomValues giver tilfældige tal, som er svære at gætte (bedre end Math.random).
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

// Laver "fingeraftrykket" af hemmeligheden. Spotify kræver præcis denne opskrift
// (SHA-256 og base64url), så den skal ikke ændres.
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


// ---------- 2-3. Byt koden fra Spotify til et token ----------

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
        // throw stopper funktionen med en fejlbesked. Den fanges af try/catch i forside.js.
        throw new Error("Kunne ikke hente token");
    }
    gemToken(data);
}


// ---------- 4. Gem og forny tokenet ----------

function gemToken(data) {
    localStorage.setItem("spotify_access_token", data.access_token);

    if (data.refresh_token != undefined) {
        localStorage.setItem("spotify_refresh_token", data.refresh_token);
    }

    // Tidspunktet, hvor tokenet udløber (i millisekunder). expires_in er i sekunder.
    let udloeb = Date.now() + data.expires_in * 1000;
    localStorage.setItem("spotify_token_udloeb", udloeb);
}

// Tokenet virker kun i en time. Så beder vi Spotify om et nyt.
// Returnerer true, hvis det lykkedes, ellers false.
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

// Returnerer et gyldigt token, eller null hvis brugeren ikke er logget ind.
async function gyldigToken() {
    let token = localStorage.getItem("spotify_access_token");
    let udloeb = Number(localStorage.getItem("spotify_token_udloeb"));

    // Tokenet er gyldigt, hvis der er mere end ét minut (60000 ms) til det udløber.
    if (token != null && Date.now() < udloeb - 60000) {
        return token;
    }

    let fornyet = await fornyToken();
    if (fornyet) {
        return localStorage.getItem("spotify_access_token");
    }
    return null;
}


// ---------- Log ud ----------

function logUd() {
    localStorage.removeItem("spotify_access_token");
    localStorage.removeItem("spotify_refresh_token");
    localStorage.removeItem("spotify_token_udloeb");
    localStorage.removeItem("spotify_code_verifier");
    window.location.href = SIDE_FORSIDE;
}


// ---------- Sørg for at være på den rigtige adresse ----------

// Login-data gemmes pr. adresse. Åbnes siden fx via "localhost" i stedet for
// "127.0.0.1", sendes man videre til den adresse, Spotify kender.
// Returnerer true, hvis vi sendte brugeren videre.
function sendTilRigtigAdresse() {
    let rigtigAdresse = new URL(SPOTIFY_REDIRECT_URI).origin;
    if (window.location.origin == rigtigAdresse) {
        return false;
    }
    window.location.replace(rigtigAdresse + window.location.pathname + window.location.search);
    return true;
}
