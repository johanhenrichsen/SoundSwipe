// =============================================================
// js/sider/social.js
// Logik til den sociale side (social.html): swipe på andres playlister,
// se dine matches og se alle folk.
// Kræver: js/spotify/indstillinger.js, js/spotify/fast-data.js, js/data/personer.js
//
// Man swiper ALDRIG på en person, kun på en playliste.
//
// Sådan opstår et match (gensidigt like):
//   1. Du liker mindst én af personens playlister.
//   2. Personen "kan lide" dig: din playliste har mindst MATCH_GRAENSE
//      af de kunstnere, personen selv har i sine playlister.
//
// Din egen playliste laves på swipe-siden og gemmes i localStorage under
// "min_playlist" (se visPlaylist i js/sider/swipe.js).
// =============================================================


// ---------- Data ----------

// Hvor mange kunstnere I mindst skal have til fælles, før personen kan lide dig.
let MATCH_GRAENSE = 2;

let minPlaylist = laesListe("min_playlist");   // dine sange (array af sang-objekter)
let swipes = laesListe("social_swipes");       // nøgler på de playlister, du har swipet på
let likes = laesListe("social_likes");         // nøgler på de playlister, du har liket

// Alle personers playlister i ét array, så vi kan swipe på dem én ad gangen.
// Hvert element er { person, playlist, noegle }.
let allePlaylister = [];
for (let i = 0; i < personer.length; i++) {
    for (let j = 0; j < personer[i].playlister.length; j++) {
        let playlist = personer[i].playlister[j];
        allePlaylister.push({
            person: personer[i],
            playlist: playlist,
            noegle: lavNoegle(personer[i], playlist)
        });
    }
}


// ---------- Hjælpefunktioner ----------

// Samme funktion som i js/sider/swipe.js: gør tekst sikker at sætte ind med innerHTML.
function goerSikker(tekst) {
    let ren = tekst.split("&").join("&amp;");
    ren = ren.split("<").join("&lt;");
    ren = ren.split(">").join("&gt;");
    ren = ren.split("'").join("&#39;");
    return ren;
}

// Læser et array fra localStorage. Findes det ikke, eller er teksten ødelagt, får man et tomt array.
function laesListe(noegle) {
    let tekst = localStorage.getItem(noegle);
    if (tekst == null) {
        return [];
    }
    try {
        let liste = JSON.parse(tekst);
        if (Array.isArray(liste)) {
            return liste;
        }
    } catch (fejl) {
        // Ødelagt tekst - vi starter bare forfra.
    }
    return [];
}

function gemListe(noegle, liste) {
    localStorage.setItem(noegle, JSON.stringify(liste));
}

// En playlists nøgle, fx "Eline|Popfest". Den bruges til at huske swipes og likes.
function lavNoegle(person, playlist) {
    return person.navn + "|" + playlist.navn;
}


// ---------- Match-logik ----------

// Den første kunstner på en sang. "kunstner" kan være flere navne ("A, B").
function foersteKunstner(sang) {
    return sang.kunstner.split(", ")[0];
}

// Alle kunstnere i en liste af sange, uden dubletter.
function kunstnereI(sange) {
    let navne = [];
    for (let i = 0; i < sange.length; i++) {
        let navn = foersteKunstner(sange[i]);
        if (navne.includes(navn) == false) {
            navne.push(navn);
        }
    }
    return navne;
}

// Alle sange fra alle personens playlister i ét array.
function personensSange(person) {
    let sange = [];
    for (let i = 0; i < person.playlister.length; i++) {
        let playlist = person.playlister[i];
        for (let j = 0; j < playlist.sange.length; j++) {
            sange.push(playlist.sange[j]);
        }
    }
    return sange;
}

// Hvor mange kunstnere har din playliste til fælles med personens playlister?
function faellesKunstnere(minPlaylist, person) {
    let mine = kunstnereI(minPlaylist);
    let deres = kunstnereI(personensSange(person));

    let antal = 0;
    for (let i = 0; i < mine.length; i++) {
        if (deres.includes(mine[i])) {
            antal = antal + 1;
        }
    }
    return antal;
}

// Kan personen lide dig? Ja, hvis I har nok kunstnere til fælles.
function kanLideMig(person, minPlaylist) {
    return faellesKunstnere(minPlaylist, person) >= MATCH_GRAENSE;
}

// Har du liket mindst én af personens playlister?
function harLiketPerson(person, likes) {
    for (let i = 0; i < person.playlister.length; i++) {
        if (likes.includes(lavNoegle(person, person.playlister[i]))) {
            return true;
        }
    }
    return false;
}

// Et match kræver begge dele: du liker personen, og personen kan lide dig.
function erMatch(person, minPlaylist, likes) {
    return harLiketPerson(person, likes) && kanLideMig(person, minPlaylist);
}


// ---------- Elementer på siden ----------
// (Står herunder, så match-logikken ovenfor kan testes uden en side.)

let ingenPlaylistDiv = document.querySelector("#ingen-playlist");
let swipeSektion = document.querySelector("#swipe-sektion");
let kortDiv = document.querySelector("#kort");
let knapNej = document.querySelector("#knap-nej");
let knapJa = document.querySelector("#knap-ja");
let taeller = document.querySelector("#taeller");
let matchBesked = document.querySelector("#match-besked");
let matchesDiv = document.querySelector("#matches");
let folkDiv = document.querySelector("#folk");


// ---------- Vis ting ----------

