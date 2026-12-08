// Forsiden


let startBoks = document.querySelector("#start-boks");

// Tager imod login fra Spotify, ellers viser den knapperne
async function startForside() {
    if (sendTilRigtigAdresse()) {
        return;
    }

    // Kommer vi tilbage fra Spotify-login?
    let code = new URLSearchParams(window.location.search).get("code");

    if (code != null) {
        try {
            await hentToken(code);
        } catch (fejl) {
            startBoks.innerText = "Login fejlede: " + fejl.message;
            return;
        }
        window.location.replace(SIDE_SWIPE);
        return;
    }

    let knap = document.createElement("button");
    knap.innerText = "Start med at swipe";
    knap.addEventListener("click", function () {
        window.location.href = SIDE_SWIPE;
    });
    startBoks.appendChild(knap);

    let socialKnap = document.createElement("button");
    socialKnap.innerText = "Se folk og matches";
    socialKnap.className = "anden-knap";
    socialKnap.addEventListener("click", function () {
        window.location.href = SIDE_SOCIAL;
    });
    startBoks.appendChild(socialKnap);
}

startForside();
