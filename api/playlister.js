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
// Svar (JSON):     { playlister: [ { id, navn, billede, link }, ... ] }
// =============================================================


// ---------- Indstillinger ----------

let CLIENT_ID = "851074342da743c78e66289c1f5ab9f4";
if (process.env.SPOTIFY_CLIENT_ID != undefined) {
    CLIENT_ID = process.env.SPOTIFY_CLIENT_ID.trim();
}

let CLIENT_SECRET = "";
if (process.env.SPOTIFY_CLIENT_SECRET != undefined) {
    CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET.trim();
}

// Adresser der må kalde API'et fra en anden side (Live Server, når I udvikler lokalt).
let TILLADTE_ADRESSER = ["http://127.0.0.1:5500"];

// App-tokenet gemmes, så vi ikke skal hente et nyt ved hvert kald (det holder en time).
let appToken = null;
let tokenUdloeb = 0;


// ---------- Log ind hos Spotify som app ----------

async function hentAppToken() {
    if (appToken != null && Date.now() < tokenUdloeb - 60000) {
        return appToken;
    }

    let noegle = Buffer.from(CLIENT_ID + ":" + CLIENT_SECRET).toString("base64");

    let svar = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "Authorization": "Basic " + noegle
        },
        body: "grant_type=client_credentials"
    });
    let data = await svar.json();

    if (data.access_token == undefined) {
        throw new Error("Kunne ikke hente app-token");
    }

    appToken = data.access_token;
    tokenUdloeb = Date.now() + data.expires_in * 1000;
    return appToken;
}


// ---------- Gør Spotifys store playlist-objekt småt ----------

function formPlaylist(playlist) {
    let billede = null;
    if (playlist.images != null && playlist.images.length > 0) {
        billede = playlist.images[0].url;
    }

    return {
        id: playlist.id,
        navn: playlist.name,
        billede: billede,
        link: playlist.external_urls.spotify
    };
}


// ---------- Selve API'et ----------

export async function GET(request) {
    let url = new URL(request.url);
    let afsender = request.headers.get("origin");

    let headers = {
        "Cache-Control": "s-maxage=300",   // Vercel husker svaret i 5 minutter
        "Vary": "Origin"
    };
    if (TILLADTE_ADRESSER.includes(afsender)) {
        headers["Access-Control-Allow-Origin"] = afsender;
    }

    if (CLIENT_SECRET == "") {
        return Response.json({ fejl: "SPOTIFY_CLIENT_SECRET mangler på Vercel" }, { status: 500, headers: headers });
    }

    // Hvad der søges efter, fx navnet på den kunstner, brugeren har liket mest.
    let soegning = url.searchParams.get("q");
    if (soegning == null) {
        soegning = "pop";
    }
    soegning = soegning.slice(0, 100);

    try {
        let token = await hentAppToken();
        let adresse = "https://api.spotify.com/v1/search?type=playlist&limit=10" +
            "&q=" + encodeURIComponent(soegning);

        let svar = await fetch(adresse, {
            headers: { "Authorization": "Bearer " + token }
        });

        if (svar.ok == false) {
            return Response.json({ fejl: "Spotify fejl " + svar.status }, { status: 502, headers: headers });
        }

        let data = await svar.json();

        // Spotify sender nogle gange tomme pladser (null) med i listen - dem springer vi over.
        let playlister = data.playlists.items
            .filter(playlist => playlist != null)
            .map(formPlaylist);

        return Response.json({ playlister: playlister }, { headers: headers });
    } catch (fejl) {
        return Response.json({ fejl: fejl.message }, { status: 500, headers: headers });
    }
}
