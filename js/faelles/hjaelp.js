// Små hjælpefunktioner til flere sider


// Gør tekst sikker at sætte ind med innerHTML
function goerSikker(tekst) {
    let ren = tekst.split("&").join("&amp;");
    ren = ren.split("<").join("&lt;");
    ren = ren.split(">").join("&gt;");
    ren = ren.split("'").join("&#39;");
    return ren;
}

// Klipper tekst af efter maks tegn og sætter "..." på
function forkort(tekst, maks) {
    if (tekst.length <= maks) {
        return tekst;
    }
    return tekst.slice(0, maks - 3).trim() + "...";
}
