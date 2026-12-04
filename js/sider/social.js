// =============================================================
// js/sider/social.js
// Logik til den sociale side (social.html): se dine matches og se alle folk.
// Kræver: js/spotify/indstillinger.js, js/spotify/fast-data.js, js/data/personer.js
//
// Man swiper kun på sange (på swipe-siden). Her swiper man ikke.
//
// Sådan opstår et match:
//   Din playliste fra swipe-siden har mindst MATCH_GRAENSE kunstnere
//   til fælles med en persons playlister.
//
// Din playliste gemmes i localStorage under "min_playlist",
// når du er færdig med at swipe (se visPlaylist i js/swipe/playlist.js).
// =============================================================


// ---------- Data ----------

// Hvor mange kunstnere I mindst skal have til fælles for at være et match.
let MATCH_GRAENSE = 2;

let minPlaylist = laesMinPlaylist();   // dine sange (array af sang-objekter)


// ---------- Elementer på siden ----------

let matchesDiv = document.querySelector("#matches");
let folkDiv = document.querySelector("#folk");


// ---------- Hjælpefunktioner ----------

// Samme funktion som i js/swipe/faelles.js: gør tekst sikker at sætte ind med innerHTML.
function goerSikker(tekst) {
    let ren = tekst.split("&").join("&amp;");
    ren = ren.split("<").join("&lt;");
    ren = ren.split(">").join("&gt;");
    ren = ren.split("'").join("&#39;");
    return ren;
}

// Henter din playliste fra browseren. Har du ikke lavet en endnu, får du et tomt array.
// JSON.parse laver teksten om til et array igen.
function laesMinPlaylist() {
    let tekst = localStorage.getItem("min_playlist");
    if (tekst === null) {
        return [];
    }
    return JSON.parse(tekst);
}

// Er vaerdi med i listen? Svarer true eller false.
function findesI(liste, vaerdi) {
    for (let element of liste) {
        if (element === vaerdi) {
            return true;
        }
    }
    return false;
}


// ---------- Match-logik ----------

// Den første kunstner på en sang. "kunstner" kan være flere navne ("A, B").
function foersteKunstner(sang) {
    return sang.kunstner.split(", ")[0];
}

// Alle kunstnere i en liste af sange, uden dubletter.
function kunstnereI(sange) {
    let navne = [];
    for (let sang of sange) {
        let navn = foersteKunstner(sang);
        if (findesI(navne, navn) === false) {
            navne.push(navn);
        }
    }
    return navne;
}

// Alle sange fra alle personens playlister i ét array.
function personensSange(person) {
    let sange = [];
    for (let playlist of person.playlister) {
        for (let sang of playlist.sange) {
            sange.push(sang);
        }
    }
    return sange;
}

// De kunstnere, din playliste har til fælles med personens playlister.
function faellesKunstnere(person) {
    let mine = kunstnereI(minPlaylist);
    let deres = kunstnereI(personensSange(person));

    let faelles = [];
    for (let kunstner of mine) {
        if (findesI(deres, kunstner)) {
            faelles.push(kunstner);
        }
    }
    return faelles;
}

// Er du et match med personen? Ja, hvis I har nok kunstnere til fælles.
function erMatch(person) {
    return faellesKunstnere(person).length >= MATCH_GRAENSE;
}


// ---------- Vis ting ----------

// Det runde ikon med personens forbogstav.
function lavIkon(person) {
    return "<span class='ikon' style='background-color: " + person.farve + ";'>" + goerSikker(person.navn[0]) + "</span>";
}

// Viser dine matches: navn, jeres fælles kunstnere og personens playlister.
function visMatches() {
    // Uden en playliste kan vi ikke finde nogen med samme smag.
    if (minPlaylist.length === 0) {
        matchesDiv.innerHTML =
            "<div class='boks'>" +
            "<h2>Lav først en playliste</h2>" +
            "<p class='graa'>Vi kan kun finde folk med samme smag, når vi ved, hvad du kan lide.</p>" +
            "<a href='" + SIDE_SWIPE + "'>Gå til swipe-siden</a>" +
            "</div>";
        return;
    }

    let tekst = "";
    for (let person of personer) {
        if (erMatch(person)) {
            let faelles = faellesKunstnere(person);
            tekst = tekst +
                "<div class='match'>" +
                "<h3>" + lavIkon(person) + goerSikker(person.navn) + "</h3>" +
                "<p>I kan begge lide: " + goerSikker(faelles.join(", ")) + "</p>" +
                lavPlaylistListe(person) +
                "</div>";
        }
    }

    if (tekst === "") {
        tekst = "<p class='graa'>Ingen matches endnu. Swipe flere sange, og prøv igen!</p>";
    }
    matchesDiv.innerHTML = tekst;
}

// Personens playlister med alle sange, til listen over matches.
function lavPlaylistListe(person) {
    let tekst = "";
    for (let playlist of person.playlister) {
        tekst = tekst + "<h4>" + goerSikker(playlist.navn) + "</h4>";
        for (let sang of playlist.sange) {
            tekst = tekst + "<p>" + goerSikker(sang.navn) + " – " + goerSikker(sang.kunstner) + "</p>";
        }
    }
    return tekst;
}

// Viser alle folk på SoundSwipe.
function visFolk() {
    let tekst = "";
    for (let person of personer) {
        tekst = tekst +
            "<div class='person'>" + lavIkon(person) +
            "<span class='navn'>" + goerSikker(person.navn) + "</span>" +
            "<span class='graa'>" + person.playlister.length + " playlister</span></div>";
    }
    folkDiv.innerHTML = tekst;
}


// ---------- Opstart ----------

visMatches();
visFolk();
