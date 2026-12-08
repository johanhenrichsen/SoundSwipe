// =============================================================
// js/swipe/variabler.js
// Det, som alle swipe-filerne deler: brugerens valg, elementerne på siden
// og små hjælpefunktioner til swipe-siden. Skal indlæses før de andre filer i js/swipe/.
// Kræver: intet
// Indlæses af html/swipe.html (se rækkefølgen dér).
// =============================================================


// ---------- Data ----------

let valgteGenrer = [];      // id'erne på de genrer, brugeren har valgt, fx ["pop", "rock"]

let sange = [];             // sangene vi swiper på (array af sang-objekter)
let nuvaerendeIndex = 0;    // hvilken sang vi er nået til
let likedeSange = [];       // sange, der er swipet til højre på
let superlikedeSange = [];  // sange, der er superliket. De kommer øverst i playlisten.
let historik = [];          // hvad brugeren har swipet indtil nu, fx ["ja", "nej", "super"]. Bruges af "Fortryd".


// ---------- Elementer på siden ----------

let kortDiv = document.querySelector("#kort");
let taeller = document.querySelector("#taeller");
let playlistDiv = document.querySelector("#playlist");
let anbefalingerDiv = document.querySelector("#anbefalinger");
let knapNej = document.querySelector("#knap-nej");
let knapJa = document.querySelector("#knap-ja");
let knapSuper = document.querySelector("#knap-super");
let knapLogUd = document.querySelector("#logud-knap");
let knapFortryd = document.querySelector("#knap-fortryd");
let knapVisPlaylist = document.querySelector("#knap-vis-playlist");
let genreValgDiv = document.querySelector("#genre-valg");
let genreKnapperDiv = document.querySelector("#genre-knapper");
let valgteGenrerTekst = document.querySelector("#valgte-genrer");
let startKnap = document.querySelector("#start-knap");


// ---------- Hjælpefunktioner ----------

// Giver en kopi af et array uden det sidste element.
function fjernSidste(liste) {
    let ny = [];
    for (let i = 0; i < liste.length - 1; i++) {
        ny.push(liste[i]);
    }
    return ny;
}


// ---------- Vis eller skjul swipe-knapperne ----------

function visSwipeKnapper(synlige) {
    let skjult = true;
    if (synlige) {
        skjult = false;
    }
    knapNej.hidden = skjult;
    knapSuper.hidden = skjult;
    knapJa.hidden = skjult;
    knapFortryd.hidden = skjult;
    knapVisPlaylist.hidden = skjult;
}
