// =============================================================
// js/sider/swipe.js
// Logik til swipe-siden (swipe.html): vælg genrer, swipe sange,
// vis playlisten og anbefal andre playlister.
// Kræver: js/spotify/indstillinger.js, js/spotify/login.js, js/spotify/api.js,
//         js/data/personer.js (de andre brugere, se folkDerKanLide)
//
// Swipe virker UDEN login. Login sker først, når man vil gemme
// playlisten på sin egen Spotify-konto.
// =============================================================


// ---------- Data ----------

// Alle genrer, man kan vælge imellem (et array af objekter, kapitel 15).
//   navn:      den danske tekst på knappen
//   genre:     et kort id til knappen og listen over valgte genrer
//   kunstnere: kendte kunstnere i genren. Sangene hentes fra dem, så man får kendte sange.
//              Et albumcover fra den FØRSTE kunstner bliver knappens billede.
//   farve:     knappens farve, indtil billedet er hentet
//   billede:   fyldes ud, når billedet er hentet
let genrer = [
    { navn: "Pop",         genre: "pop",        kunstnere: ["Taylor Swift", "Dua Lipa", "Sabrina Carpenter", "The Weeknd"],   farve: "#ec4899", billede: null },
    { navn: "Rock",        genre: "rock",       kunstnere: ["Foo Fighters", "Queen", "Nirvana", "The Killers"],                farve: "#3d8bff", billede: null },
    { navn: "Hiphop",      genre: "hip-hop",    kunstnere: ["Kendrick Lamar", "Drake", "Travis Scott", "Eminem"],              farve: "#1ed760", billede: null },
    { navn: "Elektronisk", genre: "electronic", kunstnere: ["Avicii", "Calvin Harris", "David Guetta", "Daft Punk"],           farve: "#8b5cf6", billede: null },
    { navn: "Jazz",        genre: "jazz",       kunstnere: ["Nat King Cole", "Laufey", "Frank Sinatra", "Norah Jones"],        farve: "#f59e0b", billede: null },
    { navn: "Klassisk",    genre: "classical",  kunstnere: ["Ludovico Einaudi", "Hans Zimmer", "Max Richter", "Yiruma"],       farve: "#64748b", billede: null },
    { navn: "Metal",       genre: "metal",      kunstnere: ["Metallica", "Iron Maiden", "Slipknot", "System Of A Down"],       farve: "#444444", billede: null },
    { navn: "Country",     genre: "country",    kunstnere: ["Morgan Wallen", "Zach Bryan", "Luke Combs", "Dolly Parton"],      farve: "#b45309", billede: null },
    { navn: "Indie",       genre: "indie",      kunstnere: ["Arctic Monkeys", "The Marías", "Tame Impala", "Mac DeMarco"],     farve: "#14b8a6", billede: null },
    { navn: "Reggae",      genre: "reggae",     kunstnere: ["Bob Marley", "Sean Paul", "Shaggy", "UB40"],                      farve: "#16a34a", billede: null },
    { navn: "Soul",        genre: "soul",       kunstnere: ["Amy Winehouse", "Olivia Dean", "Marvin Gaye", "Aretha Franklin"], farve: "#be185d", billede: null },
    { navn: "Punk",        genre: "punk",       kunstnere: ["Green Day", "blink-182", "The Offspring", "Ramones"],             farve: "#dc2626", billede: null }
];

// Hvor mange sange vi tager fra hver kunstner. 4 kunstnere x 3 sange = 12 sange pr. genre.
let SANGE_PR_KUNSTNER = 3;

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
let faellesFolkTekst = document.querySelector("#faelles-folk");


// ---------- Hjælpefunktioner ----------

// Gør en tekst sikker at sætte ind med innerHTML. Navne på sange og playlister kommer fra
// andre, og de kan indeholde HTML-kode. Vi bytter tegnene < > & og ' ud med tegn, som
// browseren bare viser som tekst. split og join står i kapitel 16.
function goerSikker(tekst) {
    let ren = tekst.split("&").join("&amp;");
    ren = ren.split("<").join("&lt;");
    ren = ren.split(">").join("&gt;");
    ren = ren.split("'").join("&#39;");
    return ren;
}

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


// ---------- Genrevalg ----------

