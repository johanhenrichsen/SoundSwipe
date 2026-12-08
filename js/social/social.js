// =============================================================
// js/social/social.js
// Logik til den sociale side (social.html): se dine matches og se alle folk.
// Kræver: js/faelles/indstillinger.js, js/faelles/hjaelp.js, js/data/fast-data.js, js/data/personer.js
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
                "<p>I har " + faelles.length + " kunstnere til fælles: " + goerSikker(faelles.join(", ")) + "</p>" +
                lavPlaylistListe(person) +
                "</div>";
        }
    }

    if (tekst === "") {
        tekst = "<p class='graa'>Ingen matches endnu. Du matcher med en person, når I har mindst " + MATCH_GRAENSE + " kunstnere til fælles. Swipe flere sange, eller se under Folk på SoundSwipe, hvem du er tættest på.</p>";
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

// Viser alle folk på SoundSwipe, og hvor meget din smag ligner deres.
// Ude til højre står, hvor mange af personens kunstnere du også kan lide, fx "3 af 8".
function visFolk() {
    let tekst = "";
    for (let person of personer) {
        let faelles = faellesKunstnere(person);
        let deres = kunstnereI(personensSange(person));

        let faellesTekst = "Ingen fælles kunstnere endnu";
        if (faelles.length > 0) {
            faellesTekst = "Fælles: " + faelles.join(", ");
        }

        tekst = tekst +
            "<div class='person'>" + lavIkon(person) +
                "<div class='person-info'>" +
                    "<span class='navn'>" + goerSikker(person.navn) + "</span>" +
                    "<span class='graa'>" + goerSikker(faellesTekst) + "</span>" +
                "</div>" +
                "<span class='antal'>" + faelles.length + " af " + deres.length + "</span>" +
            "</div>";
    }
    folkDiv.innerHTML = tekst;
}


// ---------- Opstart ----------

visMatches();
visFolk();
