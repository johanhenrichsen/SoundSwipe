// =============================================================
// js/sider/swipe.js
// Logik til swipe-siden (swipe.html): vælg genrer, swipe sange,
// vis playlisten og anbefal andre playlister.
// Kræver: js/indstillinger.js, js/spotify/login.js, js/spotify/api.js
//
// Swipe virker UDEN login. Login sker først, når man vil gemme
// playlisten på sin egen Spotify-konto.
// =============================================================


// ---------- Data ----------

// Alle genrer på siden (et array af objekter, kapitel 15).
//   navn:      teksten på knappen
//   kunstnere: kendte kunstnere i genren. Sangene hentes fra dem, så man får kendte sange.
//              Et albumcover fra den FØRSTE kunstner bliver knappens billede.
//   farve:     knappens farve, indtil billedet er hentet
// Vil I have en ny genre eller en anden kunstner, skal I bare rette her.
const GENRER = [
    { navn: "Pop",         kunstnere: ["Taylor Swift", "Dua Lipa", "Sabrina Carpenter", "The Weeknd"],        farve: "#ff4f7b" },
    { navn: "Rock",        kunstnere: ["Foo Fighters", "Queen", "Nirvana", "The Killers"],                     farve: "#3d8bff" },
    { navn: "Hiphop",      kunstnere: ["Kendrick Lamar", "Drake", "Travis Scott", "Eminem"],                   farve: "#1ed760" },
    { navn: "Elektronisk", kunstnere: ["Avicii", "Calvin Harris", "David Guetta", "Daft Punk"],                farve: "#8b5cf6" },
    { navn: "Jazz",        kunstnere: ["Nat King Cole", "Laufey", "Frank Sinatra", "Norah Jones"],             farve: "#f59e0b" },
    { navn: "Klassisk",    kunstnere: ["Ludovico Einaudi", "Hans Zimmer", "Max Richter", "Yiruma"],            farve: "#64748b" },
    { navn: "Metal",       kunstnere: ["Metallica", "Iron Maiden", "Slipknot", "System Of A Down"],            farve: "#444444" },
    { navn: "Country",     kunstnere: ["Morgan Wallen", "Zach Bryan", "Luke Combs", "Dolly Parton"],           farve: "#b45309" },
    { navn: "Indie",       kunstnere: ["Arctic Monkeys", "The Marías", "Tame Impala", "Mac DeMarco"],          farve: "#14b8a6" },
    { navn: "Reggae",      kunstnere: ["Bob Marley", "Sean Paul", "Shaggy", "UB40"],                           farve: "#16a34a" },
    { navn: "Soul",        kunstnere: ["Amy Winehouse", "Olivia Dean", "Marvin Gaye", "Aretha Franklin"],      farve: "#be185d" },
    { navn: "Punk",        kunstnere: ["Green Day", "blink-182", "The Offspring", "Ramones"],                  farve: "#dc2626" }
];

// Hvor mange sange vi tager fra hver kunstner. 4 kunstnere x 3 sange = 12 sange pr. genre.
const SANGE_PR_KUNSTNER = 3;

let valgteGenrer = [];      // de genre-objekter fra GENRER, som brugeren har valgt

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


// ---------- Genrevalg ----------

// Laver en knap til én genre og sætter den ind på siden.
// Første klik vælger genren, næste klik fjerner den igen.
function lavGenreKnap(genreObjekt) {
    let knap = document.createElement("button");
    knap.innerText = genreObjekt.navn;
    knap.classList.add("genre-knap");
    knap.style.backgroundColor = genreObjekt.farve;

    knap.addEventListener("click", function () {
        if (valgteGenrer.includes(genreObjekt)) {
            valgteGenrer = valgteGenrer.filter(g => g != genreObjekt);
            knap.classList.remove("valgt");
        } else {
            valgteGenrer.push(genreObjekt);
            knap.classList.add("valgt");
        }
        visValgteGenrer();
    });

    genreKnapperDiv.appendChild(knap);
    visGenreBillede(knap, "artist:" + genreObjekt.kunstnere[0]);
}

