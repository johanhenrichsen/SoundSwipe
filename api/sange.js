// =============================================================
// api/sange.js
// Kører på Vercels server - IKKE i browseren.
// Henter sange fra Spotify, uden at brugeren skal logge ind.
//
// Sådan virker det ("Client Credentials"):
//   Appen logger selv ind hos Spotify med sin client secret.
//   Secret'en ligger hemmeligt på Vercel i miljøvariablen SPOTIFY_CLIENT_SECRET,
//   så den aldrig kommer ud til browseren.
//
// Brug fra siden:  /api/sange?q=genre:pop&offset=0
// Svar (JSON):     { sange: [ { id, uri, navn, kunstner, billede }, ... ] }
//
// "export" og "Response" er Vercels måde at lave en server-funktion på.
// =============================================================


// ---------- Indstillinger ----------

// process.env er serverens hemmelige indstillinger på Vercel.
// .trim() fjerner usynlige mellemrum, der kan komme med, når man kopierer.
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
    // Har vi allerede et token, der virker mindst ét minut endnu? Så genbrug det.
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


// ---------- Gør Spotifys store sang-objekt småt ----------

// Vi beholder kun det, siden bruger.
function formSang(sang) {
    let kunstnere = sang.artists.map(kunstner => kunstner.name);

    let billede = null;
    if (sang.album.images.length > 0) {
        billede = sang.album.images[0].url;
    }

    return {
        id: sang.id,
        uri: sang.uri,
        navn: sang.name,
        kunstner: kunstnere.join(", "),
        billede: billede
    };
}


// ---------- Selve API'et ----------

// Vercel kører denne funktion, hver gang nogen åbner /api/sange.
export async function GET(request) {
    let url = new URL(request.url);
    let afsender = request.headers.get("origin");

    let headers = {
        // Vercel husker svaret i et døgn (86400 sekunder), så samme søgning ikke rammer Spotify igen.
        // stale-while-revalidate: Vercel må vise et gammelt svar i op til en uge, mens det henter et nyt.
        // Det sparer mange kald, fordi siden altid henter de samme kunstnere.
        "Cache-Control": "s-maxage=86400, stale-while-revalidate=604800",
        "Vary": "Origin"
    };
    if (TILLADTE_ADRESSER.includes(afsender)) {
        headers["Access-Control-Allow-Origin"] = afsender;
    }

    if (CLIENT_SECRET == "") {
        return Response.json({ fejl: "SPOTIFY_CLIENT_SECRET mangler på Vercel" }, { status: 500, headers: headers });
    }

    // Hvad der søges efter. Uden søgning bruger vi "genre:pop".
    let soegning = url.searchParams.get("q");
    if (soegning == null) {
        soegning = "genre:pop";
    }
    soegning = soegning.slice(0, 100);

    // Spotify giver max 10 resultater pr. søgning. offset bruges til at hente "næste side".
    // Spotify tillader offset fra 0 til 990.
    let offset = Number(url.searchParams.get("offset"));
    if (Number.isNaN(offset) || offset < 0) {
        offset = 0;
    }
    if (offset > 990) {
        offset = 990;
    }

    try {
        let token = await hentAppToken();
        let adresse = "https://api.spotify.com/v1/search?type=track&limit=10" +
            "&offset=" + offset +
            "&q=" + encodeURIComponent(soegning);

        let svar = await fetch(adresse, {
            headers: { "Authorization": "Bearer " + token }
        });

        if (svar.ok == false) {
            // Fejl må ikke huskes af Vercel, ellers bliver fejlen ved med at blive vist.
            headers["Cache-Control"] = "no-store";

            // 429 betyder, at Spotify synes, vi har spurgt for mange gange.
            // Spotify fortæller i "Retry-After", hvor mange sekunder vi skal vente.
            if (svar.status == 429) {
                let vent = svar.headers.get("retry-after");
                return Response.json({ fejl: "Spotify har for mange kald lige nu. Prøv igen om " + vent + " sekunder." }, { status: 429, headers: headers });
            }
            return Response.json({ fejl: "Spotify fejl " + svar.status }, { status: 502, headers: headers });
        }

        let data = await svar.json();
        let sange = data.tracks.items.map(formSang);
        return Response.json({ sange: sange }, { headers: headers });
    } catch (fejl) {
        headers["Cache-Control"] = "no-store";
        return Response.json({ fejl: fejl.message }, { status: 500, headers: headers });
    }
}