// Tegner alle genre-knapperne forfra. Valgte genrer får klassen "valgt",
// og farven og albumcoveret sættes som baggrund.
function visGenreKnapper() {
    let tekst = "";

    for (let i = 0; i < genrer.length; i++) {
        let g = genrer[i];

        let klasse = "genre-knap";
        if (valgteGenrer.includes(g.genre)) {
            klasse = "genre-knap valgt";
        }

        let stil = "background-color: " + g.farve + ";";
        if (g.billede != null) {
            stil = stil + " background-image: url(" + g.billede + ");";
        }

        tekst = tekst + "<button id='genre-" + g.genre + "' class='" + klasse + "' style='" + stil + "'>" + g.navn + "</button>";
    }

    genreKnapperDiv.innerHTML = tekst;

    // Knapperne er nye, så de skal have deres klik igen.
    for (let i = 0; i < genrer.length; i++) {
        lavGenreKlik(genrer[i].genre);
    }
}

// Gør knappen til én genre klar til at blive klikket på.
function lavGenreKlik(genre) {
    let knap = document.querySelector("#genre-" + genre);
    knap.addEventListener("click", function () {
        skiftGenre(genre);
    });
}

// Første klik vælger genren, næste klik fjerner den igen.
function skiftGenre(genre) {
    if (valgteGenrer.includes(genre)) {
        let nyeGenrer = [];
        for (let i = 0; i < valgteGenrer.length; i++) {
            if (valgteGenrer[i] != genre) {
                nyeGenrer.push(valgteGenrer[i]);
            }
        }
        valgteGenrer = nyeGenrer;
    } else {
        valgteGenrer.push(genre);
    }
    visGenreKnapper();
    visValgteGenrer();
}

// Viser hvilke genrer, der er valgt lige nu.
function visValgteGenrer() {
    if (valgteGenrer.length == 0) {
        valgteGenrerTekst.innerText = "Ingen genrer valgt";
    } else {
        // Vis de danske navne på de valgte genrer.
        let navne = [];
        for (let i = 0; i < genrer.length; i++) {
            if (valgteGenrer.includes(genrer[i].genre)) {
                navne.push(genrer[i].navn);
            }
        }
        valgteGenrerTekst.innerText = "Valgt: " + navne.join(", ");
    }
}

