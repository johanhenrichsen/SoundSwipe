// =============================================================
// js/swipe/genrer.js
// Genrevalget: genre-knapperne, deres billeder og Start-knappen.
// Kræver: js/swipe/variabler.js, js/faelles/hjaelp.js, js/faelles/spotify.js (hentSange)
// Indlæses af html/swipe.html (se rækkefølgen dér).
// =============================================================


// ---------- Genrerne ----------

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