// Det runde ikon med personens forbogstav.
function lavIkon(person) {
    return "<span class='ikon' style='background-color: " + person.farve + ";'>" + goerSikker(person.navn[0]) + "</span>";
}

// Den næste playliste, du ikke har swipet på endnu, eller null hvis du har set dem alle.
function naestePlaylist() {
    for (let i = 0; i < allePlaylister.length; i++) {
        if (swipes.includes(allePlaylister[i].noegle) == false) {
            return allePlaylister[i];
        }
    }
    return null;
}

// Viser kortet med den næste playliste: cover, navn, ejer og de første 4 sange.
function visKort() {
    let naeste = naestePlaylist();

    if (naeste == null) {
        kortDiv.innerHTML = "";
        knapNej.hidden = true;
        knapJa.hidden = true;
        taeller.innerHTML = "Du har set alle playlister. <button id='forfra-knap' class='ekstra-knap'>Start forfra</button>";
        document.querySelector("#forfra-knap").addEventListener("click", startForfra);
        return;
    }

    knapNej.hidden = false;
    knapJa.hidden = false;

    let sange = naeste.playlist.sange;
    let billede = "";
    if (sange.length > 0 && sange[0].billede != null) {
        billede = "<img src='" + sange[0].billede + "' alt=''>";
    }

    let sangTekst = "";
    for (let i = 0; i < sange.length && i < 4; i++) {
        sangTekst = sangTekst + "<p>" + goerSikker(sange[i].navn) + " – " + goerSikker(sange[i].kunstner) + "</p>";
    }
    if (sange.length > 4) {
        sangTekst = sangTekst + "<p>+ " + (sange.length - 4) + " mere</p>";
    }

    kortDiv.innerHTML =
        billede +
        "<h2>" + goerSikker(naeste.playlist.navn) + "</h2>" +
        "<p class='ejer'>af " + goerSikker(naeste.person.navn) + "</p>" +
        sangTekst;

    taeller.innerText = "Playliste " + (swipes.length + 1) + " af " + allePlaylister.length;
}

// Viser dine matches. Klik på et match for at se personens playlister.
// <details> er et HTML-element, der kan foldes ud og ind uden JavaScript.
function visMatches() {
    let tekst = "";

    for (let i = 0; i < personer.length; i++) {
        let person = personer[i];
        if (erMatch(person, minPlaylist, likes)) {
            tekst = tekst +
                "<details class='match'>" +
                "<summary>" + lavIkon(person) + goerSikker(person.navn) +
                " – " + faellesKunstnere(minPlaylist, person) + " fælles kunstnere</summary>" +
                lavPlaylistListe(person) +
                "</details>";
        }
    }

    if (tekst == "") {
        tekst = "<p class='graa'>Ingen matches endnu. Like nogle playlister!</p>";
    }
    matchesDiv.innerHTML = tekst;
}

// Personens playlister med alle sange, til listen over matches.
function lavPlaylistListe(person) {
    let tekst = "";
    for (let i = 0; i < person.playlister.length; i++) {
        let playlist = person.playlister[i];
        tekst = tekst + "<h3>" + goerSikker(playlist.navn) + "</h3>";
        for (let j = 0; j < playlist.sange.length; j++) {
            let sang = playlist.sange[j];
            tekst = tekst + "<p>" + goerSikker(sang.navn) + " – " + goerSikker(sang.kunstner) + "</p>";
        }
    }
    return tekst;
}

// Viser alle folk. Man kan se dem, men ikke swipe på dem.
function visFolk() {
    let tekst = "";
    for (let i = 0; i < personer.length; i++) {
        let person = personer[i];
        tekst = tekst +
            "<div class='person'>" + lavIkon(person) +
            "<span class='navn'>" + goerSikker(person.navn) + "</span>" +
            "<span class='graa'>" + person.playlister.length + " playlister</span></div>";
    }
    folkDiv.innerHTML = tekst;
}


// ---------- Swipe ----------

function swipe(kanLide) {
    let naeste = naestePlaylist();
    if (naeste == null) {
        return;
    }

    // Var I allerede et match før dette swipe? Så skal der ikke stå "Nyt match" igen.
    let varMatch = erMatch(naeste.person, minPlaylist, likes);

    swipes.push(naeste.noegle);
    gemListe("social_swipes", swipes);
    if (kanLide) {
        likes.push(naeste.noegle);
        gemListe("social_likes", likes);
    }

    matchBesked.innerText = "";
    if (varMatch == false && erMatch(naeste.person, minPlaylist, likes)) {
        matchBesked.innerText = "Det er et match med " + naeste.person.navn + "!";
    }

    visKort();
    visMatches();
}

// Glemmer dine swipes og likes, så du kan swipe forfra. Din playliste bevares.
function startForfra() {
    swipes = [];
    likes = [];
    gemListe("social_swipes", swipes);
    gemListe("social_likes", likes);
    matchBesked.innerText = "";
    visKort();
    visMatches();
}


// ---------- Opstart ----------

function startSocial() {
    visFolk();

    // Uden din egen playliste kan ingen matche med dig.
    if (minPlaylist.length == 0) {
        ingenPlaylistDiv.hidden = false;
        swipeSektion.hidden = true;
        return;
    }

    knapNej.addEventListener("click", function () {
        swipe(false);
    });
    knapJa.addEventListener("click", function () {
        swipe(true);
    });

    visKort();
    visMatches();
}

startSocial();
