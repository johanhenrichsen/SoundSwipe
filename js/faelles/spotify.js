// Henter og gemmer data hos Spotify


// Henter 10 sange (side 0 = de første 10)
async function hentSange(soegning, side) {
    if (BRUG_FAST_DATA) {
        if (side > 0 || FASTE_SANGE[soegning] == undefined) {
            return [];
        }
        return FASTE_SANGE[soegning];
    }

    let adresse = SANGE_API + "?q=" + encodeURIComponent(soegning) + "&offset=" + side * 10;
    let svar = await fetch(adresse);
    let data = await svar.json();

    if (svar.ok == false) {
        throw new Error(data.fejl);
    }
    return data.sange;
}

// Søger efter op til 10 playlister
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
    return data.playlister;
}

// Sender data til brugerens Spotify-konto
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

// Laver en playlist på Spotify og lægger sangene i
async function gemPlaylistPaaSpotify(navn, sange) {
    let playlist = await sendTilSpotify("/me/playlists", {
        name: navn,
        public: false,
        description: "Lavet med SoundSwipe"
    });

    let uris = sange.map(sang => sang.uri);
    await sendTilSpotify("/playlists/" + playlist.id + "/items", { uris: uris });

    return playlist;
}
