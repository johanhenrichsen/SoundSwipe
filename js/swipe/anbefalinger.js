// =============================================================
// js/swipe/anbefalinger.js
// Anbefalede playlister med den kunstner, brugeren bedst kan lide.
// Kræver: js/swipe/variabler.js, js/faelles/hjaelp.js, js/faelles/spotify.js (hentPlaylister)
// Indlæses af html/swipe.html (se rækkefølgen dér).
// =============================================================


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
