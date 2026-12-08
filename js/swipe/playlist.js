// Brugerens playlist


// Samler playlisten: superlikes først, så likes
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

// Viser playlisten og knapperne under den
function visPlaylist() {
    kortDiv.innerHTML = "";
    taeller.innerText = "";
    visSwipeKnapper(false);

    let tekst = "<h2>Din playlist</h2>";

    // Gemmes, så social-siden kan bruge den
    localStorage.setItem("min_playlist", JSON.stringify(lavPlaylist()));

    if (lavPlaylist().length == 0) {
        playlistDiv.innerHTML = tekst + "<p>Du likede ingen sange.</p>";
        return;
    }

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
    document.querySelector("#social-knap").addEventListener("click", function () {
        window.location.href = SIDE_SOCIAL;
    });

    visAnbefalinger();
}

// Gemmer playlisten på Spotify (logger ind først, hvis man ikke er)
async function gemPlaylist() {
    let playlist = lavPlaylist();

    let token = await gyldigToken();
    if (token == null) {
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