// Viser hvilke genrer, der er valgt lige nu.
function visValgteGenrer() {
    if (valgteGenrer.length == 0) {
        valgteGenrerTekst.innerText = "Ingen genrer valgt";
    } else {
        let navne = valgteGenrer.map(g => g.navn);
        valgteGenrerTekst.innerText = "Valgt: " + navne.join(", ");
    }
}

// Henter sange fra en søgning (fx en kunstner) og bruger det første albumcover
// som baggrund på knappen. Går det galt, beholder knappen bare sin farve.
async function visGenreBillede(knap, soegning) {
    try {
        let fundneSange = await hentSange(soegning, 0);

        if (fundneSange.length > 0 && fundneSange[0].billede != null) {
            knap.style.backgroundImage = "url('" + fundneSange[0].billede + "')";
        }
    } catch (fejl) {
        // Intet billede - knappen beholder sin farve.
    }
}

// Køres, når brugeren trykker "Start": skjul genrevalget, hent sange og vis den første.
async function startMedGenrer() {
    if (valgteGenrer.length == 0) {
        valgteGenrerTekst.innerText = "Vælg mindst én genre";
        return;
    }

    genreValgDiv.hidden = true;
    visSwipeKnapper(true);
    await hentAlleSange();

    // Fik vi ingen sange (fx ingen internet), går vi tilbage til genrevalget.
    if (sange.length == 0) {
        visSwipeKnapper(false);
        genreValgDiv.hidden = false;
        valgteGenrerTekst.innerText = "Kunne ikke hente sange. Prøv igen.";
        return;
    }
    visSang();
}


// ---------- Hent og vis sange ----------

