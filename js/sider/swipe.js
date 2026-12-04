// =============================================================
// js/sider/swipe.js
// Logik til swipe-siden (swipe.html): vælg genrer, swipe sange,
// vis playlisten og anbefal andre playlister.
// Koden er delt op i flere filer i js/swipe/, så den er lettere at finde rundt i:
//   faelles.js       data, elementer på siden og hjælpefunktioner
//   genrer.js        genrevalget
//   sangeSwipe.js    hent sange, swipe, fortryd og træk kortet
//   playlist.js      vis og gem playlisten
//   anbefalinger.js  anbefalede playlister
// Denne fil sætter knapperne op og starter siden. Den skal indlæses sidst.
// Kræver: js/spotify/indstillinger.js, js/spotify/login.js, js/spotify/api.js og alle filer i js/swipe/
//
// Swipe virker UDEN login. Login sker først, når man vil gemme
// playlisten på sin egen Spotify-konto.
// =============================================================


// ---------- Knapper ----------

knapNej.addEventListener("click", swipeNej);
knapJa.addEventListener("click", swipeJa);
knapSuper.addEventListener("click", swipeSuperJa);
knapLogUd.addEventListener("click", logUd);
knapFortryd.addEventListener("click", fortrydSwipe);
knapVisPlaylist.addEventListener("click", visPlaylist);   // stop med at swipe og se playlisten med det samme
startKnap.addEventListener("click", startMedGenrer);

// Tegn genre-knapperne og hent et albumcover til hver af dem.
visGenreKnapper();
for (let i = 0; i < genrer.length; i++) {
    visGenreBillede(genrer[i]);
}


// ---------- Opstart ----------

async function startSwipe() {
    if (sendTilRigtigAdresse()) {
        return;
    }

    // Swipe-knapperne vises først, når brugeren har valgt genrer (se startMedGenrer).
    visSwipeKnapper(false);

    // "Log ud" vises kun, hvis man er logget ind.
    let token = await gyldigToken();
    let loggetInd = false;
    if (token != null) {
        loggetInd = true;
    }
    knapLogUd.hidden = true;
    if (loggetInd) {
        knapLogUd.hidden = false;
    }

    // Kommer vi tilbage fra login med en playlist, der venter på at blive gemt?
    let ventende = localStorage.getItem("ventende_playlist");
    if (ventende != null && loggetInd) {
        localStorage.removeItem("ventende_playlist");
        genreValgDiv.hidden = true;
        // JSON.parse laver teksten om til objektet igen, og de to arrays lægges tilbage hver for sig.
        let gemt = JSON.parse(ventende);
        superlikedeSange = gemt.superlikes;
        likedeSange = gemt.likes;
        await gemPlaylist();
    }
}

startSwipe();
