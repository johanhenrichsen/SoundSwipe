// Anbefalede playlister med brugerens yndlingskunstner


// Finder den kunstner, brugeren har liket flest sange af (superlikes tæller først)
function yndlingsKunstner() {
    let liste = likedeSange;
    if (superlikedeSange.length > 0) {
        liste = superlikedeSange;
    }

    let optaelling = [];   // fx [{ kunstner: "Drake", antal: 2 }]

    for (let i = 0; i < liste.length; i++) {
        let kunstner = liste[i].kunstner.split(", ")[0];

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

    let bedste = optaelling[0];
    for (let i = 1; i < optaelling.length; i++) {
        if (optaelling[i].antal > bedste.antal) {
            bedste = optaelling[i];
        }
    }
    return bedste.kunstner;
}

// Henter og viser playlister med yndlingskunstneren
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

// Laver HTML til ét playlist-kort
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
