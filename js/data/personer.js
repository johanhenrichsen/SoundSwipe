// =============================================================
// js/data/personer.js
// Faste testpersoner til den sociale side (html/social.html).
// Kræver: js/spotify/fast-data.js (sangene hentes derfra)
//
// Personerne er ikke rigtige brugere. De står i stedet for de brugere,
// en database ville give os. Hver person har et navn, en farve til sit
// bogstav-ikon og nogle playlister. Man swiper på playlisterne, aldrig på personen.
// =============================================================


// Finder én sang i de faste data. soegning er fx "artist:Queen", nr er sangens plads (0 = første).
// Findes sangen ikke, får man null, og så bliver den sprunget over (se nyPlaylist).
function fastSang(soegning, nr) {
    let liste = FASTE_SANGE[soegning];
    if (liste == undefined || nr >= liste.length) {
        return null;
    }
    return liste[nr];
}

// Laver et playlist-objekt og fjerner sange, der ikke blev fundet (null).
function nyPlaylist(navn, sange) {
    let fundne = [];
    for (let i = 0; i < sange.length; i++) {
        if (sange[i] != null) {
            fundne.push(sange[i]);
        }
    }
    return { navn: navn, sange: fundne };
}


// ---------- Personerne ----------

let personer = [
    {
        navn: "Johan",
        farve: "#3d8bff",
        playlister: [
            nyPlaylist("Rock i bilen", [
                fastSang("artist:Foo Fighters", 0),
                fastSang("artist:Queen", 0),
                fastSang("artist:The Killers", 0),
                fastSang("artist:Nirvana", 0),
                fastSang("artist:Queen", 1)
            ]),
            nyPlaylist("Indie om aftenen", [
                fastSang("artist:Arctic Monkeys", 1),
                fastSang("artist:Tame Impala", 4),
                fastSang("artist:Mac DeMarco", 2),
                fastSang("artist:The Marías", 1)
            ])
        ]
    },
    {
        navn: "Danial",
        farve: "#1ed760",
        playlister: [
            nyPlaylist("Træning", [
                fastSang("artist:Eminem", 1),
                fastSang("artist:Kendrick Lamar", 0),
                fastSang("artist:Drake", 3),
                fastSang("artist:Eminem", 4),
                fastSang("artist:Kendrick Lamar", 4)
            ]),
            nyPlaylist("Fredag", [
                fastSang("artist:Drake", 1),
                fastSang("artist:The Weeknd", 1),
                fastSang("artist:Calvin Harris", 3),
                fastSang("artist:David Guetta", 0)
            ])
        ]
    },
    {
        navn: "Eline",
        farve: "#ec4899",
        playlister: [
            nyPlaylist("Popfest", [
                fastSang("artist:Dua Lipa", 4),
                fastSang("artist:Sabrina Carpenter", 1),
                fastSang("artist:Taylor Swift", 0),
                fastSang("artist:The Weeknd", 4),
                fastSang("artist:Sabrina Carpenter", 4)
            ]),
            nyPlaylist("Synge med", [
                fastSang("artist:Queen", 1),
                fastSang("artist:Taylor Swift", 2),
                fastSang("artist:Dua Lipa", 2),
                fastSang("artist:Avicii", 1)
            ])
        ]
    },
    {
        navn: "Elisabeth",
        farve: "#be185d",
        playlister: [
            nyPlaylist("Søndag morgen", [
                fastSang("artist:Norah Jones", 0),
                fastSang("artist:Laufey", 0),
                fastSang("artist:Olivia Dean", 1),
                fastSang("artist:Norah Jones", 3)
            ]),
            nyPlaylist("Soul-klassikere", [
                fastSang("artist:Amy Winehouse", 0),
                fastSang("artist:Aretha Franklin", 0),
                fastSang("artist:Marvin Gaye", 1),
                fastSang("artist:Amy Winehouse", 2),
                fastSang("artist:Frank Sinatra", 4)
            ])
        ]
    }
];
