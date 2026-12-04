// =============================================================
// js/swipe/sangeSwipe.js
// Sangene: hent dem, vis én ad gangen, swipe, fortryd og træk kortet.
// Kræver: js/swipe/faelles.js, js/swipe/genrer.js, js/spotify/api.js (hentSange)
// Indlæses af html/swipe.html (se rækkefølgen dér).
// =============================================================


// ---------- Indstilling ----------

// Hvor mange sange vi tager fra hver kunstner. 4 kunstnere x 3 sange = 12 sange pr. genre.
let SANGE_PR_KUNSTNER = 3;


// ---------- Hent og vis sange ----------

// Henter sange til alle valgte genrer og samler dem i arrayet sange.
// Vi søger efter kendte kunstnere i stedet for "genre:", fordi Spotifys
// genre-søgning ofte giver ukendte sange.
async function hentAlleSange() {
    for (let i = 0; i < genrer.length; i++) {
        if (valgteGenrer.includes(genrer[i].genre)) {
            await hentSangeTilGenre(genrer[i]);
        }
    }
}

// Henter sange fra hver kunstner i én genre og lægger dem i arrayet sange.
async function hentSangeTilGenre(genreObjekt) {
    let kunstnere = genreObjekt.kunstnere;

    // Først henter vi sangene fra hver kunstner.
    // Det bliver et array af arrays: én liste med sange pr. kunstner.
    let sangePrKunstner = [];
    for (let k = 0; k < kunstnere.length; k++) {
        try {
            let kunstnerSange = await hentSange("artist:" + kunstnere[k], 0);
            sangePrKunstner.push(kunstnerSange);
        } catch (fejl) {
            // Går én kunstner galt, springer vi bare den over.
        }
    }

    // Så blander vi dem: 1. sang fra hver kunstner, så 2. sang fra hver kunstner osv.
    // Ellers ville man swipe 3 sange i træk fra den samme kunstner.
    for (let nr = 0; nr < SANGE_PR_KUNSTNER; nr++) {
        for (let k = 0; k < sangePrKunstner.length; k++) {
            if (nr < sangePrKunstner[k].length) {
                sange.push(sangePrKunstner[k][nr]);
            }
        }
    }
}

// Viser sangen på plads nuvaerendeIndex. Er vi igennem alle sange, vises playlisten.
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

    // Spotifys afspiller til sangen. sang.id sættes ind i adressen, ligesom billedet ovenfor.
    let afspiller = "<iframe src='https://open.spotify.com/embed/track/" + sang.id + "' width='100%' height='80'></iframe>";

    kortDiv.style.transform = "";
    kortDiv.innerHTML = billede + "<h2>" + goerSikker(sang.navn) + "</h2>" + "<p>" + goerSikker(sang.kunstner) + "</p>" + afspiller;
    taeller.innerText = "Sang " + (nuvaerendeIndex + 1) + " af " + sange.length;

    // "Fortryd" kan kun bruges, når der er swipet mindst én sang.
    if (historik.length == 0) {
        knapFortryd.disabled = true;
    } else {
        knapFortryd.disabled = false;
    }
}


// ---------- Swipe ----------

// Gemmer den nuværende sang i listen og går videre til næste sang.
// Er listen null, gemmes sangen ikke (det er et "nej").
// valg er "ja", "nej" eller "super" og gemmes i historik, så swipet kan fortrydes.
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

// Fortryder det sidste swipe: gå én sang tilbage og fjern den fra playlisten igen.
function fortrydSwipe() {
    if (historik.length == 0) {
        return;
    }

    let sidsteValg = historik[historik.length - 1];
    historik = fjernSidste(historik);

    // Den fortrudte sang ligger altid sidst i den liste, den blev lagt i.
    if (sidsteValg == "ja") {
        likedeSange = fjernSidste(likedeSange);
    } else if (sidsteValg == "super") {
        superlikedeSange = fjernSidste(superlikedeSange);
    }

    nuvaerendeIndex = nuvaerendeIndex - 1;
    visSang();
}


// ---------- Træk kortet med mus eller finger ----------

let startX = 0;         // hvor trækket startede
let traekX = 0;         // hvor langt kortet er trukket
let traekker = false;   // er vi i gang med at trække?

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
        swipeJa();                       // trukket langt nok til højre
    } else if (traekX < -100) {
        swipeNej();                      // trukket langt nok til venstre
    } else {
        kortDiv.style.transform = "";    // ikke langt nok - tilbage på plads
    }
    traekX = 0;
});
