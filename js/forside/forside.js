// =============================================================
// js/forside/forside.js
// Logik til forsiden (html/forside.html).
// Kræver: js/faelles/indstillinger.js, js/faelles/login.js
//
// Man behøver ikke logge ind for at swipe, så forsiden har kun en "Start"-knap.
// Men Spotify sender brugeren tilbage HERTIL efter login (når de gemmer en
// playlist), så forsiden skal også kunne tage imod login-koden.
// (Spotify sender til index.html i roden, som sender videre hertil med koden.)
// =============================================================


// ---------- Elementer på siden ----------

let startBoks = document.querySelector("#start-boks");


// ---------- Opstart ----------

async function startForside() {
    if (sendTilRigtigAdresse()) {
        return;
    }

    // Kommer brugeren lige tilbage fra Spotify-login? Så står der ?code=... i adressen.
    let code = new URLSearchParams(window.location.search).get("code");

    if (code != null) {
        // try/catch: prøv koden i try. Går noget galt, køres catch i stedet.
        try {
            await hentToken(code);
        } catch (fejl) {
            startBoks.innerText = "Login fejlede: " + fejl.message;
            return;
        }
        // Tilbage til swipe-siden, hvor playlisten venter på at blive gemt.
        window.location.replace(SIDE_SWIPE);
        return;
    }

    let knap = document.createElement("button");
    knap.innerText = "Start med at swipe";
    knap.addEventListener("click", function () {
        window.location.href = SIDE_SWIPE;
    });
    startBoks.appendChild(knap);

    // Den sociale side: se folk og matches.
    let socialKnap = document.createElement("button");
    socialKnap.innerText = "Se folk og matches";
    socialKnap.className = "anden-knap";
    socialKnap.addEventListener("click", function () {
        window.location.href = SIDE_SOCIAL;
    });
    startBoks.appendChild(socialKnap);
}

startForside();
