// =============================================================
// api/playlister.js
// Kører på Vercels server - IKKE i browseren.
// Søger efter playlister på Spotify, uden at brugeren skal logge ind.
// Bruges til at anbefale playlister, når man er færdig med at swipe.
//
// Virker på samme måde som api/sange.js ("Client Credentials"):
//   Appen logger selv ind hos Spotify med sin client secret, som ligger
//   hemmeligt på Vercel i miljøvariablen SPOTIFY_CLIENT_SECRET.
//
// Brug fra siden:  /api/playlister?q=Taylor Swift
// Svar:            { playlister: [ { id, navn, billede, link }, ... ] }
// =============================================================

// .trim() fjerner usynlige mellemrum/linjeskift, der kan komme med, når man kopierer.
const CLIENT_ID = (process.env.SPOTIFY_CLIENT_ID || "851074342da743c78e66289c1f5ab9f4").trim();
const CLIENT_SECRET = (process.env.SPOTIFY_CLIENT_SECRET || "").trim();

// Adresser der må kalde API'et fra en anden side (Live Server når I udvikler lokalt).
const TILLADTE_ADRESSER = ["http://127.0.0.1:5500"];

// App-tokenet gemmes, så vi ikke skal hente et nyt ved hvert kald (det holder en time).
let appToken = null;
let tokenUdloeb = 0;

async function hentAppToken() {
    if (appToken && Date.now() < tokenUdloeb - 60000) return appToken;

    const svar = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: "Basic " + Buffer.from(CLIENT_ID + ":" + CLIENT_SECRET).toString("base64"),
        },
        body: new URLSearchParams({ grant_type: "client_credentials" }),
    });
    const data = await svar.json();
    if (!data.access_token) {
        throw new Error(data.error_description || data.error || "Kunne ikke hente app-token");
    }
    appToken = data.access_token;
    tokenUdloeb = Date.now() + data.expires_in * 1000;
    return appToken;
}

// Gør Spotifys store playlist-objekt småt: kun det siden bruger.
function formPlaylist(playlist) {
    return {
        id: playlist.id,
        navn: playlist.name,
        billede: playlist.images && playlist.images.length > 0 ? playlist.images[0].url : null,
        link: playlist.external_urls.spotify,
    };
}

export async function GET(request) {
    const url = new URL(request.url);
    const afsender = request.headers.get("origin");

    const headers = {
        "Cache-Control": "s-maxage=300", // Vercel husker svaret i 5 min
        Vary: "Origin",
    };
    if (TILLADTE_ADRESSER.includes(afsender)) {
        headers["Access-Control-Allow-Origin"] = afsender;
    }

    if (!CLIENT_SECRET) {
        return Response.json({ fejl: "SPOTIFY_CLIENT_SECRET mangler på Vercel" }, { status: 500, headers });
    }

    // Hvad der søges efter, fx navnet på den kunstner brugeren har liket mest.
    const soegning = (url.searchParams.get("q") || "pop").slice(0, 100);

    try {
        const token = await hentAppToken();
        const svar = await fetch(
            "https://api.spotify.com/v1/search?type=playlist&limit=10&q=" + encodeURIComponent(soegning),
            { headers: { Authorization: "Bearer " + token } }
        );
        if (!svar.ok) {
            return Response.json({ fejl: "Spotify fejl " + svar.status }, { status: 502, headers });
        }
        const data = await svar.json();

        // Spotify sender nogle gange tomme pladser (null) med i listen - dem springer vi over.
        const playlister = data.playlists.items.filter((p) => p !== null).map(formPlaylist);
        return Response.json({ playlister: playlister }, { headers });
    } catch (fejl) {
        return Response.json({ fejl: fejl.message }, { status: 500, headers });
    }
}
