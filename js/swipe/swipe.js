// Selve swipet: hent sange, swipe, fortryd og træk kortet. Skal indlæses sidst.


let SANGE_PR_KUNSTNER = 3;


// Henter sange til alle valgte genrer
async function hentAlleSange() {
    for (let i = 0; i < genrer.length; i++) {
        if (valgteGenrer.includes(genrer[i].genre)) {
            await hentSangeTilGenre(genrer[i]);
        }
    }
}

// Henter sange fra genrens kunstnere og blander dem
async function hentSangeTilGenre(genreObjekt) {
    let kunstnere = genreObjekt.kunstnere;

    let sangePrKunstner = [];
    for (let k = 0; k < kunstnere.length; k++) {
        try {
            let kunstnerSange = await hentSange("artist:" + kunstnere[k], 0);
            sangePrKunstner.push(kunstnerSange);
        } catch (fejl) {
            // Springer kunstneren over
        }
    }

    // Én sang fra hver kunstner ad gangen
    for (let nr = 0; nr < SANGE_PR_KUNSTNER; nr++) {
        for (let k = 0; k < sangePrKunstner.length; k++) {
            if (nr < sangePrKunstner[k].length) {
                sange.push(sangePrKunstner[k][nr]);
            }
        }
    }
}

// Antal tegn før titlen får mindre skrift
let STOR_TITEL = 22;
let LANG_TITEL = 30;
let MAKS_TITEL = 40;
let MAKS_KUNSTNER = 35;

// Giver lange titler en klasse med mindre skrift
function titelKlasse(titel) {
    if (titel.length <= STOR_TITEL) {
        return "";
    } else if (titel.length <= LANG_TITEL) {
        return "lang-titel";
    } else {
        return "meget-lang-titel";
    }
}

// Viser den nuværende sang, eller playlisten når der ikke er flere
function visSang() {
    if (nuvaerendeIndex >= sange.length) {
        visPlaylist();
        return;
    }

    let sang = sange[nuvaerendeIndex];

    let billede = "";
    if (sang.billede != null) {
        billede = "<img src='" + sang.billede + "'>";
    }

    let afspiller = "<iframe src='https://open.spotify.com/embed/track/" + sang.id + "' width='100%' height='80'></iframe>";

    kortDiv.style.transform = "";
    kortDiv.innerHTML = billede + "<h2 class='" + titelKlasse(sang.navn) + "'>" + goerSikker(forkort(sang.navn, MAKS_TITEL)) + "</h2>" + "<p>" + goerSikker(forkort(sang.kunstner, MAKS_KUNSTNER)) + "</p>" + afspiller;
    taeller.innerText = "Sang " + (nuvaerendeIndex + 1) + " af " + sange.length;

    if (historik.length == 0) {
        knapFortryd.disabled = true;
    } else {
        knapFortryd.disabled = false;
    }
}


// Gemmer sangen i listen (null = nej) og går videre
function naesteSang(liste, valg) {
    if (nuvaerendeIndex >= sange.length) {
        return;
    }
    if (liste != null) {
        liste.push(sange[nuvaerendeIndex]);
    }
    historik.push(valg);
    nuvaerendeIndex = nuvaerendeIndex + 1;
    visSang();
}

function swipeJa() {
    naesteSang(likedeSange, "ja");
}

function swipeNej() {
    naesteSang(null, "nej");
}

function swipeSuperJa() {
    naesteSang(superlikedeSange, "super");
}

// Fortryder det sidste swipe
function fortrydSwipe() {
    if (historik.length == 0) {
        return;
    }

    let sidsteValg = historik[historik.length - 1];
    historik = fjernSidste(historik);

    if (sidsteValg == "ja") {
        likedeSange = fjernSidste(likedeSange);
    } else if (sidsteValg == "super") {
        superlikedeSange = fjernSidste(superlikedeSange);
    }

    nuvaerendeIndex = nuvaerendeIndex - 1;
    visSang();
}


// Træk kortet med mus eller finger
let startX = 0;
let traekX = 0;
let traekker = false;

kortDiv.addEventListener("pointerdown", function (e) {
    traekker = true;
    startX = e.clientX;
});

document.addEventListener("pointermove", function (e) {
    if (traekker == false) {
        return;
    }
    traekX = e.clientX - startX;
    kortDiv.style.transform = "translateX(" + traekX + "px) rotate(" + traekX / 15 + "deg)";
});

document.addEventListener("pointerup", function () {
    if (traekker == false) {
        return;
    }
    traekker = false;

    if (traekX > 100) {
        swipeJa();
    } else if (traekX < -100) {
        swipeNej();
    } else {
        kortDiv.style.transform = "";
    }
    traekX = 0;
});


knapNej.addEventListener("click", swipeNej);
knapJa.addEventListener("click", swipeJa);
knapSuper.addEventListener("click", swipeSuperJa);
knapLogUd.addEventListener("click", logUd);
knapFortryd.addEventListener("click", fortrydSwipe);
knapVisPlaylist.addEventListener("click", visPlaylist);
startKnap.addEventListener("click", startMedGenrer);

visGenreKnapper();
for (let i = 0; i < genrer.length; i++) {
    visGenreBillede(genrer[i]);
}


// Starter siden og gemmer en ventende playlist efter login
async function startSwipe() {
    if (sendTilRigtigAdresse()) {
        return;
    }

    visSwipeKnapper(false);

    let token = await gyldigToken();
    let loggetInd = false;
    if (token != null) {
        loggetInd = true;
    }
    knapLogUd.hidden = true;
    if (loggetInd) {
        knapLogUd.hidden = false;
    }

    let ventende = localStorage.getItem("ventende_playlist");
    if (ventende != null && loggetInd) {
        localStorage.removeItem("ventende_playlist");
        genreValgDiv.hidden = true;
        let gemt = JSON.parse(ventende);
        superlikedeSange = gemt.superlikes;
        likedeSange = gemt.likes;
        await gemPlaylist();
    }
}

startSwipe();
