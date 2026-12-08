// =============================================================
// js/faelles/spotify.js
// Henter og gemmer data hos Spotify.
// Kræver: js/faelles/indstillinger.js, js/faelles/login.js, js/data/fast-data.js
//
// To slags kald:
//   - UDEN login: hentSange() og hentPlaylister() spørger vores egne API'er
//     på Vercel (api/sange.js og api/playlister.js).
//   - MED login:  gemPlaylistPaaSpotify() gemmer på brugerens egen konto.
//
// Svarene kommer som JSON (kapitel 27). svar.json() laver JSON-teksten
// om til JavaScript-data, ligesom JSON.parse.
//
// Er BRUG_FAST_DATA true (js/faelles/indstillinger.js), svarer hentSange() og
// hentPlaylister() i stedet med de faste arrays fra js/data/fast-data.js.
// =============================================================


// ---------- Uden login ----------

// Henter 10 sange. side 0 = de første 10, side 1 = de næste 10 osv.
async function hentSange(soegning, side) {
    if (BRUG_FAST_DATA) {
        // Den faste data har kun den første side. Findes søgningen ikke, får man en tom liste.
        if (side > 0 || FASTE_SANGE[soegning] == undefined) {
            return [];
        }
        return FASTE_SANGE[soegning];
    }

    let adresse = SANGE_API + "?q=" + encodeURIComponent(soegning) + "&offset=" + side * 10;
    let svar = await fetch(adresse);
    let data = await svar.json();

    if (svar.ok == false) {
        // Serveren sender en forklaring med i data.fejl, fx at Spotify har for mange kald.
        throw new Error(data.fejl);
    }
    return data.sange;   // et array af sang-objekter: { id, uri, navn, kunstner, billede }
}

// Søger efter playlister, fx med navnet på en kunstner. Giver op til 10 tilbage.
async function hentPlaylister(soegning) {
    if (BRUG_FAST_DATA) {
        if (FASTE_PLAYLISTER[soegning] == undefined) {
            return [];
        }
        return FASTE_PLAYLISTER[soegning];
    }

    let adresse = PLAYLISTER_API + "?q=" + encodeURIComponent(soegning);
    let svar = await fetch(adresse);
    let data = await svar.json();

    if (svar.ok == false) {
        throw new Error(data.fejl);
    }
    return data.playlister;   // et array af playlist-objekter: { id, navn, billede, link }
}


// ---------- Med login ----------

// Sender data til brugerens Spotify-konto og returnerer Spotifys svar.
// sti er fx "/me/playlists". data er et objekt, som sendes med som JSON.
async function sendTilSpotify(sti, data) {
    let token = await gyldigToken();
    if (token == null) {
        throw new Error("Ikke logget ind");
    }

    let svar = await fetch("https://api.spotify.com/v1" + sti, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (svar.ok == false) {
        throw new Error("Spotify fejl " + svar.status);
    }
    return await svar.json();
}

// Opretter en playlist på brugerens konto og lægger sangene i.
// Returnerer playlisten (et objekt fra Spotify).
async function gemPlaylistPaaSpotify(navn, sange) {
    let playlist = await sendTilSpotify("/me/playlists", {
        name: navn,
        public: false,
        description: "Lavet med SoundSwipe"
    });

    // Spotify skal kun bruge sangenes uri, fx "spotify:track:123".
    let uris = sange.map(sang => sang.uri);
    await sendTilSpotify("/playlists/" + playlist.id + "/items", { uris: uris });

    return playlist;
}