// Henter 10 sange for hver valgt genre og samler dem i arrayet sange.
// Vi søger efter kendte kunstnere i stedet for "genre:", fordi Spotifys
// genre-søgning ofte giver ukendte sange.
async function hentAlleSange() {
    for (let i = 0; i < valgteGenrer.length; i++) {
        let kunstnere = valgteGenrer[i].kunstnere;

        // Først henter vi sangene fra hver kunstner i genren.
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
    kortDiv.innerHTML = billede + "<h2>" + sang.navn + "</h2>" + "<p>" + sang.kunstner + "</p>" + afspiller;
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

    // pop() fjerner det sidste element i et array og giver det tilbage.
    let sidsteValg = historik.pop();

    // Den fortrudte sang ligger altid sidst i den liste, den blev lagt i.
    if (sidsteValg == "ja") {
        likedeSange.pop();
    } else if (sidsteValg == "super") {
        superlikedeSange.pop();
    }

    nuvaerendeIndex = nuvaerendeIndex - 1;
    visSang();
}


// ---------- Playlist ----------

// Samler playlisten i den rigtige rækkefølge: først superlikes, så almindelige likes.
function lavPlaylist() {
    return superlikedeSange.concat(likedeSange);
}

function visPlaylist() {
    kortDiv.innerHTML = "";
    taeller.innerText = "";
    visSwipeKnapper(false);

    playlistDiv.innerHTML = "<h2>Din playlist</h2>";

    if (lavPlaylist().length == 0) {
        playlistDiv.innerHTML = playlistDiv.innerHTML + "<p>Du likede ingen sange.</p>";
        return;
    }

    // Superlikes vises først og får en stjerne.
    for (let i = 0; i < superlikedeSange.length; i++) {
        let sang = superlikedeSange[i];
        playlistDiv.innerHTML = playlistDiv.innerHTML + "<p>★ " + sang.navn + " – " + sang.kunstner + "</p>";
    }
    for (let i = 0; i < likedeSange.length; i++) {
        let sang = likedeSange[i];
        playlistDiv.innerHTML = playlistDiv.innerHTML + "<p>" + sang.navn + " – " + sang.kunstner + "</p>";
    }

    let gemKnap = document.createElement("button");
    gemKnap.innerText = "Gem på Spotify";
    gemKnap.addEventListener("click", gemPlaylist);
    playlistDiv.appendChild(gemKnap);

    visAnbefalinger();
}

async function gemPlaylist() {
    let playlist = lavPlaylist();

    // Ikke logget ind? Husk playlisten i localStorage, log ind,
    // og kom tilbage hertil bagefter (se startSwipe nederst).
    let token = await gyldigToken();
    if (token == null) {
        localStorage.setItem("ventende_playlist", JSON.stringify(playlist));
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


// ---------- Anbefalede playlister ----------

// Finder den kunstner, brugeren bedst kan lide.
// Superlikes vægter højest: har brugeren superliket noget, vælges kunstneren
// blandt superlikes. Ellers vælges den blandt de almindelige likes.
// Returnerer kunstnerens navn, eller null hvis brugeren ikke har liket noget.
function yndlingsKunstner() {
    let liste = likedeSange;
    if (superlikedeSange.length > 0) {
        liste = superlikedeSange;
    }

    // Tæl sange pr. kunstner i et array af objekter, fx [{ kunstner: "Drake", antal: 2 }]
    let optaelling = [];

    for (let i = 0; i < liste.length; i++) {
        // "kunstner" kan være flere navne ("A, B"). Vi tæller kun den første.
        let kunstner = liste[i].kunstner.split(", ")[0];
        let fundet = optaelling.filter(o => o.kunstner == kunstner);

        if (fundet.length > 0) {
            fundet[0].antal = fundet[0].antal + 1;
        } else {
            optaelling.push({ kunstner: kunstner, antal: 1 });
        }
    }

    if (optaelling.length == 0) {
        return null;
    }

    // Find den kunstner med flest sange (samme idé som "find største værdi" i kapitel 13).
    let bedste = optaelling[0];
    for (let i = 1; i < optaelling.length; i++) {
        if (optaelling[i].antal > bedste.antal) {
            bedste = optaelling[i];
        }
    }
    return bedste.kunstner;
}

// Henter playlister med yndlingskunstneren og viser dem under brugerens playlist.
async function visAnbefalinger() {
    let kunstner = yndlingsKunstner();
    if (kunstner == null) {
        return;
    }

    let overskrift = document.createElement("h2");
    overskrift.innerText = "Playlister med " + kunstner;
    let status = document.createElement("p");
    status.innerText = "Henter...";

    anbefalingerDiv.innerHTML = "";
    anbefalingerDiv.appendChild(overskrift);
    anbefalingerDiv.appendChild(status);

    try {
        let playlister = await hentPlaylister(kunstner);
        status.remove();

        for (let i = 0; i < playlister.length; i++) {
            anbefalingerDiv.appendChild(lavPlaylistKort(playlister[i]));
        }
    } catch (fejl) {
        status.innerText = "Kunne ikke hente playlister: " + fejl.message;
    }
}

// Laver ét kort med billede og navn, som åbner playlisten i Spotify.
// Navnet sættes med innerText, fordi playlister er lavet af andre brugere,
// og navnet derfor kan indeholde hvad som helst - også HTML-kode.
function lavPlaylistKort(playlist) {
    let kort = document.createElement("a");
    kort.className = "playlist-kort";
    kort.href = playlist.link;
    kort.target = "_blank";

    if (playlist.billede != null) {
        let billede = document.createElement("img");
        billede.src = playlist.billede;
        billede.alt = "";
        kort.appendChild(billede);
    }

    let navn = document.createElement("span");
    navn.innerText = playlist.navn;
    kort.appendChild(navn);

    return kort;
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

// Lav en knap for hver genre i GENRER. Hver knap henter selv sit billede fra Spotify.
for (let i = 0; i < GENRER.length; i++) {
    lavGenreKnap(GENRER[i]);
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
        // Den gemte playlist har allerede superlikes først, så den kan bruges direkte.
        likedeSange = JSON.parse(ventende);
        await gemPlaylist();
    }
}

startSwipe();
