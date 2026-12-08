// =============================================================
// js/swipe/swipe.js
// Swipe-siden (swipe.html): hent sange, swipe, fortryd, træk kortet,
// sæt knapperne op og start siden. Alt om selve swipet ligger her.
//
// Resten af siden ligger i de andre filer i js/swipe/:
//   variabler.js     data, elementer på siden og hjælpefunktioner
//   genrer.js        genrevalget
//   playlist.js      vis og gem playlisten
//   anbefalinger.js  anbefalede playlister
// Denne fil skal indlæses sidst, fordi den bruger funktioner fra dem alle.
// Kræver: alle filer i js/faelles/ og de andre filer i js/swipe/
//
// Swipe virker UDEN login. Login sker først, når man vil gemme
// playlisten på sin egen Spotify-konto.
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

// Titlen og kunstneren skal altid stå på én linje, så ✖ ★ ♥ ikke flytter sig.
// Lange titler får derfor mindre skrift (se .lang-titel og .meget-lang-titel i css/swipe.css).
// Tallene er målt: så mange tegn kan stå på én linje ved hver skriftstørrelse.
let STOR_TITEL = 22;       // op til 22 tegn: almindelig skrift
let LANG_TITEL = 30;       // 23-30 tegn: mindre skrift
let MAKS_TITEL = 40;       // 31-40 tegn: endnu mindre skrift. Længere titler klippes af.
let MAKS_KUNSTNER = 35;

// Finder den klasse, titlen skal have, ud fra hvor lang den er.
function titelKlasse(titel) {
    if (titel.length <= STOR_TITEL) {
        return "";
    } else if (titel.length <= LANG_TITEL) {
        return "lang-titel";
    } else {
        return "meget-lang-titel";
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
    kortDiv.innerHTML = billede + "<h2 class='" + titelKlasse(sang.navn) + "'>" + goerSikker(forkort(sang.navn, MAKS_TITEL)) + "</h2>" + "<p>" + goerSikker(forkort(sang.kunstner, MAKS_KUNSTNER)) + "</p>" + afspiller;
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
