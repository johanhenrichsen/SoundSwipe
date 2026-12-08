// =============================================================
// js/faelles/hjaelp.js
// Små hjælpefunktioner, som flere sider bruger.
// Kræver: intet
// =============================================================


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

// Klipper en tekst af, hvis den er længere end maks tegn, og sætter "..." på.
// Fx bliver forkort("Training Season (Live from the Royal Albert Hall)", 22) til "Training Season (L...".
// slice giver et stykke af teksten, og trim fjerner et mellemrum til sidst.
function forkort(tekst, maks) {
    if (tekst.length <= maks) {
        return tekst;
    }
    return tekst.slice(0, maks - 3).trim() + "...";
}