// Henter en sang af genrens første kunstner og gemmer det første albumcover i genre-objektet.
// Billedet sættes kun på den ene knap, så de andre knapper ikke tegnes forfra,
// mens brugeren trykker på dem. Går det galt, beholder knappen bare sin farve.
async function visGenreBillede(genreObjekt) {
    try {
        let fundneSange = await hentSange("artist:" + genreObjekt.kunstnere[0], 0);

        if (fundneSange.length > 0 && fundneSange[0].billede != null) {
            genreObjekt.billede = fundneSange[0].billede;

            let knap = document.querySelector("#genre-" + genreObjekt.genre);
            knap.style.backgroundImage = "url(" + genreObjekt.billede + ")";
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
    let sang = sange[nuvaerendeIndex];
    faellesFolkTekst.innerText = "";
    if (liste != null) {
        liste.push(sang);
        // Et like (eller superlike): vis hvem af de andre der også kan lide kunstneren.
        faellesFolkTekst.innerText = lavFaellesTekst(sang);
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
    faellesFolkTekst.innerText = "";
    visSang();
}


// ---------- Folk med samme smag ----------

// Den første kunstner på en sang. "kunstner" kan være flere navne, fx "Queen, David Bowie".
function foersteKunstner(sang) {
    return sang.kunstner.split(", ")[0];
}

// Navnene på de personer (fra js/data/personer.js), der har kunstneren i en af deres playlister.
// Hver person tjekkes én gang, så et navn kommer kun med én gang.
function folkDerKanLide(kunstner) {
    let navne = [];
    for (let person of personer) {
        let fundet = false;
        for (let playlist of person.playlister) {
            for (let sang of playlist.sange) {
                if (foersteKunstner(sang) === kunstner) {
                    fundet = true;
                }
            }
        }
        if (fundet === true) {
            navne.push(person.navn);
        }
    }
    return navne;
}

// Laver beskeden, fx "♥ Johan og Eline kan også lide Queen!".
// Kan ingen lide kunstneren, bliver beskeden tom.
function lavFaellesTekst(sang) {
    let kunstner = foersteKunstner(sang);
    let navne = folkDerKanLide(kunstner);
    if (navne.length === 0) {
        return "";
    }

    // Navnene sættes sammen med komma, og "og" før det sidste navn.
    let tekst = navne[0];
    for (let i = 1; i < navne.length; i++) {
        if (i === navne.length - 1) {
            tekst = tekst + " og " + navne[i];
        } else {
            tekst = tekst + ", " + navne[i];
        }
    }
    return "♥ " + tekst + " kan også lide " + kunstner + "!";
}


// ---------- Playlist ----------

// Samler playlisten i den rigtige rækkefølge: først superlikes, så almindelige likes.
function lavPlaylist() {
    let ordnetPlaylist = [];
    for (let i = 0; i < superlikedeSange.length; i++) {
        ordnetPlaylist.push(superlikedeSange[i]);
    }
    for (let i = 0; i < likedeSange.length; i++) {
        ordnetPlaylist.push(likedeSange[i]);
    }
    return ordnetPlaylist;
}

function visPlaylist() {
    kortDiv.innerHTML = "";
    taeller.innerText = "";
    visSwipeKnapper(false);

    let tekst = "<h2>Din playlist</h2>";

    // Husk playlisten i browseren, så den sociale side (social.html) kan bruge den.
    // JSON.stringify laver arrayet om til tekst, fordi localStorage kun kan gemme tekst.
    localStorage.setItem("min_playlist", JSON.stringify(lavPlaylist()));

    if (lavPlaylist().length == 0) {
        playlistDiv.innerHTML = tekst + "<p>Du likede ingen sange.</p>";
        return;
    }

    // Superlikes vises først og får en stjerne.
    for (let i = 0; i < superlikedeSange.length; i++) {
        let sang = superlikedeSange[i];
        tekst = tekst + "<p>★ " + goerSikker(sang.navn) + " – " + goerSikker(sang.kunstner) + "</p>";
    }
    for (let i = 0; i < likedeSange.length; i++) {
        let sang = likedeSange[i];
        tekst = tekst + "<p>" + goerSikker(sang.navn) + " – " + goerSikker(sang.kunstner) + "</p>";
    }

    tekst = tekst + "<button id='gem-knap'>Gem på Spotify</button>";
    tekst = tekst + "<p><a href='" + SIDE_SOCIAL + "' class='social-link'>Find folk med samme smag →</a></p>";
    playlistDiv.innerHTML = tekst;
    document.querySelector("#gem-knap").addEventListener("click", gemPlaylist);

    visAnbefalinger();
}

async function gemPlaylist() {
    let playlist = lavPlaylist();

    // Ikke logget ind? Husk playlisten i localStorage, log ind,
    // og kom tilbage hertil bagefter (se startSwipe nederst).
    let token = await gyldigToken();
    if (token == null) {
        // Gem superlikes og likes hver for sig, så stjernerne ikke forsvinder efter login.
        let ventende = { superlikes: superlikedeSange, likes: likedeSange };
        localStorage.setItem("ventende_playlist", JSON.stringify(ventende));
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

        // Findes kunstneren allerede i optællingen?
        let fundet = null;
        for (let j = 0; j < optaelling.length; j++) {
            if (optaelling[j].kunstner == kunstner) {
                fundet = optaelling[j];
            }
        }

        if (fundet != null) {
            fundet.antal = fundet.antal + 1;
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

    let overskrift = "<h2>Playlister med " + goerSikker(kunstner) + "</h2>";
    anbefalingerDiv.innerHTML = overskrift + "<p>Henter...</p>";

    try {
        let playlister = await hentPlaylister(kunstner);

        let tekst = overskrift;
        for (let i = 0; i < playlister.length; i++) {
            tekst = tekst + lavPlaylistKort(playlister[i]);
        }
        anbefalingerDiv.innerHTML = tekst;
    } catch (fejl) {
        anbefalingerDiv.innerHTML = overskrift + "<p>Kunne ikke hente playlister: " + fejl.message + "</p>";
    }
}

// Laver HTML til ét kort med billede og navn, som åbner playlisten i Spotify.
// Navnet går gennem goerSikker, fordi playlister er lavet af andre brugere,
// og navnet derfor kan indeholde hvad som helst - også HTML-kode.
function lavPlaylistKort(playlist) {
    let billede = "";
    if (playlist.billede != null) {
        billede = "<img src='" + playlist.billede + "' alt=''>";
    }

    return "<a class='playlist-kort' href='" + playlist.link + "' target='_blank'>" +
        billede +
        "<span>" + goerSikker(playlist.navn) + "</span>" +
        "</a>";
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
