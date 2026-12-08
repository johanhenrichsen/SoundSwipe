// =============================================================
// js/swipe/playlist.js
// Brugerens playlist: vis den, og gem den på Spotify.
// Kræver: js/swipe/variabler.js, js/swipe/anbefalinger.js, js/faelles/hjaelp.js, js/faelles/login.js, js/faelles/spotify.js
// Indlæses af html/swipe.html (se rækkefølgen dér).
// =============================================================


// ---------- Playlist ----------

// Samler playlisten i den rigtige rækkefølge: først superlikes, så almindelige likes.
function lavPlaylist() {
    let ordnetPlaylist = [];
    for (let i = 0; i < superlikedeSange.length; i++) {
        ordnetPlaylist.push(superlikedeSange[i]);
    }
    for (let i = 0; i < likedeSange.length; i++) {
        ordnetPlaylist.push(likedeSange[i]);
    }
    return ordnetPlaylist;
}

function visPlaylist() {
    kortDiv.innerHTML = "";
    taeller.innerText = "";
    visSwipeKnapper(false);

    let tekst = "<h2>Din playlist</h2>";

    // Husk playlisten i browseren, så den sociale side (social.html) kan bruge den.
    // JSON.stringify laver arrayet om til tekst, fordi localStorage kun kan gemme tekst.
    localStorage.setItem("min_playlist", JSON.stringify(lavPlaylist()));

    if (lavPlaylist().length == 0) {
        playlistDiv.innerHTML = tekst + "<p>Du likede ingen sange.</p>";
        return;
    }

    // Superlikes vises først og får en stjerne.
    for (let i = 0; i < superlikedeSange.length; i++) {
        let sang = superlikedeSange[i];
        tekst = tekst + "<p>★ " + goerSikker(sang.navn) + " – " + goerSikker(sang.kunstner) + "</p>";
    }
    for (let i = 0; i < likedeSange.length; i++) {
        let sang = likedeSange[i];
        tekst = tekst + "<p>" + goerSikker(sang.navn) + " – " + goerSikker(sang.kunstner) + "</p>";
    }

    tekst = tekst + "<button id='gem-knap'>Gem på Spotify</button>";
    tekst = tekst + " <button id='social-knap'>Find folk med samme smag</button>";
    playlistDiv.innerHTML = tekst;
    document.querySelector("#gem-knap").addEventListener("click", gemPlaylist);
    // Knappen sender en videre til den sociale side, ligesom "Se folk og matches" på forsiden.
    document.querySelector("#social-knap").addEventListener("click", function () {
        window.location.href = SIDE_SOCIAL;
    });

    visAnbefalinger();
}

async function gemPlaylist() {
    let playlist = lavPlaylist();

    // Ikke logget ind? Husk playlisten i localStorage, log ind,
    // og kom tilbage hertil bagefter (se startSwipe nederst).
    let token = await gyldigToken();
    if (token == null) {
        // Gem superlikes og likes hver for sig, så stjernerne ikke forsvinder efter login.
        let ventende = { superlikes: superlikedeSange, likes: likedeSange };
        localStorage.setItem("ventende_playlist", JSON.stringify(ventende));
        loginMedSpotify();
        return;
    }

    playlistDiv.innerHTML = "<p>Gemmer playlisten...</p>";
    try {
        let gemt = await gemPlaylistPaaSpotify("Min SoundSwipe-playlist", playlist);
        playlistDiv.innerHTML =
            "<h2>Gemt!</h2>" +
            "<p><a href='" + gemt.external_urls.spotify + "' target='_blank'>Åbn playlisten i Spotify</a></p>";
    } catch (fejl) {
        playlistDiv.innerHTML = "<p>Kunne ikke gemme: " + fejl.message + "</p>";
    }
}
