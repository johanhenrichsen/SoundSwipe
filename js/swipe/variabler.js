// Variabler og elementer, som swipe-filerne deler


let valgteGenrer = [];      // fx ["pop", "rock"]

let sange = [];             // sangene man swiper på
let nuvaerendeIndex = 0;    // hvilken sang vi er nået til
let likedeSange = [];
let superlikedeSange = [];
let historik = [];          // fx ["ja", "nej", "super"], bruges af Fortryd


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


// Giver en kopi af listen uden det sidste element
function fjernSidste(liste) {
    let ny = [];
    for (let i = 0; i < liste.length - 1; i++) {
        ny.push(liste[i]);
    }
    return ny;
}

// Viser eller skjuler swipe-knapperne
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
