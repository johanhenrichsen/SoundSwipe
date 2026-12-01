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

let valgteGenrer = [];      // de genrer brugeren har valgt, fx ["pop", "rock"]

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

// Gør en genre-knap klar: første klik vælger genren, næste klik fjerner den igen.
// Teksten på knappen er dansk, men genren til Spotify er engelsk, fx "electronic".
function lavGenreKnap(id, genre) {
    let knap = document.querySelector(id);

    knap.addEventListener("click", function () {
        if (valgteGenrer.includes(genre)) {
            valgteGenrer = valgteGenrer.filter(g => g != genre);
        } else {
            valgteGenrer.push(genre);
        }
        visValgteGenrer();
    });
}

// Viser hvilke genrer, der er valgt lige nu.
function visValgteGenrer() {
    if (valgteGenrer.length == 0) {
        valgteGenrerTekst.innerText = "Ingen genrer valgt";
    } else {
        valgteGenrerTekst.innerText = "Valgt: " + valgteGenrer.join(", ");
    }
}

// Henter sange fra en søgning (fx en kunstner) og bruger det første albumcover
// som baggrund på knappen. Går det galt, beholder knappen bare sin farve.
async function visGenreBillede(id, soegning) {
    try {
        let fundneSange = await hentSange(soegning, 0);

        if (fundneSange.length > 0 && fundneSange[0].billede != null) {
            let knap = document.querySelector(id);
            knap.style.backgroundImage = "url('" + fundneSange[0].billede + "')";
        }
    } catch (fejl) {
        // Intet billede - knappen beholder sin grønne farve.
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
    visSang();
}


// ---------- Hent og vis sange ----------

// Henter 10 sange for hver valgt genre og samler dem i arrayet sange.
async function hentAlleSange() {
    try {
        for (let i = 0; i < valgteGenrer.length; i++) {
            let nyeSange = await hentSange("genre:" + valgteGenrer[i], 0);
            sange = sange.concat(nyeSange);
        }
    } catch (fejl) {
        taeller.innerText = "Kunne ikke hente sange: " + fejl.message;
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

// Finder den kunstner, brugeren har liket flest sange af.
// Returnerer kunstnerens navn, eller null hvis brugeren ikke har liket noget.
function yndlingsKunstner() {
    // Tæl likes pr. kunstner i et array af objekter, fx [{ kunstner: "Drake", antal: 2 }]
    let optaelling = [];

    for (let i = 0; i < likedeSange.length; i++) {
        // "kunstner" kan være flere navne ("A, B"). Vi tæller kun den første.
        let kunstner = likedeSange[i].kunstner.split(", ")[0];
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

    // Find den kunstner med flest likes (samme idé som "find største værdi" i kapitel 13).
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

lavGenreKnap("#genre-pop", "pop");
lavGenreKnap("#genre-rock", "rock");
lavGenreKnap("#genre-hiphop", "hip-hop");
lavGenreKnap("#genre-elektronisk", "electronic");

// Pop-knappen får et albumcover fra Taylor Swift som baggrund.
visGenreBillede("#genre-pop", "artist:Taylor Swift");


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
