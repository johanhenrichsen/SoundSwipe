# Social side Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** En ny side `html/social.html`, hvor man swiper på faste testpersoners playlister og matcher ved gensidigt like.

**Architecture:** Ren browser-JavaScript uden server. Testpersoner ligger i `js/data/personer.js` og bruger sange fra `FASTE_SANGE`. Brugerens egen playliste og likes gemmes i localStorage.

**Tech Stack:** HTML, CSS, almindelig JavaScript (ingen biblioteker). Tests køres med Node (`vm`) uden DOM.

**Spec:** `docs/superpowers/specs/2026-12-04-social-side-design.md`

## Global Constraints

- Dansk i kode, kommentarer og tekst. `let`, almindelige `for`-løkker, `==`, som resten af projektet.
- Al tekst fra data sættes ind via `goerSikker()`.
- Man kan aldrig swipe på en person, kun på en playliste.
- Personer har et farvet bogstav, ikke fotos.
- Ingen API-kald fra den sociale side.

## Review Focus

- Ingen `min_playlist` i localStorage: siden viser "Lav først en playliste" med link til swipe-siden, ingen fejl.
- `min_playlist` med 0 sange: behandles som ingen playliste.
- Ødelagt JSON i localStorage: siden starter forfra i stedet for at gå i stå.
- En sang i `personer.js`, der ikke findes i `FASTE_SANGE`: sprunget over, siden virker.
- Genindlæsning midt i swipe: allerede swipede playlister vises ikke igen, matches bevares.

---

### Task 1: Gem egen playliste og tilføj links

**Files:** Modify `js/sider/swipe.js` (`visPlaylist()`), `html/forside.html` (intro-tekst), `js/sider/forside.js` (knap til social side), `js/spotify/indstillinger.js` (`SIDE_SOCIAL = "social.html"`).

- [ ] `visPlaylist()` gemmer `lavPlaylist()` som JSON under `localStorage["min_playlist"]` og viser et link "Find folk med samme smag" til `SIDE_SOCIAL`.
- [ ] Forsiden får en ekstra knap "Se folk og matches". Intro-teksten lover ikke længere chat.
- [ ] Commit.

### Task 2: Testpersoner

**Files:** Create `js/data/personer.js`.

**Produces:** `let personer = [ { navn, farve, playlister: [ { navn, sange: [sang-objekt] } ] } ]` og `fastSang(soegning, nr)` som returnerer `FASTE_SANGE[soegning][nr]` eller `null`.

- [ ] 8 personer: Johan, Danial, Eline, Elisabeth + 4 opdigtede. 2 playlister hver, 4-6 sange, kun sange med nr 0-4. Genrer fordeles, så de dækker alle 12 genrer i `swipe.js`.
- [ ] `null`-sange fjernes, når arrayet bygges.
- [ ] Commit.

### Task 3: Match-logik

**Files:** Create `js/sider/social.js` (logik-delen øverst), test i en midlertidig fil uden for projektet (køres med Node, ikke en del af siden).

**Produces:**
- `kunstnereI(sange) -> array af navne` (første navn i `sang.kunstner`, ingen dubletter)
- `faellesKunstnere(minPlaylist, person) -> antal`
- `kanLideMig(person, minPlaylist) -> boolean` (antal >= `MATCH_GRAENSE = 2`)
- `erMatch(person, minPlaylist, likes) -> boolean` (likes indeholder en af personens playlister, og `kanLideMig`)
- Likes gemmes som array af nøgler `"<personnavn>|<playlistnavn>"`.

- [ ] Test: en playliste med Queen + Foo Fighters matcher Johan efter like; uden like intet match; en playliste med kun Taylor Swift matcher ikke Johan.
- [ ] Kør testen med Node, forvent "alle tests bestået".
- [ ] Commit.

### Task 4: Siden

**Files:** Create `html/social.html`, `css/social.css`; DOM-delen af `js/sider/social.js`. Update `README.md`.

- [ ] Tre sektioner: kort med playliste (cover = første sangs billede, navn, "af <navn>", 4 sange) og ✖/♥; "Dine matches" med antal fælles kunstnere, klik viser deres playlister; "Folk på SoundSwipe" med bogstav-ikon og antal playlister.
- [ ] Swipede playlister og likes gemmes i `localStorage["social_swipes"]` og `["social_likes"]`.
- [ ] Manuel test i browser: tom localStorage, med playliste, genindlæsning.
- [ ] Commit.
