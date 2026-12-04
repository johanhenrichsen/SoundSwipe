// =============================================================
// js/spotify/fast-data.js
// Fast data, så siden ikke kalder Spotify hver gang, mens vi udvikler.
// Bruges kun, når BRUG_FAST_DATA er true i js/spotify/indstillinger.js.
//
// Dataene er hentet én gang fra vores egne API'er (api/sange.js og api/playlister.js) den 2026-12-04.
// Kunstnerne svarer til listen "genrer" i js/sider/swipe.js. Tilføjer I en ny kunstner dér,
// findes der ingen fast data til den, og den bliver bare sprunget over.
// =============================================================

// Sange pr. søgning. Nøglen er søgningen, fx "artist:Queen". Værdien er et array af sang-objekter,
// præcis som api/sange.js sender dem: { id, uri, navn, kunstner, billede }
const FASTE_SANGE = {
    "artist:Taylor Swift": [
        {
            "id": "53iuhJlwXhSER5J2IYYv1W",
            "uri": "spotify:track:53iuhJlwXhSER5J2IYYv1W",
            "navn": "The Fate of Ophelia",
            "kunstner": "Taylor Swift",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d7812467811a7da6e6a44902"
        },
        {
            "id": "5uPaqMMt59KGrdKIitDRqa",
            "uri": "spotify:track:5uPaqMMt59KGrdKIitDRqa",
            "navn": "I Knew It, I Knew You - From \"Toy Story 5\"",
            "kunstner": "Taylor Swift",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a35a1d4983e2b4fd0094f910"
        },
        {
            "id": "2j7wI9QWrP8cjKDdOLVQTU",
            "uri": "spotify:track:2j7wI9QWrP8cjKDdOLVQTU",
            "navn": "Babylon",
            "kunstner": "Taylor Swift",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cf3de6b538d8b1ed73a4d5d1"
        },
        {
            "id": "11hcBLPtbMp4aQI6zGQLub",
            "uri": "spotify:track:11hcBLPtbMp4aQI6zGQLub",
            "navn": "Patient Zero",
            "kunstner": "Taylor Swift",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cf3de6b538d8b1ed73a4d5d1"
        },
        {
            "id": "3gyJbNBTRVRdZDA1yO3clm",
            "uri": "spotify:track:3gyJbNBTRVRdZDA1yO3clm",
            "navn": "Pink Clouding",
            "kunstner": "Taylor Swift",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cf3de6b538d8b1ed73a4d5d1"
        }
    ],
    "artist:Dua Lipa": [
        {
            "id": "4jiOgEp2ZPjzoUF5DxaOjG",
            "uri": "spotify:track:4jiOgEp2ZPjzoUF5DxaOjG",
            "navn": "Training Season (Live from the Royal Albert Hall)",
            "kunstner": "Dua Lipa",
            "billede": "https://i.scdn.co/image/ab67616d0000b27387bcc972503c59ab023130b4"
        },
        {
            "id": "48QmG1dfvMuYLxMPt7KSRA",
            "uri": "spotify:track:48QmG1dfvMuYLxMPt7KSRA",
            "navn": "No Lie",
            "kunstner": "Sean Paul, Dua Lipa",
            "billede": "https://i.scdn.co/image/ab67616d0000b2732d564195ed3dd7b70d64862c"
        },
        {
            "id": "3SLoSFMLOb9jcMsdgyQnOJ",
            "uri": "spotify:track:3SLoSFMLOb9jcMsdgyQnOJ",
            "navn": "Go Easy",
            "kunstner": "Dua Lipa",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a4bc09332c8bf159dc4937cb"
        },
        {
            "id": "5b5cPscqVEMChvDqscVw26",
            "uri": "spotify:track:5b5cPscqVEMChvDqscVw26",
            "navn": "Training Season",
            "kunstner": "Dua Lipa",
            "billede": "https://i.scdn.co/image/ab67616d0000b2732f8790ed72296c2614607575"
        },
        {
            "id": "5nujrmhLynf4yMoMtj8AQF",
            "uri": "spotify:track:5nujrmhLynf4yMoMtj8AQF",
            "navn": "Levitating (feat. DaBaby)",
            "kunstner": "Dua Lipa, DaBaby",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734aa538a481e67131c214135a"
        }
    ],
    "artist:Sabrina Carpenter": [
        {
            "id": "73ye7F9Ub51dQ3CrnCHFhr",
            "uri": "spotify:track:73ye7F9Ub51dQ3CrnCHFhr",
            "navn": "A Nonsense Christmas",
            "kunstner": "Sabrina Carpenter",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734114a7fb3bf4ed0bf4934b43"
        },
        {
            "id": "2BwO5K8Q7EPAJSGze3AAh9",
            "uri": "spotify:track:2BwO5K8Q7EPAJSGze3AAh9",
            "navn": "Manchild",
            "kunstner": "Sabrina Carpenter",
            "billede": "https://i.scdn.co/image/ab67616d0000b273b1863bf95557ea7f357c4947"
        },
        {
            "id": "25jgQBxuUkGDdCG1WGKKN9",
            "uri": "spotify:track:25jgQBxuUkGDdCG1WGKKN9",
            "navn": "House Tour",
            "kunstner": "Sabrina Carpenter",
            "billede": "https://i.scdn.co/image/ab67616d0000b273b1863bf95557ea7f357c4947"
        },
        {
            "id": "4SRShYMtFIGgnOU7iBicMH",
            "uri": "spotify:track:4SRShYMtFIGgnOU7iBicMH",
            "navn": "Nobody’s Son",
            "kunstner": "Sabrina Carpenter",
            "billede": "https://i.scdn.co/image/ab67616d0000b273b1863bf95557ea7f357c4947"
        },
        {
            "id": "5G2f63n7IPVPPjfNIGih7Q",
            "uri": "spotify:track:5G2f63n7IPVPPjfNIGih7Q",
            "navn": "Taste",
            "kunstner": "Sabrina Carpenter",
            "billede": "https://i.scdn.co/image/ab67616d0000b273fd8d7a8d96871e791cb1f626"
        }
    ],
    "artist:The Weeknd": [
        {
            "id": "7CyPwkp0oE8Ro9Dd5CUDjW",
            "uri": "spotify:track:7CyPwkp0oE8Ro9Dd5CUDjW",
            "navn": "One Of The Girls (with JENNIE, Lily Rose Depp)",
            "kunstner": "The Weeknd, JENNIE, Lily-Rose Depp",
            "billede": "https://i.scdn.co/image/ab67616d0000b273b0dd6a5cd1dec96c4119c262"
        },
        {
            "id": "7MXVkk9YMctZqd1Srtv4MB",
            "uri": "spotify:track:7MXVkk9YMctZqd1Srtv4MB",
            "navn": "Starboy",
            "kunstner": "The Weeknd, Daft Punk",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452"
        },
        {
            "id": "0FIDCNYYjNvPVimz5icugS",
            "uri": "spotify:track:0FIDCNYYjNvPVimz5icugS",
            "navn": "Timeless (feat Playboi Carti)",
            "kunstner": "The Weeknd, Playboi Carti",
            "billede": "https://i.scdn.co/image/ab67616d0000b273de79f330bc297af3fae736da"
        },
        {
            "id": "7t2bFihaDvhIrd2gn2CWJO",
            "uri": "spotify:track:7t2bFihaDvhIrd2gn2CWJO",
            "navn": "Or Nah (feat. The Weeknd, Wiz Khalifa & DJ Mustard) - Remix",
            "kunstner": "Ty Dolla $ign, The Weeknd, Wiz Khalifa, Mustard",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731c04efd2804b16cf689de7f0"
        },
        {
            "id": "7fBv7CLKzipRk6EC6TWHOB",
            "uri": "spotify:track:7fBv7CLKzipRk6EC6TWHOB",
            "navn": "The Hills",
            "kunstner": "The Weeknd",
            "billede": "https://i.scdn.co/image/ab67616d0000b2737fcead687e99583072cc217b"
        }
    ],
    "artist:Foo Fighters": [
        {
            "id": "5UWwZ5lm5PKu6eKsHAGxOk",
            "uri": "spotify:track:5UWwZ5lm5PKu6eKsHAGxOk",
            "navn": "Everlong",
            "kunstner": "Foo Fighters",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734bc9bcdbdc9ac34e37d8b6bb"
        },
        {
            "id": "4dVbhS6OiYvFikshyaQaCN",
            "uri": "spotify:track:4dVbhS6OiYvFikshyaQaCN",
            "navn": "My Hero",
            "kunstner": "Foo Fighters",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734bc9bcdbdc9ac34e37d8b6bb"
        },
        {
            "id": "5FZxsHWIvUsmSK1IAvm2pp",
            "uri": "spotify:track:5FZxsHWIvUsmSK1IAvm2pp",
            "navn": "Best of You",
            "kunstner": "Foo Fighters",
            "billede": "https://i.scdn.co/image/ab67616d0000b27350d3fff0dc3d9b55f164d8d6"
        },
        {
            "id": "5OQsiBsky2k2kDKy2bX2eT",
            "uri": "spotify:track:5OQsiBsky2k2kDKy2bX2eT",
            "navn": "Learn to Fly",
            "kunstner": "Foo Fighters",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736c52084ed1f1748f213783b3"
        },
        {
            "id": "7x8dCjCr0x6x2lXKujYD34",
            "uri": "spotify:track:7x8dCjCr0x6x2lXKujYD34",
            "navn": "The Pretender",
            "kunstner": "Foo Fighters",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739d957247c6c610cb7c4da1c5"
        }
    ],
    "artist:Queen": [
        {
            "id": "2JiDi0qAXsPwhPqA2qaKGt",
            "uri": "spotify:track:2JiDi0qAXsPwhPqA2qaKGt",
            "navn": "Bohemian Rhapsody",
            "kunstner": "Queen",
            "billede": "https://i.scdn.co/image/ab67616d0000b273fdab4a163ab9f6db72c952ee"
        },
        {
            "id": "1NHWG8zxSEypSRF3UufrnO",
            "uri": "spotify:track:1NHWG8zxSEypSRF3UufrnO",
            "navn": "Don't Stop Me Now",
            "kunstner": "Queen",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736c03b757ece416e014feef5e"
        },
        {
            "id": "2nrG5UtAcqXbYttu7MXP1p",
            "uri": "spotify:track:2nrG5UtAcqXbYttu7MXP1p",
            "navn": "Under Pressure (feat. David Bowie)",
            "kunstner": "Queen, David Bowie",
            "billede": "https://i.scdn.co/image/ab67616d0000b27344c0a9843fac69db4d56d14e"
        },
        {
            "id": "5IVuqXILoxVWvWEPm82Jxr",
            "uri": "spotify:track:5IVuqXILoxVWvWEPm82Jxr",
            "navn": "Crazy In Love (feat. JAŸ-Z)",
            "kunstner": "Beyoncé, JAŸ-Z",
            "billede": "https://i.scdn.co/image/ab67616d0000b27345680a4a57c97894490a01c1"
        },
        {
            "id": "1KPuohcXPmJYQfdyg9zKmR",
            "uri": "spotify:track:1KPuohcXPmJYQfdyg9zKmR",
            "navn": "Another One Bites The Dust",
            "kunstner": "Queen",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a4e6eac83c0fe38bf682f643"
        }
    ],
    "artist:Nirvana": [
        {
            "id": "5ghIJDpPoe3CfHMGu71E6T",
            "uri": "spotify:track:5ghIJDpPoe3CfHMGu71E6T",
            "navn": "Smells Like Teen Spirit",
            "kunstner": "Nirvana",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e175a19e530c898d167d39bf"
        },
        {
            "id": "11LmqTE2naFULdEP94AUBa",
            "uri": "spotify:track:11LmqTE2naFULdEP94AUBa",
            "navn": "Heart-Shaped Box",
            "kunstner": "Nirvana",
            "billede": "https://i.scdn.co/image/ab67616d0000b273aca059cebc1841277db22d1c"
        },
        {
            "id": "2YodwKJnbPyNKe8XXSE9V7",
            "uri": "spotify:track:2YodwKJnbPyNKe8XXSE9V7",
            "navn": "Lithium",
            "kunstner": "Nirvana",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e175a19e530c898d167d39bf"
        },
        {
            "id": "4P5KoWXOxwuobLmHXLMobV",
            "uri": "spotify:track:4P5KoWXOxwuobLmHXLMobV",
            "navn": "Come As You Are",
            "kunstner": "Nirvana",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e175a19e530c898d167d39bf"
        },
        {
            "id": "30HCB1FoE77IfGRyNv4eFq",
            "uri": "spotify:track:30HCB1FoE77IfGRyNv4eFq",
            "navn": "In Bloom",
            "kunstner": "Nirvana",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e175a19e530c898d167d39bf"
        }
    ],
    "artist:The Killers": [
        {
            "id": "003vvx7Niy0yvhvHt4a68B",
            "uri": "spotify:track:003vvx7Niy0yvhvHt4a68B",
            "navn": "Mr. Brightside",
            "kunstner": "The Killers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d"
        },
        {
            "id": "6PwjJ58I4t7Mae9xfZ9l9v",
            "uri": "spotify:track:6PwjJ58I4t7Mae9xfZ9l9v",
            "navn": "Somebody Told Me",
            "kunstner": "The Killers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d"
        },
        {
            "id": "5vollujufHY0jMZxx77VWr",
            "uri": "spotify:track:5vollujufHY0jMZxx77VWr",
            "navn": "All These Things That I've Done",
            "kunstner": "The Killers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d"
        },
        {
            "id": "70wYA8oYHoMzhRRkARoMhU",
            "uri": "spotify:track:70wYA8oYHoMzhRRkARoMhU",
            "navn": "When You Were Young",
            "kunstner": "The Killers",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734f87f14089217e3f70a5f39e"
        },
        {
            "id": "3KANrKOFYyAxfjQJHkgBdb",
            "uri": "spotify:track:3KANrKOFYyAxfjQJHkgBdb",
            "navn": "Smile Like You Mean It",
            "kunstner": "The Killers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d"
        }
    ],
    "artist:Kendrick Lamar": [
        {
            "id": "6AI3ezQ4o3HUoP6Dhudph3",
            "uri": "spotify:track:6AI3ezQ4o3HUoP6Dhudph3",
            "navn": "Not Like Us",
            "kunstner": "Kendrick Lamar",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731ea0c62b2339cbf493a999ad"
        },
        {
            "id": "3Yd3J42s3GZaYty4Iy4ewT",
            "uri": "spotify:track:3Yd3J42s3GZaYty4Iy4ewT",
            "navn": "So Good (feat. Kendrick Lamar)",
            "kunstner": "Jhené Aiko, Kendrick Lamar",
            "billede": "https://i.scdn.co/image/ab67616d0000b27349bd89da3bd906d2f8406875"
        },
        {
            "id": "3GCdLUSnKSMJhs4Tj6CV3s",
            "uri": "spotify:track:3GCdLUSnKSMJhs4Tj6CV3s",
            "navn": "All The Stars (with SZA) - From \"Black Panther: The Album\"",
            "kunstner": "Kendrick Lamar, SZA",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c027ad28821777b00dcaa888"
        },
        {
            "id": "2CGNAOSuO1MEFCbBRgUzjd",
            "uri": "spotify:track:2CGNAOSuO1MEFCbBRgUzjd",
            "navn": "luther (with sza)",
            "kunstner": "Kendrick Lamar, SZA",
            "billede": "https://i.scdn.co/image/ab67616d0000b2737e5e269471fe4a43a42e2f15"
        },
        {
            "id": "2HbKqm4o0w5wEeEFXm2sD4",
            "uri": "spotify:track:2HbKqm4o0w5wEeEFXm2sD4",
            "navn": "Money Trees",
            "kunstner": "Kendrick Lamar, Jay Rock",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797"
        }
    ],
    "artist:Drake": [
        {
            "id": "514joG57v4yKTsfQmz7stz",
            "uri": "spotify:track:514joG57v4yKTsfQmz7stz",
            "navn": "Janice STFU",
            "kunstner": "Drake",
            "billede": "https://i.scdn.co/image/ab67616d0000b273fe9d3ab9adb1d3b59835b81c"
        },
        {
            "id": "1zi7xx7UVEFkmKfv06H8x0",
            "uri": "spotify:track:1zi7xx7UVEFkmKfv06H8x0",
            "navn": "One Dance",
            "kunstner": "Drake, Wizkid, Kyla",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739416ed64daf84936d89e671c"
        },
        {
            "id": "5mCPDVBb16L4XQwDdbRUpz",
            "uri": "spotify:track:5mCPDVBb16L4XQwDdbRUpz",
            "navn": "Passionfruit",
            "kunstner": "Drake",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734f0fd9dad63977146e685700"
        },
        {
            "id": "6LxSe8YmdPxy095Ux6znaQ",
            "uri": "spotify:track:6LxSe8YmdPxy095Ux6znaQ",
            "navn": "Headlines",
            "kunstner": "Drake",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c7ea04a9b455e3f68ef82550"
        },
        {
            "id": "2XHzzp1j4IfTNp1FTn7YFg",
            "uri": "spotify:track:2XHzzp1j4IfTNp1FTn7YFg",
            "navn": "Love Me",
            "kunstner": "Lil Wayne, Drake, Future",
            "billede": "https://i.scdn.co/image/ab67616d0000b27380c64a084164867806ea617a"
        }
    ],
    "artist:Travis Scott": [
        {
            "id": "39Yp9wwQiSRIDOvrVg7mbk",
            "uri": "spotify:track:39Yp9wwQiSRIDOvrVg7mbk",
            "navn": "THE SCOTTS",
            "kunstner": "THE SCOTTS, Travis Scott, Kid Cudi",
            "billede": "https://i.scdn.co/image/ab67616d0000b27309db38c6c41528684f6ca6a7"
        },
        {
            "id": "4qS2KPWvsQzLvRa9oCHw41",
            "uri": "spotify:track:4qS2KPWvsQzLvRa9oCHw41",
            "navn": "You (feat. Travis Scott)",
            "kunstner": "Don Toliver, Travis Scott",
            "billede": "https://i.scdn.co/image/ab67616d0000b27372951fef63d89bee5e8224c7"
        },
        {
            "id": "76jR5C9oKb1DJR3rab6dGV",
            "uri": "spotify:track:76jR5C9oKb1DJR3rab6dGV",
            "navn": "Ya Hit (feat. Drake, Travis Scott & Loe Shimmy)",
            "kunstner": "Future, Drake, Travis Scott, Loe Shimmy",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cd8cf79f94a1c12a26c64ac6"
        },
        {
            "id": "5WoaF1B5XIEnWfmb5NZikf",
            "uri": "spotify:track:5WoaF1B5XIEnWfmb5NZikf",
            "navn": "Sky Walker (feat. Travis Scott)",
            "kunstner": "Miguel, Travis Scott",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ee1ae7d44f10961722736148"
        },
        {
            "id": "0FZ4Dmg8jJJAPJnvBIzD9z",
            "uri": "spotify:track:0FZ4Dmg8jJJAPJnvBIzD9z",
            "navn": "ZEZE (feat. Travis Scott & Offset)",
            "kunstner": "Kodak Black, Offset, Travis Scott",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f9508eb3070b95ceeb82788b"
        }
    ],
    "artist:Eminem": [
        {
            "id": "561jH07mF1jHuk7KlaeF0s",
            "uri": "spotify:track:561jH07mF1jHuk7KlaeF0s",
            "navn": "Mockingbird",
            "kunstner": "Eminem",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731bec21e57fff76db49e15a70"
        },
        {
            "id": "5Z01UMMf7V1o0MzF86s6WJ",
            "uri": "spotify:track:5Z01UMMf7V1o0MzF86s6WJ",
            "navn": "Lose Yourself",
            "kunstner": "Eminem",
            "billede": "https://i.scdn.co/image/ab67616d0000b273eab40fc794b88b9d1e012578"
        },
        {
            "id": "15JINEqzVMv3SvJTAXAKED",
            "uri": "spotify:track:15JINEqzVMv3SvJTAXAKED",
            "navn": "Love The Way You Lie",
            "kunstner": "Eminem, Rihanna",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c08d5fa5c0f1a834acef5100"
        },
        {
            "id": "48RrDBpOSSl1aLVCalGl5C",
            "uri": "spotify:track:48RrDBpOSSl1aLVCalGl5C",
            "navn": "The Monster",
            "kunstner": "Eminem, Rihanna",
            "billede": "https://i.scdn.co/image/ab67616d0000b2733c65085a58aae2cccd892cbe"
        },
        {
            "id": "7lQ8MOhq6IN2w8EYcFNSUk",
            "uri": "spotify:track:7lQ8MOhq6IN2w8EYcFNSUk",
            "navn": "Without Me",
            "kunstner": "Eminem",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736ca5c90113b30c3c43ffb8f4"
        },
        {
            "id": "4xkOaSrkexMciUUogZKVTS",
            "uri": "spotify:track:4xkOaSrkexMciUUogZKVTS",
            "navn": "Till I Collapse",
            "kunstner": "Eminem, Nate Dogg",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736ca5c90113b30c3c43ffb8f4"
        },
        {
            "id": "3yfqSUWxFvZELEM4PmlwIR",
            "uri": "spotify:track:3yfqSUWxFvZELEM4PmlwIR",
            "navn": "The Real Slim Shady",
            "kunstner": "Eminem",
            "billede": "https://i.scdn.co/image/ab67616d0000b273dbb3dd82da45b7d7f31b1b42"
        },
        {
            "id": "2kQuhkFX7uSVepCD3h29g5",
            "uri": "spotify:track:2kQuhkFX7uSVepCD3h29g5",
            "navn": "Smack That",
            "kunstner": "Akon, Eminem",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d9bcf5565005950b353bc9cf"
        }
    ],
    "artist:Avicii": [
        {
            "id": "0ct6r3EGTcMLPtrXHDvVjc",
            "uri": "spotify:track:0ct6r3EGTcMLPtrXHDvVjc",
            "navn": "The Nights",
            "kunstner": "Avicii",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730ae4f4d42e4a09f3a29f64ad"
        },
        {
            "id": "0nrRP2bk19rLc0orkWPQk2",
            "uri": "spotify:track:0nrRP2bk19rLc0orkWPQk2",
            "navn": "Wake Me Up",
            "kunstner": "Avicii",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e14f11f796cef9f9a82691a7"
        },
        {
            "id": "5UqCQaDshqbIk3pkhy4Pjg",
            "uri": "spotify:track:5UqCQaDshqbIk3pkhy4Pjg",
            "navn": "Levels - Radio Edit",
            "kunstner": "Avicii",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ffb343926530168be4724dd4"
        },
        {
            "id": "2P4OICZRVAQcYAV2JReRfj",
            "uri": "spotify:track:2P4OICZRVAQcYAV2JReRfj",
            "navn": "Waiting For Love",
            "kunstner": "Avicii",
            "billede": "https://i.scdn.co/image/ab67616d0000b2735393c5d3cac806092a9bc468"
        },
        {
            "id": "4lhqb6JvbHId48OUJGwymk",
            "uri": "spotify:track:4lhqb6JvbHId48OUJGwymk",
            "navn": "Hey Brother",
            "kunstner": "Avicii",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e14f11f796cef9f9a82691a7"
        }
    ],
    "artist:Calvin Harris": [
        {
            "id": "7MmG8p0F9N3C4AXdK6o6Eb",
            "uri": "spotify:track:7MmG8p0F9N3C4AXdK6o6Eb",
            "navn": "Outside (feat. Ellie Goulding)",
            "kunstner": "Calvin Harris, Ellie Goulding",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738fba5806a323efd272677c4d"
        },
        {
            "id": "24LS4lQShWyixJ0ZrJXfJ5",
            "uri": "spotify:track:24LS4lQShWyixJ0ZrJXfJ5",
            "navn": "Sweet Nothing (feat. Florence Welch)",
            "kunstner": "Calvin Harris, Florence Welch",
            "billede": "https://i.scdn.co/image/ab67616d0000b273dcef905cb144d4867119850b"
        },
        {
            "id": "1gihuPhrLraKYrJMAEONyc",
            "uri": "spotify:track:1gihuPhrLraKYrJMAEONyc",
            "navn": "Feel So Close - Radio Edit",
            "kunstner": "Calvin Harris",
            "billede": "https://i.scdn.co/image/ab67616d0000b273dcef905cb144d4867119850b"
        },
        {
            "id": "6YUTL4dYpB9xZO5qExPf05",
            "uri": "spotify:track:6YUTL4dYpB9xZO5qExPf05",
            "navn": "Summer",
            "kunstner": "Calvin Harris",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738fba5806a323efd272677c4d"
        },
        {
            "id": "6qn9YLKt13AGvpq9jfO8py",
            "uri": "spotify:track:6qn9YLKt13AGvpq9jfO8py",
            "navn": "We Found Love",
            "kunstner": "Rihanna, Calvin Harris",
            "billede": "https://i.scdn.co/image/ab67616d0000b273bef074de9ca825bddaeb9f46"
        }
    ],
    "artist:David Guetta": [
        {
            "id": "0lHAMNU8RGiIObScrsRgmP",
            "uri": "spotify:track:0lHAMNU8RGiIObScrsRgmP",
            "navn": "Titanium (feat. Sia)",
            "kunstner": "David Guetta, Sia",
            "billede": "https://i.scdn.co/image/ab67616d0000b27387e2f8346625bb6fd20d52be"
        },
        {
            "id": "0uXO2GrNiIb1xHT9LUdxZE",
            "uri": "spotify:track:0uXO2GrNiIb1xHT9LUdxZE",
            "navn": "Sexy Bitch (feat. Akon)",
            "kunstner": "David Guetta, Akon",
            "billede": "https://i.scdn.co/image/ab67616d0000b273b2e43ed3850e072831f7b2c6"
        },
        {
            "id": "4uUG5RXrOk84mYEfFvj3cK",
            "uri": "spotify:track:4uUG5RXrOk84mYEfFvj3cK",
            "navn": "I'm Good (Blue)",
            "kunstner": "David Guetta, Bebe Rexha",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f24c7321eabddffc3829676b"
        },
        {
            "id": "5p3SJ3CYqrmFbboAtfNo5n",
            "uri": "spotify:track:5p3SJ3CYqrmFbboAtfNo5n",
            "navn": "Memories (feat. Kid Cudi)",
            "kunstner": "David Guetta, Kid Cudi",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738049549d4bc25e366788a6b3"
        },
        {
            "id": "6ebkx7Q5tTxrCxKq4GYj0Y",
            "uri": "spotify:track:6ebkx7Q5tTxrCxKq4GYj0Y",
            "navn": "Club Can't Handle Me (feat. David Guetta)",
            "kunstner": "Flo Rida, David Guetta",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731dec5cdebb0ea9b3df5fd0ca"
        }
    ],
    "artist:Daft Punk": [
        {
            "id": "2cGxRwrMyEAp8dEbuZaVv6",
            "uri": "spotify:track:2cGxRwrMyEAp8dEbuZaVv6",
            "navn": "Instant Crush (feat. Julian Casablancas)",
            "kunstner": "Daft Punk, Julian Casablancas",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739b9b36b0e22870b9f542d937"
        },
        {
            "id": "7MXVkk9YMctZqd1Srtv4MB",
            "uri": "spotify:track:7MXVkk9YMctZqd1Srtv4MB",
            "navn": "Starboy",
            "kunstner": "The Weeknd, Daft Punk",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452"
        },
        {
            "id": "0DiWol3AO6WpXZgp0goxAV",
            "uri": "spotify:track:0DiWol3AO6WpXZgp0goxAV",
            "navn": "One More Time",
            "kunstner": "Daft Punk",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731e81bff9807a9e629fce5ade"
        },
        {
            "id": "2Foc5Q5nqNiosCNqttzHof",
            "uri": "spotify:track:2Foc5Q5nqNiosCNqttzHof",
            "navn": "Get Lucky (Radio Edit) [feat. Pharrell Williams and Nile Rodgers]",
            "kunstner": "Daft Punk, Pharrell Williams, Nile Rodgers",
            "billede": "https://i.scdn.co/image/ab67616d0000b27319a88dd5c7118e87d7b1619e"
        },
        {
            "id": "5GXAXm5YOmYT0kL5jHvYBt",
            "uri": "spotify:track:5GXAXm5YOmYT0kL5jHvYBt",
            "navn": "I Feel It Coming",
            "kunstner": "The Weeknd, Daft Punk",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a048415db06a5b6fa7ec4e1a"
        }
    ],
    "artist:Nat King Cole": [
        {
            "id": "0rHToGels2lt8Y0mCYoF90",
            "uri": "spotify:track:0rHToGels2lt8Y0mCYoF90",
            "navn": "Deck The Hall",
            "kunstner": "Nat King Cole",
            "billede": "https://i.scdn.co/image/ab67616d0000b27330dc6027fd140c7ba68e900c"
        },
        {
            "id": "4PS1e8f2LvuTFgUs1Cn3ON",
            "uri": "spotify:track:4PS1e8f2LvuTFgUs1Cn3ON",
            "navn": "The Christmas Song (Merry Christmas To You)",
            "kunstner": "Nat King Cole",
            "billede": "https://i.scdn.co/image/ab67616d0000b27330dc6027fd140c7ba68e900c"
        },
        {
            "id": "4xXMJbzVQSCyprr4PG5sBj",
            "uri": "spotify:track:4xXMJbzVQSCyprr4PG5sBj",
            "navn": "All I Want For Christmas (Is My Two Front Teeth)",
            "kunstner": "Nat King Cole Trio",
            "billede": "https://i.scdn.co/image/ab67616d0000b2733cfd1fac52d769813ef4ce7b"
        },
        {
            "id": "65YvxGS3GVnqDFjLCt5HUV",
            "uri": "spotify:track:65YvxGS3GVnqDFjLCt5HUV",
            "navn": "Joy To The World - Remastered 1999",
            "kunstner": "Nat King Cole",
            "billede": "https://i.scdn.co/image/ab67616d0000b273949c89eb8a7466785716df04"
        },
        {
            "id": "11Z7sdkpC5IaaydoIvDn74",
            "uri": "spotify:track:11Z7sdkpC5IaaydoIvDn74",
            "navn": "Caroling, Caroling",
            "kunstner": "Nat King Cole",
            "billede": "https://i.scdn.co/image/ab67616d0000b27330dc6027fd140c7ba68e900c"
        }
    ],
    "artist:Laufey": [
        {
            "id": "43iIQbw5hx986dUEZbr3eN",
            "uri": "spotify:track:43iIQbw5hx986dUEZbr3eN",
            "navn": "From The Start",
            "kunstner": "Laufey",
            "billede": "https://i.scdn.co/image/ab67616d0000b27374c732f8aa0e0ccbb3d17d96"
        },
        {
            "id": "08PdFBcXzpkn1cWNgmKqhn",
            "uri": "spotify:track:08PdFBcXzpkn1cWNgmKqhn",
            "navn": "Promise",
            "kunstner": "Laufey",
            "billede": "https://i.scdn.co/image/ab67616d0000b27374c732f8aa0e0ccbb3d17d96"
        },
        {
            "id": "4jHl6jgzZOnS4nGamPZ1Uk",
            "uri": "spotify:track:4jHl6jgzZOnS4nGamPZ1Uk",
            "navn": "Santa Baby",
            "kunstner": "Laufey",
            "billede": "https://i.scdn.co/image/ab67616d0000b273723d44f25c6bcc00bcbdea8f"
        },
        {
            "id": "1LmkdWSxjCV7wKTPsCvYWN",
            "uri": "spotify:track:1LmkdWSxjCV7wKTPsCvYWN",
            "navn": "Winter Wonderland - Spotify Singles Holiday",
            "kunstner": "Laufey",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d16831527ee5c1edd9327b78"
        },
        {
            "id": "709p9UGPAuyImWf1Z3vjRo",
            "uri": "spotify:track:709p9UGPAuyImWf1Z3vjRo",
            "navn": "Let You Break My Heart Again",
            "kunstner": "Laufey, Philharmonia Orchestra",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739457bba66a2daf4456855bb7"
        }
    ],
    "artist:Frank Sinatra": [
        {
            "id": "6syO6UTl8QiiWADJy3Uy2d",
            "uri": "spotify:track:6syO6UTl8QiiWADJy3Uy2d",
            "navn": "Santa Claus Is Coming To Town",
            "kunstner": "Frank Sinatra",
            "billede": "https://i.scdn.co/image/ab67616d0000b273292a3767391b5767f95e708f"
        },
        {
            "id": "2FPfeYlrbSBR8PwCU0zaqq",
            "uri": "spotify:track:2FPfeYlrbSBR8PwCU0zaqq",
            "navn": "Have Yourself A Merry Little Christmas - Remastered 1999",
            "kunstner": "Frank Sinatra",
            "billede": "https://i.scdn.co/image/ab67616d0000b27394fd2e614d0862bdd2592594"
        },
        {
            "id": "4kKdvXD0ez7jp1296JmAts",
            "uri": "spotify:track:4kKdvXD0ez7jp1296JmAts",
            "navn": "Let It Snow! Let It Snow! Let It Snow! (with The B. Swanson Quartet)",
            "kunstner": "Frank Sinatra, B. Swanson Quartet",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739457e3a848ca8bc8270f6057"
        },
        {
            "id": "4HEOgBHRCExyYVeTyrXsnL",
            "uri": "spotify:track:4HEOgBHRCExyYVeTyrXsnL",
            "navn": "Jingle Bells - Remastered 1999",
            "kunstner": "Frank Sinatra",
            "billede": "https://i.scdn.co/image/ab67616d0000b27394fd2e614d0862bdd2592594"
        },
        {
            "id": "5b7OgznPJJr1vHNYGyvxau",
            "uri": "spotify:track:5b7OgznPJJr1vHNYGyvxau",
            "navn": "Fly Me To The Moon (In Other Words)",
            "kunstner": "Frank Sinatra, Count Basie",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cb81eb3c1238c60f2bbfd3b5"
        }
    ],
    "artist:Norah Jones": [
        {
            "id": "1zNXF2svmdlNxfS5XeNUgr",
            "uri": "spotify:track:1zNXF2svmdlNxfS5XeNUgr",
            "navn": "Don't Know Why",
            "kunstner": "Norah Jones",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c648a42b5dad72c8aafceeec"
        },
        {
            "id": "7zkLpY72g6lKQbiHDqri1S",
            "uri": "spotify:track:7zkLpY72g6lKQbiHDqri1S",
            "navn": "Sunrise",
            "kunstner": "Norah Jones",
            "billede": "https://i.scdn.co/image/ab67616d0000b27364026be0e09c1beda2f67c32"
        },
        {
            "id": "1qzHqfvKrZWo6dVHM1dXrj",
            "uri": "spotify:track:1qzHqfvKrZWo6dVHM1dXrj",
            "navn": "Turn Me On",
            "kunstner": "Norah Jones",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c648a42b5dad72c8aafceeec"
        },
        {
            "id": "6jGnykaS6TkWp15utXSAeI",
            "uri": "spotify:track:6jGnykaS6TkWp15utXSAeI",
            "navn": "Come Away With Me",
            "kunstner": "Norah Jones",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c648a42b5dad72c8aafceeec"
        },
        {
            "id": "0AMKZWRgdFfGYYTxiWrwwH",
            "uri": "spotify:track:0AMKZWRgdFfGYYTxiWrwwH",
            "navn": "What Am I To You?",
            "kunstner": "Norah Jones",
            "billede": "https://i.scdn.co/image/ab67616d0000b27364026be0e09c1beda2f67c32"
        }
    ],
    "artist:Ludovico Einaudi": [
        {
            "id": "0rFdP3ZfwsUajBLUuex0Kb",
            "uri": "spotify:track:0rFdP3ZfwsUajBLUuex0Kb",
            "navn": "Einaudi: Una mattina",
            "kunstner": "Ludovico Einaudi, Gautier Capuçon, Jerome Ducros",
            "billede": "https://i.scdn.co/image/ab67616d0000b27330be6b9278a3307d93a884ee"
        },
        {
            "id": "1BncfTJAWxrsxyT9culBrj",
            "uri": "spotify:track:1BncfTJAWxrsxyT9culBrj",
            "navn": "Experience",
            "kunstner": "Ludovico Einaudi, Daniel Hope, I Virtuosi Italiani",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736c8ef0538e04f2e28380dcc5"
        },
        {
            "id": "3weNRklVDqb4Rr5MhKBR3D",
            "uri": "spotify:track:3weNRklVDqb4Rr5MhKBR3D",
            "navn": "Nuvole Bianche",
            "kunstner": "Ludovico Einaudi",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734ea8c5801bfdf5ac90719400"
        },
        {
            "id": "48i1p3R9l9f7zjcHPJysZZ",
            "uri": "spotify:track:48i1p3R9l9f7zjcHPJysZZ",
            "navn": "Wind Song",
            "kunstner": "Ludovico Einaudi",
            "billede": "https://i.scdn.co/image/ab67616d0000b273408d7d006c76db07d50a7459"
        },
        {
            "id": "1ymzdmQYjO3ThdlToYZnTq",
            "uri": "spotify:track:1ymzdmQYjO3ThdlToYZnTq",
            "navn": "Adieux",
            "kunstner": "Ludovico Einaudi",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f6e99bfb3511cd1f84bfa84c"
        }
    ],
    "artist:Hans Zimmer": [
        {
            "id": "6ZFbXIJkuI1dVNWvzJzown",
            "uri": "spotify:track:6ZFbXIJkuI1dVNWvzJzown",
            "navn": "Time",
            "kunstner": "Hans Zimmer",
            "billede": "https://i.scdn.co/image/ab67616d0000b27378f1fb27efad7f6433c89aac"
        },
        {
            "id": "6pWgRkpqVfxnj3WuIcJ7WP",
            "uri": "spotify:track:6pWgRkpqVfxnj3WuIcJ7WP",
            "navn": "Cornfield Chase",
            "kunstner": "Hans Zimmer",
            "billede": "https://i.scdn.co/image/ab67616d0000b27381f04c407e0ec68e3dea6b2c"
        },
        {
            "id": "2fwVnifj9tP17FAtT3Lsq3",
            "uri": "spotify:track:2fwVnifj9tP17FAtT3Lsq3",
            "navn": "Innerbloom XI",
            "kunstner": "RÜFÜS DU SOL, Hans Zimmer",
            "billede": "https://i.scdn.co/image/ab67616d0000b2732f664d25373dd39cfaff4c08"
        },
        {
            "id": "4WmB04GBqS4xPMYN9dHgBw",
            "uri": "spotify:track:4WmB04GBqS4xPMYN9dHgBw",
            "navn": "Day One (Interstellar Theme)",
            "kunstner": "Hans Zimmer",
            "billede": "https://i.scdn.co/image/ab67616d0000b27381f04c407e0ec68e3dea6b2c"
        },
        {
            "id": "0XOynYFi9hQfIXKnTct9A7",
            "uri": "spotify:track:0XOynYFi9hQfIXKnTct9A7",
            "navn": "Click Clack Symphony. (feat. Hans Zimmer)",
            "kunstner": "RAYE, Hans Zimmer",
            "billede": "https://i.scdn.co/image/ab67616d0000b27397c0928704e5a2bd8d4c5b90"
        }
    ],
    "artist:Max Richter": [
        {
            "id": "4qRsmiPUydTKAhD6qkkacl",
            "uri": "spotify:track:4qRsmiPUydTKAhD6qkkacl",
            "navn": "Richter: On the Nature of Daylight",
            "kunstner": "Max Richter, Lorenz Dangel",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739f094dadecc12b41522c53ef"
        },
        {
            "id": "56oReVXIfUO9xkX7pHmEU0",
            "uri": "spotify:track:56oReVXIfUO9xkX7pHmEU0",
            "navn": "On the Nature of Daylight",
            "kunstner": "Max Richter, Louisa Fuller, Natalia Bonner, John Metcalfe, Philip Sheppard, Chris Worsey",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e2821b1458ab996fdf2c47ad"
        },
        {
            "id": "4ukcqr2CrApch1Ddjk1yxk",
            "uri": "spotify:track:4ukcqr2CrApch1Ddjk1yxk",
            "navn": "A Colour Field - Piano Version",
            "kunstner": "Max Richter",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730495972c53476a0a87cd78b6"
        },
        {
            "id": "3LnxvF717DitmrBYboqLdV",
            "uri": "spotify:track:3LnxvF717DitmrBYboqLdV",
            "navn": "Recomposed By Max Richter: Vivaldi, The Four Seasons: Spring 1 - 2012",
            "kunstner": "Max Richter, Daniel Hope, Konzerthaus Kammerorchester Berlin, Andre de Ridder",
            "billede": "https://i.scdn.co/image/ab67616d0000b273811da9a6d5f1ca33f2ba1439"
        },
        {
            "id": "0tYuVSs2DqXhtXT4JzDWSt",
            "uri": "spotify:track:0tYuVSs2DqXhtXT4JzDWSt",
            "navn": "On the Nature of Daylight - Orchestral Version",
            "kunstner": "Max Richter, Lorenz Dangel",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e2821b1458ab996fdf2c47ad"
        }
    ],
    "artist:Yiruma": [
        {
            "id": "2agBDIr9MYDUducQPC1sFU",
            "uri": "spotify:track:2agBDIr9MYDUducQPC1sFU",
            "navn": "River Flows In You",
            "kunstner": "Yiruma",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734bdb66d1335f8571240e755f"
        },
        {
            "id": "7vd1j4IDTU0koES9M8dvBQ",
            "uri": "spotify:track:7vd1j4IDTU0koES9M8dvBQ",
            "navn": "Kiss The Rain",
            "kunstner": "Yiruma",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a9173cdb5fc02e5dafc32a03"
        },
        {
            "id": "3IEl5LLYsvTEQmnxMaxBQa",
            "uri": "spotify:track:3IEl5LLYsvTEQmnxMaxBQa",
            "navn": "River Flows In You",
            "kunstner": "Yiruma",
            "billede": "https://i.scdn.co/image/ab67616d0000b273fdd44a56fa51f6b1519b9401"
        },
        {
            "id": "1eDy2A3euqy3axIdoKgQd5",
            "uri": "spotify:track:1eDy2A3euqy3axIdoKgQd5",
            "navn": "We Contain Multitudes — piano reworks",
            "kunstner": "Yiruma, Ólafur Arnalds",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736d936266ea0bafe8ef16c692"
        },
        {
            "id": "3xr8COed4nPPn6XWZ0iCGr",
            "uri": "spotify:track:3xr8COed4nPPn6XWZ0iCGr",
            "navn": "River Flows in You",
            "kunstner": "Yiruma",
            "billede": "https://i.scdn.co/image/ab67616d0000b273753900acd464d31f3c7e6e4e"
        }
    ],
    "artist:Metallica": [
        {
            "id": "54bm2e3tk8cliUz3VSdCPZ",
            "uri": "spotify:track:54bm2e3tk8cliUz3VSdCPZ",
            "navn": "Master of Puppets (Remastered)",
            "kunstner": "Metallica",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cad4832cb7b5844343278daa"
        },
        {
            "id": "0LAcM6I7ijW4VVW0aytl1t",
            "uri": "spotify:track:0LAcM6I7ijW4VVW0aytl1t",
            "navn": "One (Remastered)",
            "kunstner": "Metallica",
            "billede": "https://i.scdn.co/image/ab67616d0000b273be54746b374358970b5e617a"
        },
        {
            "id": "3VqHuw0wFlIHcIPWkhIbdQ",
            "uri": "spotify:track:3VqHuw0wFlIHcIPWkhIbdQ",
            "navn": "Enter Sandman (Remastered)",
            "kunstner": "Metallica",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731f9edf15e43f4c2f4938b869"
        },
        {
            "id": "2CtemffYhT0DJWcT1XW047",
            "uri": "spotify:track:2CtemffYhT0DJWcT1XW047",
            "navn": "Nothing Else Matters (Remastered)",
            "kunstner": "Metallica",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731f9edf15e43f4c2f4938b869"
        },
        {
            "id": "51YZAJhOwIC5Gg3jMbAmhZ",
            "uri": "spotify:track:51YZAJhOwIC5Gg3jMbAmhZ",
            "navn": "For Whom The Bell Tolls (Remastered)",
            "kunstner": "Metallica",
            "billede": "https://i.scdn.co/image/ab67616d0000b273533fd0b248052d04e6b732c0"
        }
    ],
    "artist:Iron Maiden": [
        {
            "id": "2C3B3dva983HPMojFqWLOp",
            "uri": "spotify:track:2C3B3dva983HPMojFqWLOp",
            "navn": "The Trooper (2015 Remaster)",
            "kunstner": "Iron Maiden",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734940b41e78363e8d6b334f97"
        },
        {
            "id": "2vlFd6wPsR3xvWPCOE0dQt",
            "uri": "spotify:track:2vlFd6wPsR3xvWPCOE0dQt",
            "navn": "Fear of the Dark (2015 Remaster)",
            "kunstner": "Iron Maiden",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731bf5cfb4ddbbd12b4c1297e5"
        },
        {
            "id": "5b1jZ9geGD4boxz24XgGPp",
            "uri": "spotify:track:5b1jZ9geGD4boxz24XgGPp",
            "navn": "Run to the Hills (2015 Remaster)",
            "kunstner": "Iron Maiden",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730910e39b1092e8ec44626aa3"
        },
        {
            "id": "0EG9tDhr5rd931Ebj213nO",
            "uri": "spotify:track:0EG9tDhr5rd931Ebj213nO",
            "navn": "The Number of the Beast (2015 Remaster)",
            "kunstner": "Iron Maiden",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730910e39b1092e8ec44626aa3"
        },
        {
            "id": "2fWk525FzoJKsVD0kF1j9d",
            "uri": "spotify:track:2fWk525FzoJKsVD0kF1j9d",
            "navn": "Hallowed Be Thy Name (2015 Remaster)",
            "kunstner": "Iron Maiden",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730910e39b1092e8ec44626aa3"
        }
    ],
    "artist:Slipknot": [
        {
            "id": "61mWefnWQOLf90gepjOCb3",
            "uri": "spotify:track:61mWefnWQOLf90gepjOCb3",
            "navn": "Duality",
            "kunstner": "Slipknot",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736b3463e7160d333ada4b175a"
        },
        {
            "id": "3RAFcUBrCNaboRXoP3S5t1",
            "uri": "spotify:track:3RAFcUBrCNaboRXoP3S5t1",
            "navn": "Psychosocial",
            "kunstner": "Slipknot",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e7fbc0883149094912559f2c"
        },
        {
            "id": "5hheGdf1cb4rK0FNiedCfK",
            "uri": "spotify:track:5hheGdf1cb4rK0FNiedCfK",
            "navn": "The Devil in I",
            "kunstner": "Slipknot",
            "billede": "https://i.scdn.co/image/ab67616d0000b273eed722040c6810f7a7da93ea"
        },
        {
            "id": "15DLl1r2zi07Ssq5RT1yT0",
            "uri": "spotify:track:15DLl1r2zi07Ssq5RT1yT0",
            "navn": "Wait and Bleed",
            "kunstner": "Slipknot",
            "billede": "https://i.scdn.co/image/ab67616d0000b27381e0d9617e70d75e7ae11fa6"
        },
        {
            "id": "6wqJeItl3Vc3az4ZicSQAB",
            "uri": "spotify:track:6wqJeItl3Vc3az4ZicSQAB",
            "navn": "Before I Forget",
            "kunstner": "Slipknot",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736b3463e7160d333ada4b175a"
        }
    ],
    "artist:System Of A Down": [
        {
            "id": "4e9eGQYsOiBcftrWXwsVco",
            "uri": "spotify:track:4e9eGQYsOiBcftrWXwsVco",
            "navn": "Aerials",
            "kunstner": "System Of A Down",
            "billede": "https://i.scdn.co/image/ab67616d0000b27307bc7d2a745636c356b4d0aa"
        },
        {
            "id": "2DlHlPMa4M17kufBvI2lEN",
            "uri": "spotify:track:2DlHlPMa4M17kufBvI2lEN",
            "navn": "Chop Suey!",
            "kunstner": "System Of A Down",
            "billede": "https://i.scdn.co/image/ab67616d0000b27307bc7d2a745636c356b4d0aa"
        },
        {
            "id": "1VNWaY3uNfoeWqb5U8x2QX",
            "uri": "spotify:track:1VNWaY3uNfoeWqb5U8x2QX",
            "navn": "Lonely Day",
            "kunstner": "System Of A Down",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f5e7b2e5adaa87430a3eccff"
        },
        {
            "id": "0EYOdF5FCkgOJJla8DI2Md",
            "uri": "spotify:track:0EYOdF5FCkgOJJla8DI2Md",
            "navn": "B.Y.O.B.",
            "kunstner": "System Of A Down",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c65f8d04502eeddbdd61fa71"
        },
        {
            "id": "0snQkGI5qnAmohLE7jTsTn",
            "uri": "spotify:track:0snQkGI5qnAmohLE7jTsTn",
            "navn": "Toxicity",
            "kunstner": "System Of A Down",
            "billede": "https://i.scdn.co/image/ab67616d0000b27307bc7d2a745636c356b4d0aa"
        }
    ],
    "artist:Morgan Wallen": [
        {
            "id": "5qGziX9216V8hKJjGg8RtH",
            "uri": "spotify:track:5qGziX9216V8hKJjGg8RtH",
            "navn": "Last Thing You Need (from GTAVI: The Album)",
            "kunstner": "Morgan Wallen, Grand Theft Auto VI",
            "billede": "https://i.scdn.co/image/ab67616d0000b273322b8ded39dc108536090089"
        },
        {
            "id": "3xwMjQriBVW0OGEvNKo9c0",
            "uri": "spotify:track:3xwMjQriBVW0OGEvNKo9c0",
            "navn": "Been By Now",
            "kunstner": "Morgan Wallen",
            "billede": "https://i.scdn.co/image/ab67616d0000b273349f6c0133abbfca063891c1"
        },
        {
            "id": "7AeM1BGYM7emrqmQn1PuWv",
            "uri": "spotify:track:7AeM1BGYM7emrqmQn1PuWv",
            "navn": "I'm The Problem",
            "kunstner": "Morgan Wallen",
            "billede": "https://i.scdn.co/image/ab67616d0000b27335ea219ce47813b5e2dc3745"
        },
        {
            "id": "5IZXB5IKAD2qlvTPJYDCFB",
            "uri": "spotify:track:5IZXB5IKAD2qlvTPJYDCFB",
            "navn": "I Had Some Help (Feat. Morgan Wallen)",
            "kunstner": "Post Malone, Morgan Wallen",
            "billede": "https://i.scdn.co/image/ab67616d0000b27388208159b1b3c69eefdeb2e0"
        },
        {
            "id": "4gfrYDtaRmp6HPvN80V2ob",
            "uri": "spotify:track:4gfrYDtaRmp6HPvN80V2ob",
            "navn": "I Got Better",
            "kunstner": "Morgan Wallen",
            "billede": "https://i.scdn.co/image/ab67616d0000b27335ea219ce47813b5e2dc3745"
        }
    ],
    "artist:Zach Bryan": [
        {
            "id": "4EVSMqqVEehvyyOBmjNTlA",
            "uri": "spotify:track:4EVSMqqVEehvyyOBmjNTlA",
            "navn": "Lies (feat. Lana Del Rey)",
            "kunstner": "Zach Bryan, Lana Del Rey",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736c6962d2073c0378348cac37"
        },
        {
            "id": "3WMj8moIAXJhHsyLaqIIHI",
            "uri": "spotify:track:3WMj8moIAXJhHsyLaqIIHI",
            "navn": "Something in the Orange",
            "kunstner": "Zach Bryan",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e772398dc2edb9fc416b9cd1"
        },
        {
            "id": "4ZJ4vzLQekI0WntDbanNC7",
            "uri": "spotify:track:4ZJ4vzLQekI0WntDbanNC7",
            "navn": "Pink Skies",
            "kunstner": "Zach Bryan",
            "billede": "https://i.scdn.co/image/ab67616d0000b27336fbdbea696df93933bafdb8"
        },
        {
            "id": "4KULAymBBJcPRpk1yO4dOG",
            "uri": "spotify:track:4KULAymBBJcPRpk1yO4dOG",
            "navn": "I Remember Everything (feat. Kacey Musgraves)",
            "kunstner": "Zach Bryan, Kacey Musgraves",
            "billede": "https://i.scdn.co/image/ab67616d0000b2733bd1de7368f5f1efd1d787b3"
        },
        {
            "id": "1mzJsnHWXIthrJQKwe8Yci",
            "uri": "spotify:track:1mzJsnHWXIthrJQKwe8Yci",
            "navn": "Lodi When",
            "kunstner": "Zach Bryan",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ba70a696fe52aadc49d9d63b"
        }
    ],
    "artist:Luke Combs": [
        {
            "id": "1Lo0QY9cvc8sUB2vnIOxDT",
            "uri": "spotify:track:1Lo0QY9cvc8sUB2vnIOxDT",
            "navn": "Fast Car",
            "kunstner": "Luke Combs",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734f279906df8721c0534c0245"
        },
        {
            "id": "2rxQMGVafnNaRaXlRMWPde",
            "uri": "spotify:track:2rxQMGVafnNaRaXlRMWPde",
            "navn": "Beautiful Crazy",
            "kunstner": "Luke Combs",
            "billede": "https://i.scdn.co/image/ab67616d0000b273493d0a872c97a661b9606e62"
        },
        {
            "id": "0eBFgRxyVSeuT4iyrbukdn",
            "uri": "spotify:track:0eBFgRxyVSeuT4iyrbukdn",
            "navn": "Where the Wild Things Are",
            "kunstner": "Luke Combs",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734f279906df8721c0534c0245"
        },
        {
            "id": "6xHI9KjUjYT0FPtGO8Mxa1",
            "uri": "spotify:track:6xHI9KjUjYT0FPtGO8Mxa1",
            "navn": "Hurricane",
            "kunstner": "Luke Combs",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a456620e42fb68e8976c91b5"
        },
        {
            "id": "1mMLMZYXkMueg65jRRWG1l",
            "uri": "spotify:track:1mMLMZYXkMueg65jRRWG1l",
            "navn": "When It Rains It Pours",
            "kunstner": "Luke Combs",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a456620e42fb68e8976c91b5"
        }
    ],
    "artist:Dolly Parton": [
        {
            "id": "0uTVChzibEWKrXojPaJ9y1",
            "uri": "spotify:track:0uTVChzibEWKrXojPaJ9y1",
            "navn": "Hard Candy Christmas",
            "kunstner": "Dolly Parton",
            "billede": "https://i.scdn.co/image/ab67616d0000b2737b38f229912151ab149f7930"
        },
        {
            "id": "2SpEHTbUuebeLkgs9QB7Ue",
            "uri": "spotify:track:2SpEHTbUuebeLkgs9QB7Ue",
            "navn": "Jolene",
            "kunstner": "Dolly Parton",
            "billede": "https://i.scdn.co/image/ab67616d0000b273220f3b1f40e3276662155f16"
        },
        {
            "id": "4w3tQBXhn5345eUXDGBWZG",
            "uri": "spotify:track:4w3tQBXhn5345eUXDGBWZG",
            "navn": "9 to 5",
            "kunstner": "Dolly Parton",
            "billede": "https://i.scdn.co/image/ab67616d0000b27349cb2d53994caada391cf39e"
        },
        {
            "id": "6dnco8haegnJYtylV26cBq",
            "uri": "spotify:track:6dnco8haegnJYtylV26cBq",
            "navn": "Islands In the Stream",
            "kunstner": "Dolly Parton, Kenny Rogers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f4b9ecd2ef53484ca3206f82"
        },
        {
            "id": "5fdhThPDe6jQQDqCyWrdAn",
            "uri": "spotify:track:5fdhThPDe6jQQDqCyWrdAn",
            "navn": "Jolene",
            "kunstner": "Dolly Parton",
            "billede": "https://i.scdn.co/image/ab67616d0000b27314021e9ab9da5813bc6791cb"
        }
    ],
    "artist:Arctic Monkeys": [
        {
            "id": "5XeFesFbtLpXzIVDNQP22n",
            "uri": "spotify:track:5XeFesFbtLpXzIVDNQP22n",
            "navn": "I Wanna Be Yours",
            "kunstner": "Arctic Monkeys",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734ae1c4c5c45aabe565499163"
        },
        {
            "id": "5FVd6KXrgO9B3JPmC8OPst",
            "uri": "spotify:track:5FVd6KXrgO9B3JPmC8OPst",
            "navn": "Do I Wanna Know?",
            "kunstner": "Arctic Monkeys",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734ae1c4c5c45aabe565499163"
        },
        {
            "id": "5TTGoX70AFrTvuEtqHK37S",
            "uri": "spotify:track:5TTGoX70AFrTvuEtqHK37S",
            "navn": "No. 1 Party Anthem",
            "kunstner": "Arctic Monkeys",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734ae1c4c5c45aabe565499163"
        },
        {
            "id": "58ge6dfP91o9oXMzq3XkIS",
            "uri": "spotify:track:58ge6dfP91o9oXMzq3XkIS",
            "navn": "505",
            "kunstner": "Arctic Monkeys",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730c8ac83035e9588e8ad34b90"
        },
        {
            "id": "086myS9r57YsLbJpU0TgK9",
            "uri": "spotify:track:086myS9r57YsLbJpU0TgK9",
            "navn": "Why'd You Only Call Me When You're High?",
            "kunstner": "Arctic Monkeys",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734ae1c4c5c45aabe565499163"
        }
    ],
    "artist:The Marías": [
        {
            "id": "3siwsiaEoU4Kuuc9WKMUy5",
            "uri": "spotify:track:3siwsiaEoU4Kuuc9WKMUy5",
            "navn": "No One Noticed",
            "kunstner": "The Marías",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738aa339341a0b0c813909c831"
        },
        {
            "id": "0InIeZW4P6VO7dUGRM4AKH",
            "uri": "spotify:track:0InIeZW4P6VO7dUGRM4AKH",
            "navn": "Sienna",
            "kunstner": "The Marías",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738aa339341a0b0c813909c831"
        },
        {
            "id": "4E0P1xs3JNmsNr5c5nFTZJ",
            "uri": "spotify:track:4E0P1xs3JNmsNr5c5nFTZJ",
            "navn": "Back To Me",
            "kunstner": "The Marías",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a66ab2cbaebcc84ddd45a078"
        },
        {
            "id": "0qWoOHqTirzo59FQ9eoECH",
            "uri": "spotify:track:0qWoOHqTirzo59FQ9eoECH",
            "navn": "All I Did Was Dream of You (feat. The Marías)",
            "kunstner": "beabadoobee, The Marías",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e0cd9495603ed7f6b4867494"
        },
        {
            "id": "1ShRHPAiiIrh0arZbSFmx1",
            "uri": "spotify:track:1ShRHPAiiIrh0arZbSFmx1",
            "navn": "Heavy",
            "kunstner": "The Marías",
            "billede": "https://i.scdn.co/image/ab67616d0000b273657d6776f64aa731c8d1748b"
        }
    ],
    "artist:Tame Impala": [
        {
            "id": "4HCOHRCSQelz2GPX8iTamO",
            "uri": "spotify:track:4HCOHRCSQelz2GPX8iTamO",
            "navn": "Flower In A Hurricane (feat. Tame Impala, SZA, King Gizzard & the Lizard Wizard) [From GTAVI: Original Score]",
            "kunstner": "Justice, Tame Impala, SZA, Grand Theft Auto VI, King Gizzard & The Lizard Wizard",
            "billede": "https://i.scdn.co/image/ab67616d0000b2734c4af9f49f2c276dca687ced"
        },
        {
            "id": "7bxaFZ1O3cHkgLKMsdC3xR",
            "uri": "spotify:track:7bxaFZ1O3cHkgLKMsdC3xR",
            "navn": "Loser",
            "kunstner": "Tame Impala",
            "billede": "https://i.scdn.co/image/ab67616d0000b273208500450dcd0fd294d7bd3b"
        },
        {
            "id": "5yvVYFDUpbnjcnRBgjwTzM",
            "uri": "spotify:track:5yvVYFDUpbnjcnRBgjwTzM",
            "navn": "Dracula (with JENNIE)",
            "kunstner": "Tame Impala, JENNIE",
            "billede": "https://i.scdn.co/image/ab67616d0000b273c7c031ce9d06b131f8563676"
        },
        {
            "id": "5hM5arv9KDbCHS0k9uqwjr",
            "uri": "spotify:track:5hM5arv9KDbCHS0k9uqwjr",
            "navn": "Borderline",
            "kunstner": "Tame Impala",
            "billede": "https://i.scdn.co/image/ab67616d0000b27358267bd34420a00d5cf83a49"
        },
        {
            "id": "6K4t31amVTZDgR3sKmwUJJ",
            "uri": "spotify:track:6K4t31amVTZDgR3sKmwUJJ",
            "navn": "The Less I Know The Better",
            "kunstner": "Tame Impala",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739e1cfc756886ac782e363d79"
        }
    ],
    "artist:Mac DeMarco": [
        {
            "id": "7EAMXbLcL0qXmciM5SwMh2",
            "uri": "spotify:track:7EAMXbLcL0qXmciM5SwMh2",
            "navn": "Heart To Heart",
            "kunstner": "Mac DeMarco",
            "billede": "https://i.scdn.co/image/ab67616d0000b27380a3f8161e8b731baa4d33fa"
        },
        {
            "id": "0WiMJIxYYEex2AqhRqzV3u",
            "uri": "spotify:track:0WiMJIxYYEex2AqhRqzV3u",
            "navn": "For the First Time",
            "kunstner": "Mac DeMarco",
            "billede": "https://i.scdn.co/image/ab67616d0000b2733f7561fb0914fb1f5f101f0a"
        },
        {
            "id": "38tfi9dtBQQ5Wyt7EL0G3z",
            "uri": "spotify:track:38tfi9dtBQQ5Wyt7EL0G3z",
            "navn": "My Kind of Woman",
            "kunstner": "Mac DeMarco",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ecfde7feaa212a1b60a197a1"
        },
        {
            "id": "1Snko28yJOihcRVXs9dAo9",
            "uri": "spotify:track:1Snko28yJOihcRVXs9dAo9",
            "navn": "Chamber Of Reflection",
            "kunstner": "Mac DeMarco",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738b221f2ccf777ae0d4b0db50"
        },
        {
            "id": "3J31Ng3dKKJ6sEHDtV9hSp",
            "uri": "spotify:track:3J31Ng3dKKJ6sEHDtV9hSp",
            "navn": "No Other Heart",
            "kunstner": "Mac DeMarco",
            "billede": "https://i.scdn.co/image/ab67616d0000b27363bb237154c47c65da7f63c2"
        }
    ],
    "artist:Bob Marley": [
        {
            "id": "6JRLFiX9NJSoRRKxowlBYr",
            "uri": "spotify:track:6JRLFiX9NJSoRRKxowlBYr",
            "navn": "Is This Love",
            "kunstner": "Bob Marley & The Wailers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273387799441ba867649dfbb702"
        },
        {
            "id": "5O4erNlJ74PIF6kGol1ZrC",
            "uri": "spotify:track:5O4erNlJ74PIF6kGol1ZrC",
            "navn": "Could You Be Loved",
            "kunstner": "Bob Marley & The Wailers",
            "billede": "https://i.scdn.co/image/ab67616d0000b2731c40418d1c37d727e8e91b04"
        },
        {
            "id": "7yFvSYKk3g5g8e7Ffl16ws",
            "uri": "spotify:track:7yFvSYKk3g5g8e7Ffl16ws",
            "navn": "Three Little Birds",
            "kunstner": "Bob Marley & The Wailers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d7f3e4d143c198d3542a775d"
        },
        {
            "id": "3GIChxHmuLmBm5PTNZGDtj",
            "uri": "spotify:track:3GIChxHmuLmBm5PTNZGDtj",
            "navn": "Jamming",
            "kunstner": "Bob Marley & The Wailers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d7f3e4d143c198d3542a775d"
        },
        {
            "id": "7oNgPClUYdscWWHa5PF1gT",
            "uri": "spotify:track:7oNgPClUYdscWWHa5PF1gT",
            "navn": "One Love / People Get Ready",
            "kunstner": "Bob Marley & The Wailers",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d7f3e4d143c198d3542a775d"
        }
    ],
    "artist:Sean Paul": [
        {
            "id": "48QmG1dfvMuYLxMPt7KSRA",
            "uri": "spotify:track:48QmG1dfvMuYLxMPt7KSRA",
            "navn": "No Lie",
            "kunstner": "Sean Paul, Dua Lipa",
            "billede": "https://i.scdn.co/image/ab67616d0000b2732d564195ed3dd7b70d64862c"
        },
        {
            "id": "5nEdwtSv0qqeE0l4o1lR4q",
            "uri": "spotify:track:5nEdwtSv0qqeE0l4o1lR4q",
            "navn": "(When You Gonna) Give It Up to Me - Radio Version",
            "kunstner": "Sean Paul, Keyshia Cole",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a539563b3d77bd3ba17d016e"
        },
        {
            "id": "6bK9BH9Ts8Gj5JFvnQkzak",
            "uri": "spotify:track:6bK9BH9Ts8Gj5JFvnQkzak",
            "navn": "Get Busy",
            "kunstner": "Sean Paul",
            "billede": "https://i.scdn.co/image/ab67616d0000b273aff07e9d665b0029f5917bd1"
        },
        {
            "id": "0k2GOhqsrxDTAbFFSdNJjT",
            "uri": "spotify:track:0k2GOhqsrxDTAbFFSdNJjT",
            "navn": "Temperature",
            "kunstner": "Sean Paul",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a0f1cbcd1e54102e61d041c2"
        },
        {
            "id": "2ONIJ40u0Attbm3miIIpNO",
            "uri": "spotify:track:2ONIJ40u0Attbm3miIIpNO",
            "navn": "Cheap Thrills (feat. Sean Paul)",
            "kunstner": "Sia, Sean Paul",
            "billede": "https://i.scdn.co/image/ab67616d0000b27309fc2936525fc269032451c9"
        }
    ],
    "artist:Shaggy": [
        {
            "id": "7FDV5ELOJHCGLe52AnttEd",
            "uri": "spotify:track:7FDV5ELOJHCGLe52AnttEd",
            "navn": "Angel",
            "kunstner": "Shaggy, Rayvon",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739449f9491c364d28a9668e17"
        },
        {
            "id": "3WkibOpDF7cQ5xntM1epyf",
            "uri": "spotify:track:3WkibOpDF7cQ5xntM1epyf",
            "navn": "It Wasn't Me",
            "kunstner": "Shaggy, Rik Rok",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739449f9491c364d28a9668e17"
        },
        {
            "id": "4fxF8ljwryMZX5c9EKrLFE",
            "uri": "spotify:track:4fxF8ljwryMZX5c9EKrLFE",
            "navn": "Boombastic",
            "kunstner": "Shaggy",
            "billede": "https://i.scdn.co/image/ab67616d0000b27311394cad51642144dc4014b3"
        },
        {
            "id": "4u8IPU322yG7mNrqv89GGL",
            "uri": "spotify:track:4u8IPU322yG7mNrqv89GGL",
            "navn": "Hey Sexy Lady",
            "kunstner": "Shaggy, Brian & Tony Gold",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739791e400bf42ca4130a11ae9"
        },
        {
            "id": "58dGRQrNmAJeRMFuguUbvD",
            "uri": "spotify:track:58dGRQrNmAJeRMFuguUbvD",
            "navn": "Go Down Deh (feat. Sean Paul & Shaggy)",
            "kunstner": "Spice, Sean Paul, Shaggy",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736973778faf706beaab76609c"
        }
    ],
    "artist:UB40": [
        {
            "id": "3e7yziCpnpx2ujgvXqSLzp",
            "uri": "spotify:track:3e7yziCpnpx2ujgvXqSLzp",
            "navn": "Kingston Town",
            "kunstner": "UB40",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738949d9805df054b4bc9cd563"
        },
        {
            "id": "4uOKFydzAejjSFqYbv1XPt",
            "uri": "spotify:track:4uOKFydzAejjSFqYbv1XPt",
            "navn": "Red Red Wine",
            "kunstner": "UB40",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f1dd69d7399290cc25324706"
        },
        {
            "id": "6ozp716QFraV8OrewK6ln4",
            "uri": "spotify:track:6ozp716QFraV8OrewK6ln4",
            "navn": "The Way You Do The Things You Do",
            "kunstner": "UB40",
            "billede": "https://i.scdn.co/image/ab67616d0000b2738949d9805df054b4bc9cd563"
        },
        {
            "id": "7ojJ4XvqBhBcteM0zjMebT",
            "uri": "spotify:track:7ojJ4XvqBhBcteM0zjMebT",
            "navn": "(I Can't Help) Falling In Love With You",
            "kunstner": "UB40",
            "billede": "https://i.scdn.co/image/ab67616d0000b2732dc219f646be779b0e43a36b"
        },
        {
            "id": "1tOE1dIyIjsfLJWiQ4ZRJW",
            "uri": "spotify:track:1tOE1dIyIjsfLJWiQ4ZRJW",
            "navn": "Red Red Wine",
            "kunstner": "UB40",
            "billede": "https://i.scdn.co/image/ab67616d0000b273dfeb2eb5f36d7879dec30874"
        }
    ],
    "artist:Amy Winehouse": [
        {
            "id": "30FURVTCpbKyykjSEQzGkH",
            "uri": "spotify:track:30FURVTCpbKyykjSEQzGkH",
            "navn": "Back To Black",
            "kunstner": "Amy Winehouse",
            "billede": "https://i.scdn.co/image/ab67616d0000b273dc65d5638a3de4a0bdf3c05f"
        },
        {
            "id": "6kopmMZiyLmw7h66uXcXR7",
            "uri": "spotify:track:6kopmMZiyLmw7h66uXcXR7",
            "navn": "Valerie (feat. Amy Winehouse) - Version Revisited",
            "kunstner": "Mark Ronson, Amy Winehouse",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736a5beb0500ad6e3b0f7aea22"
        },
        {
            "id": "4zQuwW24dweWcaX0fEJkP2",
            "uri": "spotify:track:4zQuwW24dweWcaX0fEJkP2",
            "navn": "You Know I'm No Good",
            "kunstner": "Amy Winehouse",
            "billede": "https://i.scdn.co/image/ab67616d0000b273dc65d5638a3de4a0bdf3c05f"
        },
        {
            "id": "6yLX8QnxlnEqZfs3YKCfjF",
            "uri": "spotify:track:6yLX8QnxlnEqZfs3YKCfjF",
            "navn": "Tears Dry On Their Own",
            "kunstner": "Amy Winehouse",
            "billede": "https://i.scdn.co/image/ab67616d0000b273dc65d5638a3de4a0bdf3c05f"
        },
        {
            "id": "5it9RIRXDwiLpJKdce6Z7e",
            "uri": "spotify:track:5it9RIRXDwiLpJKdce6Z7e",
            "navn": "Valerie - BBC Radio 1 Live Lounge",
            "kunstner": "Amy Winehouse",
            "billede": "https://i.scdn.co/image/ab67616d0000b273bd8d74b33f8be9a6fef39e54"
        }
    ],
    "artist:Olivia Dean": [
        {
            "id": "1qbmS6ep2hbBRaEZFpn7BX",
            "uri": "spotify:track:1qbmS6ep2hbBRaEZFpn7BX",
            "navn": "Man I Need",
            "kunstner": "Olivia Dean",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e3d69e17dde129037a1f09e2"
        },
        {
            "id": "6sGIMrtIzQjdzNndVxe397",
            "uri": "spotify:track:6sGIMrtIzQjdzNndVxe397",
            "navn": "So Easy (To Fall In Love)",
            "kunstner": "Olivia Dean",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739a336bfb6d40bbd90a507417"
        },
        {
            "id": "312z6PZ8wwREck8613PkJk",
            "uri": "spotify:track:312z6PZ8wwREck8613PkJk",
            "navn": "A Couple Minutes",
            "kunstner": "Olivia Dean",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739a336bfb6d40bbd90a507417"
        },
        {
            "id": "7gKxCvTDWwV9wBhdeBbr3l",
            "uri": "spotify:track:7gKxCvTDWwV9wBhdeBbr3l",
            "navn": "Nice To Each Other",
            "kunstner": "Olivia Dean",
            "billede": "https://i.scdn.co/image/ab67616d0000b273a9e75099d7065c71cc7ede72"
        },
        {
            "id": "0MUXBhPUDF8or0kfQ0EHwV",
            "uri": "spotify:track:0MUXBhPUDF8or0kfQ0EHwV",
            "navn": "Rein Me In (with Olivia Dean)",
            "kunstner": "Sam Fender, Olivia Dean",
            "billede": "https://i.scdn.co/image/ab67616d0000b27370722c52a53ef4a56f0c2eb0"
        }
    ],
    "artist:Marvin Gaye": [
        {
            "id": "7vpkmzisaB8R47XlxyTcfs",
            "uri": "spotify:track:7vpkmzisaB8R47XlxyTcfs",
            "navn": "Distant Lover",
            "kunstner": "Marvin Gaye",
            "billede": "https://i.scdn.co/image/ab67616d0000b273e5833ee02b2b4f0e8fd539d2"
        },
        {
            "id": "7tqhbajSfrz2F7E1Z75ASX",
            "uri": "spotify:track:7tqhbajSfrz2F7E1Z75ASX",
            "navn": "Ain't No Mountain High Enough",
            "kunstner": "Marvin Gaye, Tammi Terrell",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739173e50e99bdea2400222f02"
        },
        {
            "id": "4Yu2vdSKkFrBM5agrx5XRN",
            "uri": "spotify:track:4Yu2vdSKkFrBM5agrx5XRN",
            "navn": "Distant Lover",
            "kunstner": "Marvin Gaye",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f8f0a26e4100c490bc384003"
        },
        {
            "id": "1tqT6DhmsrtQgyCKUwotiw",
            "uri": "spotify:track:1tqT6DhmsrtQgyCKUwotiw",
            "navn": "I Heard It Through The Grapevine",
            "kunstner": "Marvin Gaye",
            "billede": "https://i.scdn.co/image/ab67616d0000b273aff6573c5110e0732fbab3d8"
        },
        {
            "id": "3Um9toULmYFGCpvaIPFw7l",
            "uri": "spotify:track:3Um9toULmYFGCpvaIPFw7l",
            "navn": "What's Going On",
            "kunstner": "Marvin Gaye",
            "billede": "https://i.scdn.co/image/ab67616d0000b273b36949bee43217351961ffbc"
        }
    ],
    "artist:Aretha Franklin": [
        {
            "id": "7s25THrKz86DM225dOYwnr",
            "uri": "spotify:track:7s25THrKz86DM225dOYwnr",
            "navn": "Respect",
            "kunstner": "Aretha Franklin",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736aa9314b7ddfbd8f036ba3ac"
        },
        {
            "id": "5K09WxKdlkroDyEVyOSySy",
            "uri": "spotify:track:5K09WxKdlkroDyEVyOSySy",
            "navn": "(You Make Me Feel Like) A Natural Woman",
            "kunstner": "Aretha Franklin",
            "billede": "https://i.scdn.co/image/ab67616d0000b2739e5af96086574b76499dcf70"
        },
        {
            "id": "3NfxSdJnVdon1axzloJgba",
            "uri": "spotify:track:3NfxSdJnVdon1axzloJgba",
            "navn": "I Say a Little Prayer",
            "kunstner": "Aretha Franklin",
            "billede": "https://i.scdn.co/image/ab67616d0000b27346c31f64babcbfca6e061b6b"
        },
        {
            "id": "0pREa7wztg2NJl8eUzBmvP",
            "uri": "spotify:track:0pREa7wztg2NJl8eUzBmvP",
            "navn": "I Say a Little Prayer - 2021 Remaster",
            "kunstner": "Aretha Franklin",
            "billede": "https://i.scdn.co/image/ab67616d0000b273eac6b999cde838c810943737"
        },
        {
            "id": "4hlWhfW8qEuvFaWfs9k6cB",
            "uri": "spotify:track:4hlWhfW8qEuvFaWfs9k6cB",
            "navn": "The Christmas Song (Chestnuts Roasting on an Open Fire)",
            "kunstner": "Aretha Franklin",
            "billede": "https://i.scdn.co/image/ab67616d0000b273abfd2d61da52cb0916ee91ad"
        }
    ],
    "artist:Green Day": [
        {
            "id": "1nLnpLXvl68RZCSjfkyiaa",
            "uri": "spotify:track:1nLnpLXvl68RZCSjfkyiaa",
            "navn": "Brain Stew",
            "kunstner": "Green Day",
            "billede": "https://i.scdn.co/image/ab67616d0000b273ac9a652335cf34de9a65292a"
        },
        {
            "id": "6L89mwZXSOwYl76YXfX13s",
            "uri": "spotify:track:6L89mwZXSOwYl76YXfX13s",
            "navn": "Basket Case",
            "kunstner": "Green Day",
            "billede": "https://i.scdn.co/image/ab67616d0000b273db89b08034de626ebee6823d"
        },
        {
            "id": "6nTiIhLmQ3FWhvrGafw2zj",
            "uri": "spotify:track:6nTiIhLmQ3FWhvrGafw2zj",
            "navn": "American Idiot",
            "kunstner": "Green Day",
            "billede": "https://i.scdn.co/image/ab67616d0000b27308a1b1e0674086d3f1995e1b"
        },
        {
            "id": "0lvhEsN1zkMzfp2M1o17yy",
            "uri": "spotify:track:0lvhEsN1zkMzfp2M1o17yy",
            "navn": "Holiday",
            "kunstner": "Green Day",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730436e7b2f1dc434862bb8354"
        },
        {
            "id": "2N3U8uTYhjX2KwGT0pf5x0",
            "uri": "spotify:track:2N3U8uTYhjX2KwGT0pf5x0",
            "navn": "Everyday (feat. Rod Stewart, Miguel & Mark Ronson)",
            "kunstner": "A$AP Rocky, Rod Stewart, Miguel, Mark Ronson",
            "billede": "https://i.scdn.co/image/ab67616d0000b27349efdc44d0733042f8b99d57"
        }
    ],
    "artist:blink-182": [
        {
            "id": "2m1hi0nfMR9vdGC8UcrnwU",
            "uri": "spotify:track:2m1hi0nfMR9vdGC8UcrnwU",
            "navn": "All The Small Things",
            "kunstner": "blink-182",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736da502e35a7a3e48de2b0f74"
        },
        {
            "id": "4LJhJ6DQS7NwE7UKtvcM52",
            "uri": "spotify:track:4LJhJ6DQS7NwE7UKtvcM52",
            "navn": "What's My Age Again?",
            "kunstner": "blink-182",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736da502e35a7a3e48de2b0f74"
        },
        {
            "id": "1fJFuvU2ldmeAm5nFIHcPP",
            "uri": "spotify:track:1fJFuvU2ldmeAm5nFIHcPP",
            "navn": "First Date",
            "kunstner": "blink-182",
            "billede": "https://i.scdn.co/image/ab67616d0000b273d9d27e5b56e2b983e54dba64"
        },
        {
            "id": "6xpDh0dXrkVp0Po1qrHUd8",
            "uri": "spotify:track:6xpDh0dXrkVp0Po1qrHUd8",
            "navn": "Adam's Song",
            "kunstner": "blink-182",
            "billede": "https://i.scdn.co/image/ab67616d0000b2736da502e35a7a3e48de2b0f74"
        },
        {
            "id": "1oTo3ijRbaDAtrjJrGAPSw",
            "uri": "spotify:track:1oTo3ijRbaDAtrjJrGAPSw",
            "navn": "I Miss You",
            "kunstner": "blink-182",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730a4ae12eb3a9fb7e3815001c"
        }
    ],
    "artist:The Offspring": [
        {
            "id": "4EchqUKQ3qAQuRNKmeIpnf",
            "uri": "spotify:track:4EchqUKQ3qAQuRNKmeIpnf",
            "navn": "The Kids Aren't Alright",
            "kunstner": "The Offspring",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cbd2ee7dff77bfb2b5f0af52"
        },
        {
            "id": "1FkoVC85Ds3mFoK0fVqEqP",
            "uri": "spotify:track:1FkoVC85Ds3mFoK0fVqEqP",
            "navn": "Self Esteem",
            "kunstner": "The Offspring",
            "billede": "https://i.scdn.co/image/ab67616d0000b2730158cbde70672dd821972907"
        },
        {
            "id": "6TfBA04WJ3X1d1wXhaCFVT",
            "uri": "spotify:track:6TfBA04WJ3X1d1wXhaCFVT",
            "navn": "You're Gonna Go Far, Kid",
            "kunstner": "The Offspring",
            "billede": "https://i.scdn.co/image/ab67616d0000b273890ce61533a89e00ce593fcb"
        },
        {
            "id": "0sNKiz82ATCvT3f3XVVUUj",
            "uri": "spotify:track:0sNKiz82ATCvT3f3XVVUUj",
            "navn": "Why Don't You Get A Job",
            "kunstner": "The Offspring",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cbd2ee7dff77bfb2b5f0af52"
        },
        {
            "id": "3SFXsFpeGmBTtQvKiwYMDA",
            "uri": "spotify:track:3SFXsFpeGmBTtQvKiwYMDA",
            "navn": "Pretty Fly (For A White Guy)",
            "kunstner": "The Offspring",
            "billede": "https://i.scdn.co/image/ab67616d0000b273cbd2ee7dff77bfb2b5f0af52"
        }
    ],
    "artist:Ramones": [
        {
            "id": "4KcH1ZRV2W1q7Flq0QqC76",
            "uri": "spotify:track:4KcH1ZRV2W1q7Flq0QqC76",
            "navn": "Blitzkrieg Bop - 2016 Remaster",
            "kunstner": "Ramones",
            "billede": "https://i.scdn.co/image/ab67616d0000b273db687db0afb257abdee10816"
        },
        {
            "id": "2PN0JeaGtkHrlcmwZFWzBM",
            "uri": "spotify:track:2PN0JeaGtkHrlcmwZFWzBM",
            "navn": "Pet Sematary",
            "kunstner": "Ramones",
            "billede": "https://i.scdn.co/image/ab67616d0000b273b98bdcd9c8833b6720e48262"
        },
        {
            "id": "5NoQvINZLBV1wMYPdNmReL",
            "uri": "spotify:track:5NoQvINZLBV1wMYPdNmReL",
            "navn": "I Wanna Be Sedated",
            "kunstner": "Ramones",
            "billede": "https://i.scdn.co/image/ab67616d0000b273072ee11a51e23f861c54cef9"
        },
        {
            "id": "2j3PFZXmenUxgjjBUIod7F",
            "uri": "spotify:track:2j3PFZXmenUxgjjBUIod7F",
            "navn": "Bonzo Goes to Bitburg",
            "kunstner": "Ramones",
            "billede": "https://i.scdn.co/image/ab67616d0000b27372c36fca6fa56629602f931c"
        },
        {
            "id": "0zBTwK5iDjCqniTJCwjGv8",
            "uri": "spotify:track:0zBTwK5iDjCqniTJCwjGv8",
            "navn": "Blitzkrieg Bop - Live at Rainbow Theatre, London, 12/31/77; 2019 Remaster",
            "kunstner": "Ramones",
            "billede": "https://i.scdn.co/image/ab67616d0000b273f330572316d58637f2c97de3"
        }
    ]
};

// Playlister pr. kunstner. Værdien er et array af playlist-objekter,
// præcis som api/playlister.js sender dem: { id, navn, billede, link }
const FASTE_PLAYLISTER = {
    "Taylor Swift": [
        {
            "id": "0Y44bc2Fd2IfbhqSPnNlTC",
            "navn": "Taylor Swift: Hits and Best of",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e025076e4160d018e378f488c33ab67616d00001e02bb54dde68cd23e2a268ae0f5ab67616d00001e02d7812467811a7da6e6a44902ab67616d00001e02e787cffec20aa2a396a61647",
            "link": "https://open.spotify.com/playlist/0Y44bc2Fd2IfbhqSPnNlTC"
        },
        {
            "id": "1mwIluT6YC7UOrVfMNoowr",
            "navn": "All Taylor Swift Songs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c5ab505a1843fa09c168293aa",
            "link": "https://open.spotify.com/playlist/1mwIluT6YC7UOrVfMNoowr"
        },
        {
            "id": "4GtQVhGjAwcHFz82UKy3Ca",
            "navn": "Taylor Swift Complete Collection",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c50c3581c282b1b2871248e85",
            "link": "https://open.spotify.com/playlist/4GtQVhGjAwcHFz82UKy3Ca"
        },
        {
            "id": "6kh8X00EqGovzCJeYyWVTJ",
            "navn": "Taylor Swift: Best Of The Best",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72ccc272e31a03f3cc369d407d3",
            "link": "https://open.spotify.com/playlist/6kh8X00EqGovzCJeYyWVTJ"
        },
        {
            "id": "3dgpO6mDWzdpMhyttrVi9t",
            "navn": "all taylor swift songs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cc89cedb88d5cf03e31f7d1f2",
            "link": "https://open.spotify.com/playlist/3dgpO6mDWzdpMhyttrVi9t"
        },
        {
            "id": "2WHgP4am8oQDov02dSRbGg",
            "navn": "Taylor Swift | Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c63ab434d24e1df3e0b4707bb",
            "link": "https://open.spotify.com/playlist/2WHgP4am8oQDov02dSRbGg"
        }
    ],
    "Dua Lipa": [
        {
            "id": "6PHcDRFX1loAqATDskEzh0",
            "navn": "Dua Lipa's best songs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c7a281f4fb6c242ad44d5259b",
            "link": "https://open.spotify.com/playlist/6PHcDRFX1loAqATDskEzh0"
        },
        {
            "id": "1LV1NOjJV2MTXdZR371zpU",
            "navn": "Dua Lipa - Training Season (Live from the Royal Albert Hall)",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c54cd13d583f2f9814528e40a",
            "link": "https://open.spotify.com/playlist/1LV1NOjJV2MTXdZR371zpU"
        },
        {
            "id": "2ckjeTRkZebNQ1VIwqcRdE",
            "navn": "Dua Lipa Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020c9263827bda1df7d1107d28ab67616d00001e02637707fdf5f11cd741080d20ab67616d00001e02a4bc09332c8bf159dc4937cbab67616d00001e02d09f96d82310d4d77c14c108",
            "link": "https://open.spotify.com/playlist/2ckjeTRkZebNQ1VIwqcRdE"
        },
        {
            "id": "3tioul530WP4SvelkyBZSp",
            "navn": "Cold Heart • Elton John, Dua Lipa",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84f9f825dae65b52f18a8b4e51",
            "link": "https://open.spotify.com/playlist/3tioul530WP4SvelkyBZSp"
        }
    ],
    "Sean Paul": [
        {
            "id": "6YeBidL49zEiKRG8WC5zT2",
            "navn": "Sean Paul Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e025dcd536d461a2eaf7029813cab67616d00001e0286a044095cf7182cadcf76e1ab67616d00001e02b83e68536ea03216a84f7372ab67616d00001e02df82ce803b2a84ce68e66e6d",
            "link": "https://open.spotify.com/playlist/6YeBidL49zEiKRG8WC5zT2"
        },
        {
            "id": "0OPgcN0hHUkRNqMX6blezr",
            "navn": "🇯🇲 2000's Dancehall Classics",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e021cd7e20cd5dec1d1737ac47fab67616d00001e0222e0f17340b3cb781af2f606ab67616d00001e027fd989ecb92e3616c7b85a6dab67616d00001e02df82ce803b2a84ce68e66e6d",
            "link": "https://open.spotify.com/playlist/0OPgcN0hHUkRNqMX6blezr"
        },
        {
            "id": "634akEbNkMXZy9WRM5qIiT",
            "navn": "2000's Booty Shakers",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e023ba0e7112f965bfda72b1c5bab67616d00001e02aa119fab1d342e3a7e4ddb2cab67616d00001e02abba73f5c24c0066908196e1ab67616d00001e02f7f74100d5cc850e01172cbf",
            "link": "https://open.spotify.com/playlist/634akEbNkMXZy9WRM5qIiT"
        },
        {
            "id": "3rqQmTJvh6RlLlEQIViJZH",
            "navn": "SHAGGY, DON OMAR, SEAN PAUL...",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0205043a74b708ade6d006ba0cab67616d00001e023c91d328c912c112858e8b94ab67616d00001e02d6ab2ff415cc6b28ab27ac5dab67616d00001e02df82ce803b2a84ce68e66e6d",
            "link": "https://open.spotify.com/playlist/3rqQmTJvh6RlLlEQIViJZH"
        },
        {
            "id": "1fLsQUm75W16KecdnUZe8w",
            "navn": "Throwback 2000’s",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84be82226c1d95e6f62cbe9581",
            "link": "https://open.spotify.com/playlist/1fLsQUm75W16KecdnUZe8w"
        }
    ],
    "Sabrina Carpenter": [
        {
            "id": "3wY4uCASuVLhpFBqQ50f4y",
            "navn": "Best of Sabrina Carpenter",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02047d6b756e8f5e3f8b50f025ab67616d00001e020f45623be014a592a5815827ab67616d00001e02700f7bf79c9f063ad0362bdfab67616d00001e02fd8d7a8d96871e791cb1f626",
            "link": "https://open.spotify.com/playlist/3wY4uCASuVLhpFBqQ50f4y"
        },
        {
            "id": "4oD1Q8Pib7ODcQnqZ5TnDK",
            "navn": "A Sabrina Carpenter Christmas",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cb798106283862c133f29818b",
            "link": "https://open.spotify.com/playlist/4oD1Q8Pib7ODcQnqZ5TnDK"
        },
        {
            "id": "5zAS19hQueazmqhCSxnYo3",
            "navn": "Sabrina Carpenter Christmas Songs",
            "billede": "https://i.scdn.co/image/ab67616d00001e024114a7fb3bf4ed0bf4934b43",
            "link": "https://open.spotify.com/playlist/5zAS19hQueazmqhCSxnYo3"
        },
        {
            "id": "30WHB6RIAOYeQKHPVfYxjx",
            "navn": "man hater but it’s just sabrina carpenter",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c9b6b585476b415866ee56fe6",
            "link": "https://open.spotify.com/playlist/30WHB6RIAOYeQKHPVfYxjx"
        },
        {
            "id": "33Nc0cVTnJ4hdpGZF6lNbR",
            "navn": "Sabrina carpenter clean ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020db21c93d8278da4b6919c82ab67616d00001e02255ec9ddd8af81fd9aba2cedab67616d00001e0268cdf179a263949d6bc95767ab67616d00001e02b176fdbd4cba45dfe870f80d",
            "link": "https://open.spotify.com/playlist/33Nc0cVTnJ4hdpGZF6lNbR"
        },
        {
            "id": "3uT2Q7WfgNSbBHjjv1dA7K",
            "navn": "Sabrina Carpenter Clean",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02047d6b756e8f5e3f8b50f025ab67616d00001e020db21c93d8278da4b6919c82ab67616d00001e02255ec9ddd8af81fd9aba2cedab67616d00001e025e1ec3f6b114e4e4924f006f",
            "link": "https://open.spotify.com/playlist/3uT2Q7WfgNSbBHjjv1dA7K"
        }
    ],
    "The Weeknd": [
        {
            "id": "4mBic04oKkqMs8pvo1PDKH",
            "navn": "the weeknd slutty songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e021f6a2a40bb692936879db730ab67616d00001e02274b406a7e18acebcf743079ab67616d00001e027842fd51802451ff61483dcfab67616d00001e027fcead687e99583072cc217b",
            "link": "https://open.spotify.com/playlist/4mBic04oKkqMs8pvo1PDKH"
        },
        {
            "id": "4I5xduWJpXcUJc9jbzWLW7",
            "navn": "male manipulator music but it’s just the weeknd",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c24b4ac271c51d6c9980f1b78",
            "link": "https://open.spotify.com/playlist/4I5xduWJpXcUJc9jbzWLW7"
        },
        {
            "id": "3PLdzvyOaVrvOnuGT08Cb6",
            "navn": "SEX PLAYLIST / SENSUAL 🔞 (Hot Bedroom Songs, Dark Romance, Sexual R&B, Sexy Songs, Songs To Feel Hot, Spicy Wattpad Fanfics, Erotic Smut, Dark R&B, Sexual Tension, Freaky, Getting Railed, NSFW 18+)",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c17a5972dd3d714d41ceb4bd4",
            "link": "https://open.spotify.com/playlist/3PLdzvyOaVrvOnuGT08Cb6"
        },
        {
            "id": "0UHynf2dxZdJZAhSdcTakX",
            "navn": "Old school The Weeknd",
            "billede": "https://i.scdn.co/image/ab67616d00001e023deaa60631aa74f02eb8e03e",
            "link": "https://open.spotify.com/playlist/0UHynf2dxZdJZAhSdcTakX"
        },
        {
            "id": "5WzF4vaY6C51ESuvmAXWBg",
            "navn": "The Weeknd Slutty sex😈",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e021f6a2a40bb692936879db730ab67616d00001e024718e2b124f79258be7bc452ab67616d00001e02b298538481c52f7e217ed000ab67616d00001e02e4860d5331509e2c9ee4de10",
            "link": "https://open.spotify.com/playlist/5WzF4vaY6C51ESuvmAXWBg"
        },
        {
            "id": "4MEVSkAkzXr3jFUNCqKvNE",
            "navn": "The Weeknd Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c21e89ee27d4a799adf972ef0",
            "link": "https://open.spotify.com/playlist/4MEVSkAkzXr3jFUNCqKvNE"
        }
    ],
    "Foo Fighters": [
        {
            "id": "1qDlJSAlsyMU7pgd2rKzxh",
            "navn": "Foo Fighters Greatest Hits",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c463b05d346db05afcceb5243",
            "link": "https://open.spotify.com/playlist/1qDlJSAlsyMU7pgd2rKzxh"
        },
        {
            "id": "47z3vPgw5M6prtp7tX2rNe",
            "navn": "Foo Fighters - Acoustic",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c38528738897475b609f33823",
            "link": "https://open.spotify.com/playlist/47z3vPgw5M6prtp7tX2rNe"
        },
        {
            "id": "7LquKicnvajT3mmPgkMnZ2",
            "navn": "The Ultimate Divorced Dad Rock Playlist ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cb1fe9faa7505afea1cf72f79",
            "link": "https://open.spotify.com/playlist/7LquKicnvajT3mmPgkMnZ2"
        },
        {
            "id": "7koCBFgwn6uhOE0G1cSMmv",
            "navn": "Foo Fighters Setlist 2026: TAKE COVER",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72ceee90e17c12c2d80fa57f97c",
            "link": "https://open.spotify.com/playlist/7koCBFgwn6uhOE0G1cSMmv"
        },
        {
            "id": "2wFVBas860BSzwimIXSUB5",
            "navn": "Covers by foo fighters",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020f12be5312c34d4fffe70612ab67616d00001e021b61309015357f2f094e26aeab67616d00001e023142258432d4ec7ecb680701ab67616d00001e029e4641ee6ee7dda1df7c1a5f",
            "link": "https://open.spotify.com/playlist/2wFVBas860BSzwimIXSUB5"
        },
        {
            "id": "39C84oiquL6TUHMWnn4k5p",
            "navn": "FOO FIGHTERS ALL ALBUMS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0257433fc6f5d094d36584d238ab67616d00001e026fc1b2193f39c1eac7ad253dab67616d00001e02c0fc3e2ea7df505a73658846ab67616d00001e02d12b9349b2ab140c4f6364e0",
            "link": "https://open.spotify.com/playlist/39C84oiquL6TUHMWnn4k5p"
        },
        {
            "id": "5dbTZGzkgHyxQg8qUEdmnd",
            "navn": "Heavy Workout (ROCK & METAL Music For Gym)",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72ce30e494d6844549577346cc0",
            "link": "https://open.spotify.com/playlist/5dbTZGzkgHyxQg8qUEdmnd"
        }
    ],
    "Queen": [
        {
            "id": "595cY5S1FpMpiEIWsk6dG7",
            "navn": "Queen: Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84a4bf7249acf410c30882541c",
            "link": "https://open.spotify.com/playlist/595cY5S1FpMpiEIWsk6dG7"
        },
        {
            "id": "2t2qZOIwNWudCWIEmrkvfC",
            "navn": "Queen - Top 20 Best",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cf99dc4604667786f3bb76ff0",
            "link": "https://open.spotify.com/playlist/2t2qZOIwNWudCWIEmrkvfC"
        },
        {
            "id": "44sIV9qZpIrmddwEuhVALG",
            "navn": "Queen of Shadows Audiobook 🎧by Sarah J Maas [ FREE ]",
            "billede": "https://i.scdn.co/image/ab67656300005f1f0172add5f45725684c113358",
            "link": "https://open.spotify.com/playlist/44sIV9qZpIrmddwEuhVALG"
        }
    ],
    "Nirvana": [
        {
            "id": "5mbj8ERZDjdAT3DuwnPmqs",
            "navn": "Nirvana’s Greatest Hits ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84c53978b756cf2fec61fb950a",
            "link": "https://open.spotify.com/playlist/5mbj8ERZDjdAT3DuwnPmqs"
        },
        {
            "id": "18gpMd7z25XnGKkTAoVngF",
            "navn": "Best/favorite nirvana songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02aca059cebc1841277db22d1cab67616d00001e02e175a19e530c898d167d39bfab67616d00001e02e1f5fcef5fb5f70aa0a717fcab67616d00001e02fbc71c99f9c1296c56dd51b6",
            "link": "https://open.spotify.com/playlist/18gpMd7z25XnGKkTAoVngF"
        },
        {
            "id": "6zwgraAAVMgFcRWnl5oT49",
            "navn": "Nirvana all songs ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c1a24c6df89266ded806241d5",
            "link": "https://open.spotify.com/playlist/6zwgraAAVMgFcRWnl5oT49"
        },
        {
            "id": "24BWYrvwhGwtrAcBZPnP9a",
            "navn": "Guns n roses, acdc, Metallica, nirvana, etc",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0221ebf49b3292c3f0f575f0f5ab67616d00001e029a9b1cc067e4460da04adce2ab67616d00001e02fbc71c99f9c1296c56dd51b6ab67616d00001e02ff191d7fbdb5a13eaf84132b",
            "link": "https://open.spotify.com/playlist/24BWYrvwhGwtrAcBZPnP9a"
        },
        {
            "id": "1Kb3xQd1FSpoAbQ9dt3kra",
            "navn": "All Nirvana Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0202a81170e4e4889aa21d091bab67616d00001e0216265821c125a5c5c601dfb1ab67616d00001e02e175a19e530c898d167d39bfab67616d00001e02e1f5fcef5fb5f70aa0a717fc",
            "link": "https://open.spotify.com/playlist/1Kb3xQd1FSpoAbQ9dt3kra"
        }
    ],
    "The Killers": [
        {
            "id": "2nGcEHyXCOyyFel2c72mUi",
            "navn": "The Killers: Best Of",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ab3d30b049544881b8888599",
            "link": "https://open.spotify.com/playlist/2nGcEHyXCOyyFel2c72mUi"
        },
        {
            "id": "3Kf7o6EFg8x4bn5pdh8JNr",
            "navn": "the killers greatest hits",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c8ff6b82b788e13da214b33a3",
            "link": "https://open.spotify.com/playlist/3Kf7o6EFg8x4bn5pdh8JNr"
        },
        {
            "id": "0mK4FjNFO3SNnXZusAPdj7",
            "navn": "The Killers Christmas Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0241ae5d4889027259bd14655aab67616d00001e02b262167e4954d47b9bf65c72ab67616d00001e02e75d8f424e9980e0561102b3ab67616d00001e02f696f915551931989930afa6",
            "link": "https://open.spotify.com/playlist/0mK4FjNFO3SNnXZusAPdj7"
        },
        {
            "id": "2EPHIPgPr8JrcuTM2gNvH0",
            "navn": "The Killers Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02869df273a6f34f759b426aceab67616d00001e02abdf7749aeb5229dbf305f03ab67616d00001e02bcac82c5f8239e920cc68cedab67616d00001e02ccdddd46119a4ff53eaf1f5d",
            "link": "https://open.spotify.com/playlist/2EPHIPgPr8JrcuTM2gNvH0"
        },
        {
            "id": "6mGasCaULpzrolUvoKZpMT",
            "navn": "CHRISTMAS ROCK SONGS 🎄🎸",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84eeb38bec06be9b7b50ac1286",
            "link": "https://open.spotify.com/playlist/6mGasCaULpzrolUvoKZpMT"
        },
        {
            "id": "1w1NkgVc1KOAr8Rt2l361g",
            "navn": "The Killers – All Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0248f15b8233e77462047a6e99ab67616d00001e024f87f14089217e3f70a5f39eab67616d00001e029c284a6855f4945dc5a3cd73ab67616d00001e02c535aaba615ccebdf91f9192",
            "link": "https://open.spotify.com/playlist/1w1NkgVc1KOAr8Rt2l361g"
        },
        {
            "id": "7CNxhKZMQfj4UND4jLUZlM",
            "navn": "The Killers Greatest Hits",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c1fa3b9885df75c1d19b32379",
            "link": "https://open.spotify.com/playlist/7CNxhKZMQfj4UND4jLUZlM"
        }
    ],
    "Kendrick Lamar": [
        {
            "id": "0wgXO5nRoepSrCoII7TVSS",
            "navn": "Kendrick Lamar’s greatest hits ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02cdb645498cd3d8a2db4d05e1ab67616d00001e02d28d2ebdedb220e479743797ab67616d00001e02d58e537cea05c2156792c53dab67616d00001e02eddb2639b74ac6c202032ebe",
            "link": "https://open.spotify.com/playlist/0wgXO5nRoepSrCoII7TVSS"
        },
        {
            "id": "4I5E2xY48iE7i0gIV7LB7O",
            "navn": "best kendrick lamar clean🔥🧼",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cf9b3865f81d2d7d5f21993a6",
            "link": "https://open.spotify.com/playlist/4I5E2xY48iE7i0gIV7LB7O"
        },
        {
            "id": "1dIhSk2jClEUJkf9OSZbzO",
            "navn": "Popular Kendrick Lamar 🔥🔥 🔥",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cfd69f081acc2c7dbf7007047",
            "link": "https://open.spotify.com/playlist/1dIhSk2jClEUJkf9OSZbzO"
        },
        {
            "id": "2medXULpIBzF7HSMZs8x1J",
            "navn": "Kendrick Lamar’s Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da849a4ec84efd6e2baf14a11e8c",
            "link": "https://open.spotify.com/playlist/2medXULpIBzF7HSMZs8x1J"
        },
        {
            "id": "6x4DDtSC4eaWTL3aeBQO0i",
            "navn": "AI DJ Spotify",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c1cf67df020869b769b191879",
            "link": "https://open.spotify.com/playlist/6x4DDtSC4eaWTL3aeBQO0i"
        }
    ],
    "Jhené Aiko": [
        {
            "id": "4Sr6w55tKGAEe28GOJ9gCk",
            "navn": "jhené aiko playlist🧸",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e027ccc8005498d9f75b03333c2ab67616d00001e02832acae590753bd6e2c42b7fab67616d00001e02a0fa057b8ad3f3c4969f0c97ab67616d00001e02dc94d553ce4418f00ff3c653",
            "link": "https://open.spotify.com/playlist/4Sr6w55tKGAEe28GOJ9gCk"
        },
        {
            "id": "0DhdKsYelU4lR3U5HCIQWb",
            "navn": "best jhené aiko songs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cd37c2aa16878237f8b02bd0e",
            "link": "https://open.spotify.com/playlist/0DhdKsYelU4lR3U5HCIQWb"
        },
        {
            "id": "5Y0ZPROWKC7ff2yzetpGFp",
            "navn": "Best of Jhene Aiko",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024e0011ba0950679a01043ea8ab67616d00001e027ccc8005498d9f75b03333c2ab67616d00001e02a0fa057b8ad3f3c4969f0c97ab67616d00001e02c0c05243a846dda6c84607f9",
            "link": "https://open.spotify.com/playlist/5Y0ZPROWKC7ff2yzetpGFp"
        },
        {
            "id": "2B88vqT3o4KQpGmGVogmg4",
            "navn": "sza, mariah the scientist, her, jhene aiko, kali uchis, summer walker",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c38c442702009b6c3d7006a7a",
            "link": "https://open.spotify.com/playlist/2B88vqT3o4KQpGmGVogmg4"
        },
        {
            "id": "14sqYh22LDKdaY4SWykKTO",
            "navn": "2010s RnB Classics",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84f8e73557787a3032048ef1e9",
            "link": "https://open.spotify.com/playlist/14sqYh22LDKdaY4SWykKTO"
        },
        {
            "id": "5Aa5qP7VUbT254gu9mNbik",
            "navn": "Jhené Aiko Setlist: Ark to Agartha - A Westside Whimsy Experience",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da849d7d297a23e1d1dc43a5beac",
            "link": "https://open.spotify.com/playlist/5Aa5qP7VUbT254gu9mNbik"
        },
        {
            "id": "0zno277oIZvq8vEMTAnQHM",
            "navn": "Jhené Aiko Complete",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c16c8c9b43847d81c077028a8",
            "link": "https://open.spotify.com/playlist/0zno277oIZvq8vEMTAnQHM"
        }
    ],
    "Drake": [
        {
            "id": "6SFx39GsC05tDIFlTMUsIK",
            "navn": "BEST OF DRAKE ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e022090f4f6cc406e6d3c306733ab67616d00001e0267ffd8d6bbf399430ba9c044ab67616d00001e02d6adfbd3f091d6f2b9af6507ab67616d00001e02f9a9abe8ed9ffaba55412384",
            "link": "https://open.spotify.com/playlist/6SFx39GsC05tDIFlTMUsIK"
        },
        {
            "id": "2G0JeC3GvcM9rjl6thKozj",
            "navn": "Best drake songs ever",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72caf965e3dbbaf73ff992e9598",
            "link": "https://open.spotify.com/playlist/2G0JeC3GvcM9rjl6thKozj"
        },
        {
            "id": "4lLKmNTPuZQ9Uly7T9tcUo",
            "navn": "drake & drive",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c0fb6fafb4ef0e669fadc6992",
            "link": "https://open.spotify.com/playlist/4lLKmNTPuZQ9Uly7T9tcUo"
        },
        {
            "id": "3fGpUP7xKntxXKPnMUlicF",
            "navn": "DRAKE'S HARD SHIT😡",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c7dd199449aad62c127edc973",
            "link": "https://open.spotify.com/playlist/3fGpUP7xKntxXKPnMUlicF"
        },
        {
            "id": "7MdaGjO8e8InXmG6vvBLaf",
            "navn": "Drake Radio (Clean)",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024d65b11044d1cfaed50d93e9ab67616d00001e028dc3a0d7f32cb8421b936d30ab67616d00001e0299bf0a6cf31428a8c9682ebbab67616d00001e02af6f9ec12349f9abb2ed2dba",
            "link": "https://open.spotify.com/playlist/7MdaGjO8e8InXmG6vvBLaf"
        }
    ],
    "THE SCOTTS": [
        {
            "id": "5b0q9y2Wqzq3hurFpds6WM",
            "navn": "THE SCOTTS CLEAN",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02348b7274c480e0b8e7bbb1bfab67616d00001e027e8020b9fc62cf7353ae0995ab67616d00001e02ab8a095522a05b6b7fb6ed20ab67616d00001e02c7f8107586fe595fbe9fb309",
            "link": "https://open.spotify.com/playlist/5b0q9y2Wqzq3hurFpds6WM"
        },
        {
            "id": "4BXaYoyYxGpFyKtqmE2ZZu",
            "navn": "Fortnite Travis Scott Event Music Mix",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da841751946115da379328076129",
            "link": "https://open.spotify.com/playlist/4BXaYoyYxGpFyKtqmE2ZZu"
        },
        {
            "id": "1BudozpiuFTYa2l9nHRVw4",
            "navn": "THE SCOTTS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0264467c63ce21e894ef4b0a5dab67616d00001e02ab8a095522a05b6b7fb6ed20ab67616d00001e02b5e9358d0d07114609d9afabab67616d00001e02dd5f3331ea02b1b1891e425a",
            "link": "https://open.spotify.com/playlist/1BudozpiuFTYa2l9nHRVw4"
        },
        {
            "id": "0WQgxaF5LrFDFueBeUnzxH",
            "navn": "THE SCOTTS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0209db38c6c41528684f6ca6a7ab67616d00001e024718e2b124f79258be7bc452ab67616d00001e029416ed64daf84936d89e671cab67616d00001e02b0dd6a5cd1dec96c4119c262",
            "link": "https://open.spotify.com/playlist/0WQgxaF5LrFDFueBeUnzxH"
        },
        {
            "id": "3pVyQctTTxRxRg31lA9VBQ",
            "navn": "THE SCOTTS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0209db38c6c41528684f6ca6a7ab67616d00001e02203c89bd4391468eea4cc3f5ab67616d00001e02806c160566580d6335d1f16cab67616d00001e02cc7bfe087a97a09f54c92b28",
            "link": "https://open.spotify.com/playlist/3pVyQctTTxRxRg31lA9VBQ"
        },
        {
            "id": "1VPqygNqzxT7vtg7skdBrA",
            "navn": "michael scott’s bluetooth speaker in the warehouse",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da844064e49f502ea64c42e99e68",
            "link": "https://open.spotify.com/playlist/1VPqygNqzxT7vtg7skdBrA"
        },
        {
            "id": "0tbHdK3Flic5rJwFC4M72q",
            "navn": "2000s but in a teen wolf way",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cfd184f73bdb1c3465efee408",
            "link": "https://open.spotify.com/playlist/0tbHdK3Flic5rJwFC4M72q"
        },
        {
            "id": "30O35lebdpJpKz4s4EAlV2",
            "navn": "SCOTTS FAVES",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0238f5793ff03ed27013bb297cab67616d00001e02536ade3a0cef47383465c492ab67616d00001e028aea41bc69ce6adfabb4ab20ab67616d00001e02e4189c196ed1b961ca884732",
            "link": "https://open.spotify.com/playlist/30O35lebdpJpKz4s4EAlV2"
        }
    ],
    "Don Toliver": [
        {
            "id": "6daov2tDcjL3pPWfjwhyoq",
            "navn": "don toliver bangers",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72ccb8b1ca9d4f7d75525be18ba",
            "link": "https://open.spotify.com/playlist/6daov2tDcjL3pPWfjwhyoq"
        },
        {
            "id": "0DfuhPn8CXfPPUkmOywGuf",
            "navn": "don toliver unreleased ",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c16ae0463da5d4c6883281b69",
            "link": "https://open.spotify.com/playlist/0DfuhPn8CXfPPUkmOywGuf"
        },
        {
            "id": "7GdFzNqgXgD9YfE8c1waUJ",
            "navn": "Don Toliver - NITROUS",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c3ddbc7a1dd86bce3bc0c062b",
            "link": "https://open.spotify.com/playlist/7GdFzNqgXgD9YfE8c1waUJ"
        },
        {
            "id": "32ORQGNCDJBiMhlO2VCX1S",
            "navn": "Don Toliver Setlist - OCTANE Tour 2026",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c8f9c05c77868fdf576ff38b6",
            "link": "https://open.spotify.com/playlist/32ORQGNCDJBiMhlO2VCX1S"
        },
        {
            "id": "3ejVyvVi4YXwi5dSEjsH73",
            "navn": "DON TOLIVER: NITROUS - OCTANE TOUR - FULL SETLIST 2026",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84a1a9274ed4df41b567870f15",
            "link": "https://open.spotify.com/playlist/3ejVyvVi4YXwi5dSEjsH73"
        }
    ],
    "Future": [
        {
            "id": "7y5Pjo2Xw42i9C4IuYsIk0",
            "navn": "flow state future 🐐 ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72ce63e3683ccbacc59e67a00ec",
            "link": "https://open.spotify.com/playlist/7y5Pjo2Xw42i9C4IuYsIk0"
        },
        {
            "id": "3rH4FDqcJOlQ5AF7xyi7Ne",
            "navn": "FUTURE HARDEST SONGS 🌊🔥",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84cd8fcbf379b4d7e08d969f38",
            "link": "https://open.spotify.com/playlist/3rH4FDqcJOlQ5AF7xyi7Ne"
        },
        {
            "id": "4NMSQcnvXhxgEMKaiGdKRH",
            "navn": "Best of Future🪐",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c7b50e24c4cf50fba38ea891d",
            "link": "https://open.spotify.com/playlist/4NMSQcnvXhxgEMKaiGdKRH"
        },
        {
            "id": "0hPWXkNVJYCxWuqlUHy7ca",
            "navn": "FUTURE: GREATEST HITS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e021dec94e7819198e1d013f137ab67616d00001e026c8ef06baca6e0eff747f1dbab67616d00001e02a2e13f5f6d229461a7123f3aab67616d00001e02c1a4bee8f56f093ba31e9fd2",
            "link": "https://open.spotify.com/playlist/0hPWXkNVJYCxWuqlUHy7ca"
        }
    ],
    "Eminem": [
        {
            "id": "3xqcAMgjHGrv3ElA51zZRj",
            "navn": "Eminem: Best Of The Best",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84214b8f0f28bc349771de902f",
            "link": "https://open.spotify.com/playlist/3xqcAMgjHGrv3ElA51zZRj"
        },
        {
            "id": "2pWj96VoLXECA9TtEDHq3F",
            "navn": "old eminem bangers ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e023686f349e17589993adacdddab67616d00001e02dbb3dd82da45b7d7f31b1b42ab67616d00001e02eab40fc794b88b9d1e012578ab67616d00001e02f135bf1dee323e1aef89ffbf",
            "link": "https://open.spotify.com/playlist/2pWj96VoLXECA9TtEDHq3F"
        },
        {
            "id": "0VlnINr5zjWZKubD4ePmD9",
            "navn": "Top Eminem hits of all time 🔥",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e025340c32ae148ecada8f65cc2ab67616d00001e02c6338d684995af10c2bf0533ab67616d00001e02dee6b58d35215322626b5701ab67616d00001e02eab40fc794b88b9d1e012578",
            "link": "https://open.spotify.com/playlist/0VlnINr5zjWZKubD4ePmD9"
        },
        {
            "id": "7rRsBV0LHXKPJ5tjoudz4J",
            "navn": "Eminem Clean Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cd98a651b7fe8c246e06eb34a",
            "link": "https://open.spotify.com/playlist/7rRsBV0LHXKPJ5tjoudz4J"
        },
        {
            "id": "1s4xT0Ho17a75Dm4ycY2Jy",
            "navn": "Eminem’s Top 10 Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c3528ef8b18257eee43486309",
            "link": "https://open.spotify.com/playlist/1s4xT0Ho17a75Dm4ycY2Jy"
        },
        {
            "id": "3h03BPURFm1a6CtLqtFoF7",
            "navn": "Best of Old Eminem (1999 - 2006)",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cf6cdf2d38761a8cbb49fea78",
            "link": "https://open.spotify.com/playlist/3h03BPURFm1a6CtLqtFoF7"
        },
        {
            "id": "1naSINfhXLdWhKLSvoXpbT",
            "navn": "All Eminem Songs in Chronological Order",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c34b25d0f41492481c48b3ea9",
            "link": "https://open.spotify.com/playlist/1naSINfhXLdWhKLSvoXpbT"
        }
    ],
    "Avicii": [
        {
            "id": "6Sv7aZ1fHZVEWfGdhqWn87",
            "navn": "The Best Of Avicii",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c6edc592cb9d69e7250980ebc",
            "link": "https://open.spotify.com/playlist/6Sv7aZ1fHZVEWfGdhqWn87"
        },
        {
            "id": "0qXGdIZJRiizkkZx7nPox6",
            "navn": "David Guetta, Avicii, Tiësto, Martin Garrix, Nicky Romero, Alan Walker, Dimitri Vegas & Like Mike ✨",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e026a1cba0e39d52540add955c6ab67616d00001e02c4d00cac55ae1b4598c9bc90ab67616d00001e02f24c7321eabddffc3829676bab67616d00001e02f45c50e7cff5f2376c1e36ea",
            "link": "https://open.spotify.com/playlist/0qXGdIZJRiizkkZx7nPox6"
        },
        {
            "id": "7uMtlAoZ82WCBNlHtNH35l",
            "navn": "100 Most Iconic EDM Songs",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84e9fdc177b857854d5014bd5b",
            "link": "https://open.spotify.com/playlist/7uMtlAoZ82WCBNlHtNH35l"
        },
        {
            "id": "3vdYDhTPS1399eLUzsrPJE",
            "navn": "2013-2015 EDM Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02472c58102c67fd247d7707b6ab67616d00001e024cfcceb6f9b1aae8752810e7ab67616d00001e026f91180b662ca15ad2fb88f0ab67616d00001e02941dd3b3343d9cb9329d37bf",
            "link": "https://open.spotify.com/playlist/3vdYDhTPS1399eLUzsrPJE"
        },
        {
            "id": "1HoLqkjkJWuDtJ6exNikj8",
            "navn": "Avicii Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02318e24185fcbd27faeeef55cab67616d00001e02349ec39f83d25520a7981aa7ab67616d00001e0272d674be73fb8100238c4dd7ab67616d00001e0276dd13e4fcaa82a84a5d9ca6",
            "link": "https://open.spotify.com/playlist/1HoLqkjkJWuDtJ6exNikj8"
        },
        {
            "id": "7JxWg6kyatz17ZB89LF4Qj",
            "navn": "Avicii REMIXES",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da840023110191a720c500edb45b",
            "link": "https://open.spotify.com/playlist/7JxWg6kyatz17ZB89LF4Qj"
        },
        {
            "id": "2RefY1gXn76uncBxqeIky6",
            "navn": "Nantucket 08’ 🍻",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c5bbe3e40123c811417ab2e71",
            "link": "https://open.spotify.com/playlist/2RefY1gXn76uncBxqeIky6"
        }
    ],
    "Calvin Harris": [
        {
            "id": "0yskWBwX31blZR9bVCBZTL",
            "navn": "Calvin Harris Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da845aa1e56eaea4f3a269321b07",
            "link": "https://open.spotify.com/playlist/0yskWBwX31blZR9bVCBZTL"
        },
        {
            "id": "1rXaartcMARiz0U3C4WBFd",
            "navn": "calvin harris type summer",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84a0bff693e39d2444ecbe1728",
            "link": "https://open.spotify.com/playlist/1rXaartcMARiz0U3C4WBFd"
        },
        {
            "id": "1g8KnbJPWxoRwU9YwJBR8h",
            "navn": "Calvin Harris setlist 2026",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84de8db75295ecb5c05ef84ace",
            "link": "https://open.spotify.com/playlist/1g8KnbJPWxoRwU9YwJBR8h"
        },
        {
            "id": "3vz20unYI9QmQr5DvgUCdD",
            "navn": "Official Calvin Harris Setlist North America 2027",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da8417d4ba26c73dc8ac219e83bf",
            "link": "https://open.spotify.com/playlist/3vz20unYI9QmQr5DvgUCdD"
        },
        {
            "id": "1n1DAcOlW99DHPIJCmh13R",
            "navn": "Calvin Harris: Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0219c7b34201fed832322ed6baab67616d00001e0259c43998abc0b1646941d60bab67616d00001e028fba5806a323efd272677c4dab67616d00001e02dcef905cb144d4867119850b",
            "link": "https://open.spotify.com/playlist/1n1DAcOlW99DHPIJCmh13R"
        },
        {
            "id": "10PXjjuLhwtYRZtJkgixLO",
            "navn": "EDM Classics 2010 - 2015",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c05b115359d56e04636090a9b",
            "link": "https://open.spotify.com/playlist/10PXjjuLhwtYRZtJkgixLO"
        }
    ],
    "David Guetta": [
        {
            "id": "1DHhWaAzOTvZEG5vDHbHOD",
            "navn": "David Guetta - Top Hits",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ed142b8d283c9dffbb5c7553",
            "link": "https://open.spotify.com/playlist/1DHhWaAzOTvZEG5vDHbHOD"
        },
        {
            "id": "7jMr7NS3NIuz0mfXzYCb48",
            "navn": "DAVID GUETTA IBIZA 2026 🔥",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84e40e75b3eeba1230b1b4439f",
            "link": "https://open.spotify.com/playlist/7jMr7NS3NIuz0mfXzYCb48"
        },
        {
            "id": "5sQpYvXMSn0hSxzEXrpkoW",
            "navn": "The Best Of... David Guetta",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cda6f72bcfa1bd296bf548c75",
            "link": "https://open.spotify.com/playlist/5sQpYvXMSn0hSxzEXrpkoW"
        },
        {
            "id": "0qXGdIZJRiizkkZx7nPox6",
            "navn": "David Guetta, Avicii, Tiësto, Martin Garrix, Nicky Romero, Alan Walker, Dimitri Vegas & Like Mike ✨",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e026a1cba0e39d52540add955c6ab67616d00001e02c4d00cac55ae1b4598c9bc90ab67616d00001e02f24c7321eabddffc3829676bab67616d00001e02f45c50e7cff5f2376c1e36ea",
            "link": "https://open.spotify.com/playlist/0qXGdIZJRiizkkZx7nPox6"
        },
        {
            "id": "4eGKsR65SoxgXc4X1EfkSo",
            "navn": "2000/10s club vibes",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0241e645fc5764b517912fb720ab67616d00001e02e691217483df8798445c82e2ab67616d00001e02edcab0fe7cf29d17751dad18ab67616d00001e02ef9ad61e2a4f15606fd4ab15",
            "link": "https://open.spotify.com/playlist/4eGKsR65SoxgXc4X1EfkSo"
        },
        {
            "id": "5NLKoBepepVwCNbHAeerQ3",
            "navn": "David Guetta CLEAN",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0207717cc5833ef0eda773fb0dab67616d00001e0233da01ad94cb041202a936a3ab67616d00001e0248a7c61b4c060646a821d21aab67616d00001e028049549d4bc25e366788a6b3",
            "link": "https://open.spotify.com/playlist/5NLKoBepepVwCNbHAeerQ3"
        }
    ],
    "Daft Punk": [
        {
            "id": "2jTy5QwqWJ1ZUv2XeJPYbn",
            "navn": "Daft Punk Greatest Hits",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cbb071380835cf25eafa2f681",
            "link": "https://open.spotify.com/playlist/2jTy5QwqWJ1ZUv2XeJPYbn"
        },
        {
            "id": "1mkinKlTq2OV9MCE5Nkpp9",
            "navn": "best of daft punk",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c659d99501ba086df5c748704",
            "link": "https://open.spotify.com/playlist/1mkinKlTq2OV9MCE5Nkpp9"
        },
        {
            "id": "2ByKXpIS7Ib5OgOzLvwTUM",
            "navn": "daft punk vibes ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020f35726025e0f025da4c688fab67616d00001e029b9b36b0e22870b9f542d937ab67616d00001e029e1cfc756886ac782e363d79ab67616d00001e02ceb24a1906254750e82c1db7",
            "link": "https://open.spotify.com/playlist/2ByKXpIS7Ib5OgOzLvwTUM"
        },
        {
            "id": "5FPvD2X2jBM782H8zGgjT3",
            "navn": "Daft Punk Essentials",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c1a9e1881b6ed0e9930899cfe",
            "link": "https://open.spotify.com/playlist/5FPvD2X2jBM782H8zGgjT3"
        },
        {
            "id": "4mdHfNNHogjdq7tFpi74im",
            "navn": "if you like Daft Punk..",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cba25f9713a1627db9309f9f8",
            "link": "https://open.spotify.com/playlist/4mdHfNNHogjdq7tFpi74im"
        },
        {
            "id": "6BzfRRi0f2KDJDVVd8vXEd",
            "navn": "Best Of Pentatonix",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ec399bf81bdbf2b6bca9639d",
            "link": "https://open.spotify.com/playlist/6BzfRRi0f2KDJDVVd8vXEd"
        }
    ],
    "Nat King Cole": [
        {
            "id": "68vp0WmJpSgsGerJf483zh",
            "navn": "The Nat King Cole Christmas album",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c6b84007f80ff4c036a55e964",
            "link": "https://open.spotify.com/playlist/68vp0WmJpSgsGerJf483zh"
        },
        {
            "id": "5svuLzQXwUWp5NZ0URRv4N",
            "navn": "Nat King Cole Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0206dafc02a7182324ac8336f7ab67616d00001e022703103a30430e61f4891fa5ab67616d00001e0299e93125e71001ce76a77831ab67616d00001e02deac5adf07affb5fec422701",
            "link": "https://open.spotify.com/playlist/5svuLzQXwUWp5NZ0URRv4N"
        },
        {
            "id": "6rChTgmbPpvozFJhdOXR6y",
            "navn": "Old Classic Christmas Music 8hrs 🎄",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cec91441524df3fdaa17c7935",
            "link": "https://open.spotify.com/playlist/6rChTgmbPpvozFJhdOXR6y"
        },
        {
            "id": "0ZKUgaB3lQ5F3ooRoMdFdI",
            "navn": "Old Christmas Classics 🎄",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da843410c6dff0c77e4af56e6876",
            "link": "https://open.spotify.com/playlist/0ZKUgaB3lQ5F3ooRoMdFdI"
        },
        {
            "id": "4Mfy53EGOjK5Z7HhW7VShU",
            "navn": "The Best of Nat King Cole - Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cb50fb5adfd66d01ac26dc755",
            "link": "https://open.spotify.com/playlist/4Mfy53EGOjK5Z7HhW7VShU"
        },
        {
            "id": "5bexynGe011PkpjnwmSeeA",
            "navn": "Nat King Cole Christmas  - Holiday Music",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cf8b24f008d621f559fb592f1",
            "link": "https://open.spotify.com/playlist/5bexynGe011PkpjnwmSeeA"
        },
        {
            "id": "2nUnZOX0gPAW0RNer2rTvy",
            "navn": "Nat King Cole",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02083d57838e1cdc0c7f7ad903ab67616d00001e0214fab09bcacd62a0d7d1de48ab67616d00001e02616d86275139e1a4a115e858ab67616d00001e02796c0744b04db30174704d24",
            "link": "https://open.spotify.com/playlist/2nUnZOX0gPAW0RNer2rTvy"
        }
    ],
    "Nat King Cole Trio": [
        {
            "id": "68vp0WmJpSgsGerJf483zh",
            "navn": "The Nat King Cole Christmas album",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c6b84007f80ff4c036a55e964",
            "link": "https://open.spotify.com/playlist/68vp0WmJpSgsGerJf483zh"
        },
        {
            "id": "7FXGGWFPwiUt88UTbsHsML",
            "navn": "'Tis Autumn – Nat King Cole Trio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02834431f515ee8a5ac5a845b2ab67616d00001e029a79b3c34293a7474e31ef1dab67616d00001e02cc94e23a57da9c81a0d96890ab67616d00001e02de8481f8d71db8f27eeec475",
            "link": "https://open.spotify.com/playlist/7FXGGWFPwiUt88UTbsHsML"
        },
        {
            "id": "5svuLzQXwUWp5NZ0URRv4N",
            "navn": "Nat King Cole Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0206dafc02a7182324ac8336f7ab67616d00001e022703103a30430e61f4891fa5ab67616d00001e0299e93125e71001ce76a77831ab67616d00001e02deac5adf07affb5fec422701",
            "link": "https://open.spotify.com/playlist/5svuLzQXwUWp5NZ0URRv4N"
        },
        {
            "id": "1ZhTXuQtPdDptAiTx2R8hx",
            "navn": "Nat King Cole Autumn",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cc4b7515fda46c92e212012b6",
            "link": "https://open.spotify.com/playlist/1ZhTXuQtPdDptAiTx2R8hx"
        },
        {
            "id": "3BJmsCkd8RohK0MbL6S3Ob",
            "navn": "Christmas Songs - vintage",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e023ec0c5750fc49ea26cde8addab67616d00001e0294fd2e614d0862bdd2592594ab67616d00001e02c143b8172ccb7ac602cffec5ab67616d00001e02e2953a6f877d25aab2075aae",
            "link": "https://open.spotify.com/playlist/3BJmsCkd8RohK0MbL6S3Ob"
        }
    ],
    "Laufey": [
        {
            "id": "4BVZSMgCFEmVEwfHDLs4Ug",
            "navn": "A Very Laufey Christmas ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c077ff46a4962488d12416416",
            "link": "https://open.spotify.com/playlist/4BVZSMgCFEmVEwfHDLs4Ug"
        },
        {
            "id": "2mkonkcRXJWDvg2IfnKUne",
            "navn": "Best Laufey songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0248341e864d4b4881f56f01b4ab67616d00001e0274c732f8aa0e0ccbb3d17d96ab67616d00001e029457bba66a2daf4456855bb7ab67616d00001e02afe473a4a47a4e69ab174069",
            "link": "https://open.spotify.com/playlist/2mkonkcRXJWDvg2IfnKUne"
        },
        {
            "id": "1d35rtHvmKx6SlgXrWWTvU",
            "navn": "Laufey (All Songs)",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0245e96804de4e696aba102c94ab67616d00001e02bae54c74a691e1e1c20fdda9ab67616d00001e02c0da64a8b4b3e407688604afab67616d00001e02d808be4b826182e5db8d21ed",
            "link": "https://open.spotify.com/playlist/1d35rtHvmKx6SlgXrWWTvU"
        },
        {
            "id": "4mWd9ZVlasiUwL4yza0Of0",
            "navn": "beabadoobee, laufey, the marias, faye webster, daniel caesar, pink pantheress, clairo, frank ocean",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72caa6ce627d19e53551baec8ee",
            "link": "https://open.spotify.com/playlist/4mWd9ZVlasiUwL4yza0Of0"
        },
        {
            "id": "4eKdwmZFml1u9dbOfPhmB2",
            "navn": "laufey - all songs but no christmas, live ver., & repeats",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c7fc5c0adaa7b6ec753cde95a",
            "link": "https://open.spotify.com/playlist/4eKdwmZFml1u9dbOfPhmB2"
        }
    ],
    "Frank Sinatra": [
        {
            "id": "3oCVHwlfkoWpPuUabmKIqd",
            "navn": "Frank Sinatra Christmas",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c80a75a55aa45cc20819754ff",
            "link": "https://open.spotify.com/playlist/3oCVHwlfkoWpPuUabmKIqd"
        },
        {
            "id": "4TPTSiKMm60GGJoKf4wcsP",
            "navn": "Frank Sinatra Christmas Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e025e8ed9b5848e7139dc087c48ab67616d00001e026d88028a85c771f37374c8eaab67616d00001e0294fd2e614d0862bdd2592594ab67616d00001e02bc5b8079eaec602335cc6e5d",
            "link": "https://open.spotify.com/playlist/4TPTSiKMm60GGJoKf4wcsP"
        },
        {
            "id": "0eDTVY2asK0a1ieFNgV7Ji",
            "navn": "The best of Frank Sinatra",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c8ffc217670f7db5689746754",
            "link": "https://open.spotify.com/playlist/0eDTVY2asK0a1ieFNgV7Ji"
        },
        {
            "id": "0EpxQXFSAs8cVTfXo3m33H",
            "navn": "Frank Sinatra dinner vibes",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e022f13fcfe011d340e9c69923eab67616d00001e025f78751d5c0c49d4c91d24ebab67616d00001e0288ab39d88260598e95ebf5f4ab67616d00001e02d7720a6a8b713b833313f396",
            "link": "https://open.spotify.com/playlist/0EpxQXFSAs8cVTfXo3m33H"
        },
        {
            "id": "39NyW1G6vspiRznKeNjJgQ",
            "navn": "a very frank sinatra autumn",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c10d33993c81b9d469eb0a47c",
            "link": "https://open.spotify.com/playlist/39NyW1G6vspiRznKeNjJgQ"
        },
        {
            "id": "6rChTgmbPpvozFJhdOXR6y",
            "navn": "Old Classic Christmas Music 8hrs 🎄",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cec91441524df3fdaa17c7935",
            "link": "https://open.spotify.com/playlist/6rChTgmbPpvozFJhdOXR6y"
        },
        {
            "id": "0ZKUgaB3lQ5F3ooRoMdFdI",
            "navn": "Old Christmas Classics 🎄",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da843410c6dff0c77e4af56e6876",
            "link": "https://open.spotify.com/playlist/0ZKUgaB3lQ5F3ooRoMdFdI"
        }
    ],
    "Norah Jones": [
        {
            "id": "3uIRwFI52BOC9VK8yHWZnb",
            "navn": "Norah Jones Best Of",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da845c38f9bb0e7ba830ba9d813a",
            "link": "https://open.spotify.com/playlist/3uIRwFI52BOC9VK8yHWZnb"
        },
        {
            "id": "0WHVqgVvXEUiAux482Qy0t",
            "navn": "Norah Jones Christmas",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c5757e89c8cc60d543016d8d1",
            "link": "https://open.spotify.com/playlist/0WHVqgVvXEUiAux482Qy0t"
        },
        {
            "id": "36aFduo9eHiT9SsO0Ux5mr",
            "navn": "Early 2000s Coffee Shop",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0289a392107ebd79818022b3eaab67616d00001e02cfc5eea6cfd77e89ed3ac5a4ab67616d00001e02d2d5321f75c99ddd16324ffeab67616d00001e02d8cdce3c6174f0016f3c6df2",
            "link": "https://open.spotify.com/playlist/36aFduo9eHiT9SsO0Ux5mr"
        },
        {
            "id": "7mJnBPIIRRoGtJMBdLbqHe",
            "navn": "The Best of Norah Jones",
            "billede": "https://i.scdn.co/image/ab67616d00001e027862811f80ae629373954f0d",
            "link": "https://open.spotify.com/playlist/7mJnBPIIRRoGtJMBdLbqHe"
        },
        {
            "id": "1imJPMExGnAI7jFpi6IS0a",
            "navn": "Norah Jones Radio Playlist",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e021ec9b096319afbcc2dca6879ab67616d00001e0246c31f64babcbfca6e061b6bab67616d00001e0264026be0e09c1beda2f67c32ab67616d00001e027f0eb6a8c3ca507382b57ca8",
            "link": "https://open.spotify.com/playlist/1imJPMExGnAI7jFpi6IS0a"
        },
        {
            "id": "419kRn7mwpwzikC1DwHzdj",
            "navn": "Starbucks Christmas Coffeehouse 2026 ✨",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cf8e959a418502ddb26b355f3",
            "link": "https://open.spotify.com/playlist/419kRn7mwpwzikC1DwHzdj"
        }
    ],
    "Ludovico Einaudi": [
        {
            "id": "5aFhzstqyUPMzW733NVvlG",
            "navn": "Ludovico Einaudi Best Of",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8484573a07facf7fd2c0d22d55",
            "link": "https://open.spotify.com/playlist/5aFhzstqyUPMzW733NVvlG"
        },
        {
            "id": "41QjOoffs3nC7bKb2QvbDx",
            "navn": "Ludovico Einaudi Complete Playlist",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c8bf9adfab564bbe72bdaae68",
            "link": "https://open.spotify.com/playlist/41QjOoffs3nC7bKb2QvbDx"
        },
        {
            "id": "5eTICzKVjrBfRvzLVNrHsD",
            "navn": "Best of: Ludovico Einaudi",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c392d0805e29db5db041e0e03",
            "link": "https://open.spotify.com/playlist/5eTICzKVjrBfRvzLVNrHsD"
        },
        {
            "id": "5YEfCi3mnVbv3ukO7Q9R9s",
            "navn": "Ludovico Einaudi - Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024ea8c5801bfdf5ac90719400ab67616d00001e029d706d33e975dfa107e11b1eab67616d00001e02d21ee0407f1b15820eeaaf9bab67616d00001e02f58c2d280edcb6931a108fbd",
            "link": "https://open.spotify.com/playlist/5YEfCi3mnVbv3ukO7Q9R9s"
        },
        {
            "id": "5ifMsPihlkYEGCakqfqj17",
            "navn": "Classical Piano Essentials",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cd06aa6f656c9fbd2cc8e88c4",
            "link": "https://open.spotify.com/playlist/5ifMsPihlkYEGCakqfqj17"
        },
        {
            "id": "0qgyXbeiuX4odmUhkaLC21",
            "navn": "peaceful relaxing cello",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c28cc80adb95a2b7b10809459",
            "link": "https://open.spotify.com/playlist/0qgyXbeiuX4odmUhkaLC21"
        }
    ],
    "Hans Zimmer": [
        {
            "id": "17AzxLBzKJW9bl7GHDreNk",
            "navn": "Best of Hans Zimmer Soundtracks",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c597a98bd7f6b263ada15f58f",
            "link": "https://open.spotify.com/playlist/17AzxLBzKJW9bl7GHDreNk"
        },
        {
            "id": "7ooR51V0Tc9aDBuVYi3geh",
            "navn": "Ramayana - All Songs & BGM 🔥",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c2eef7784fd09e1ef01429603",
            "link": "https://open.spotify.com/playlist/7ooR51V0Tc9aDBuVYi3geh"
        },
        {
            "id": "49R0cPm33bhULAcnTLJwAv",
            "navn": "Best of Hans Zimmer",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020f56ebdcb40b0329e9592f99ab67616d00001e02275a851ac234ee6781059c84ab67616d00001e0278f1fb27efad7f6433c89aacab67616d00001e029a664ba10d7e43033f5f24cc",
            "link": "https://open.spotify.com/playlist/49R0cPm33bhULAcnTLJwAv"
        },
        {
            "id": "5WZATnuGCaqtebDVeYHq7q",
            "navn": "Hans Zimmer Epic Movie Playlist",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0278f1fb27efad7f6433c89aacab67616d00001e02875383bb8c698c6590eb40bcab67616d00001e029ca20352ead0cc8dccdf7951ab67616d00001e02c7f34da36a14370de9d74d05",
            "link": "https://open.spotify.com/playlist/5WZATnuGCaqtebDVeYHq7q"
        },
        {
            "id": "2b9ec7aRUxR3MIkphQp80w",
            "navn": "Hans Zimmer epic shit",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020b619fbc9f587d1ac28e8d33ab67616d00001e0278f1fb27efad7f6433c89aacab67616d00001e027af01d9841c137eaadea96a6ab67616d00001e029ca20352ead0cc8dccdf7951",
            "link": "https://open.spotify.com/playlist/2b9ec7aRUxR3MIkphQp80w"
        },
        {
            "id": "2VXIGiPjKRrXZg6UbpCFop",
            "navn": "Hans Zimmer — Pirates Of The Carribean",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e022ad539dc7450095a86288f82ab67616d00001e0268ad98a01e059cc6b7963ab3ab67616d00001e0297de5f41f1bda315d128e086ab67616d00001e029b486780ee7bdaddfbb93775",
            "link": "https://open.spotify.com/playlist/2VXIGiPjKRrXZg6UbpCFop"
        }
    ],
    "RÜFÜS DU SOL": [
        {
            "id": "7ubnLY6hd8NTwc7mn7Lsvi",
            "navn": "RÜFÜS DU SOL Greatest Hits 2026",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c3688409d023b7bcf2f9ba6d3",
            "link": "https://open.spotify.com/playlist/7ubnLY6hd8NTwc7mn7Lsvi"
        },
        {
            "id": "5wZh8GnD3tAenKpi4Ya3zM",
            "navn": "RÜFÜS DU SOL Setlist 2026",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0218e117782b755e3087e11390ab67616d00001e0260e5059dcab339142d7642bbab67616d00001e02633ba5c369329837c17ec23cab67616d00001e028fd7b2c06ad06c4213664920",
            "link": "https://open.spotify.com/playlist/5wZh8GnD3tAenKpi4Ya3zM"
        },
        {
            "id": "0fhmMj1vGMDzoeehkkiNLk",
            "navn": "Rufus Du Sol Vibes 😮‍💨",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84fb34019c5ad6a48f0fbd6db5",
            "link": "https://open.spotify.com/playlist/0fhmMj1vGMDzoeehkkiNLk"
        },
        {
            "id": "3FL8kb3rbrE6xgxoZcFkPj",
            "navn": "RÜFÜS DU SOL Remixes (Favorites)",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84e5f729dc983d7148ec90ca62",
            "link": "https://open.spotify.com/playlist/3FL8kb3rbrE6xgxoZcFkPj"
        },
        {
            "id": "6FRbU4qzRG3HBdncuyd7Vn",
            "navn": "RÜFÜS DU SOL Setlist - Inhale / Exhale World Tour 2026",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c0a2f09c8fa1bee11c1a323a9",
            "link": "https://open.spotify.com/playlist/6FRbU4qzRG3HBdncuyd7Vn"
        },
        {
            "id": "4w3dnRgAhIQ1tRwA2F787P",
            "navn": "Rufus Du Sol 2026 tour Setlist ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0218e117782b755e3087e11390ab67616d00001e0260e5059dcab339142d7642bbab67616d00001e028fd7b2c06ad06c4213664920ab67616d00001e02c951a766fbb2032ef90533dd",
            "link": "https://open.spotify.com/playlist/4w3dnRgAhIQ1tRwA2F787P"
        },
        {
            "id": "5P9gL1bKuE9g0ci3ClezSe",
            "navn": "RÜFÜS DU SOL Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e022ef2c2a46c55b786537f48fcab67616d00001e027238a0ac4ceb5bb52bbdaacdab67616d00001e027f9002f34f60077d91309783ab67616d00001e02e040d158ab507a5fc62638ea",
            "link": "https://open.spotify.com/playlist/5P9gL1bKuE9g0ci3ClezSe"
        }
    ],
    "Max Richter": [
        {
            "id": "7bOS7eyZUx6bh7ig91GBjK",
            "navn": "Best of Max Richter",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c5c73538eb93dafa6c25a1535",
            "link": "https://open.spotify.com/playlist/7bOS7eyZUx6bh7ig91GBjK"
        },
        {
            "id": "1jzeCaX0ER68Ucqe2iIRtZ",
            "navn": "Sleep - Max Richter",
            "billede": "https://i.scdn.co/image/ab67616d00001e02c21e7db57ce05d984648fc28",
            "link": "https://open.spotify.com/playlist/1jzeCaX0ER68Ucqe2iIRtZ"
        },
        {
            "id": "4FCki9DEuJ83NJX9TcmQB3",
            "navn": "THE BEST OF: MAX RICHTER ",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72ce12bf7e307bb1dcbf7a5653f",
            "link": "https://open.spotify.com/playlist/4FCki9DEuJ83NJX9TcmQB3"
        },
        {
            "id": "6kSpNoFtOdWTXjJBGF6D6R",
            "navn": "Max Richter - The Complete Playlist",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cf7fc6eff765e7fb84875339e",
            "link": "https://open.spotify.com/playlist/6kSpNoFtOdWTXjJBGF6D6R"
        },
        {
            "id": "0qgyXbeiuX4odmUhkaLC21",
            "navn": "peaceful relaxing cello",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c28cc80adb95a2b7b10809459",
            "link": "https://open.spotify.com/playlist/0qgyXbeiuX4odmUhkaLC21"
        },
        {
            "id": "08KHz3my0vbmka4FjViBiu",
            "navn": "Max Richter Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0244beff2f0733508e7284acb3ab67616d00001e026e166ad679f379840614adf5ab67616d00001e028988ae051bcdcab293a76f3dab67616d00001e02f8c65865f87dbcd6693856c9",
            "link": "https://open.spotify.com/playlist/08KHz3my0vbmka4FjViBiu"
        },
        {
            "id": "27zeVVbmYQTIyLw7RHoWqx",
            "navn": "Max Richter: 4 Seasons",
            "billede": "https://i.scdn.co/image/ab67616d00001e0227004fa600c8b3db34a3efef",
            "link": "https://open.spotify.com/playlist/27zeVVbmYQTIyLw7RHoWqx"
        },
        {
            "id": "0OOZzfr4olaGarfeaydGZf",
            "navn": "Relaxing Piano 🎹",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cdad34e47074582b103159974",
            "link": "https://open.spotify.com/playlist/0OOZzfr4olaGarfeaydGZf"
        }
    ],
    "Yiruma": [
        {
            "id": "4SC9jv0SlzRo39cMcIJs57",
            "navn": "The Best Of YIRUMA | Yiruma's Greatest Hits ~ Best Piano",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02424d3283545aab78d033f16aab67616d00001e02a6dee404186b1da736c733a3ab67616d00001e02aa25a237b7734a5497a809f3ab67616d00001e02fdd44a56fa51f6b1519b9401",
            "link": "https://open.spotify.com/playlist/4SC9jv0SlzRo39cMcIJs57"
        },
        {
            "id": "2ouSEFGbaSSF3KesvLYUav",
            "navn": "The Most Beautiful Piano Pieces",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cbd9eb87577ba28210777219f",
            "link": "https://open.spotify.com/playlist/2ouSEFGbaSSF3KesvLYUav"
        },
        {
            "id": "10MQlmEt6rPzagz3NsEIR2",
            "navn": "Yiruma's best playlists",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020cff33618bad65b9c6540bbbab67616d00001e024bdb66d1335f8571240e755fab67616d00001e02753900acd464d31f3c7e6e4eab67616d00001e02a9173cdb5fc02e5dafc32a03",
            "link": "https://open.spotify.com/playlist/10MQlmEt6rPzagz3NsEIR2"
        },
        {
            "id": "63q3sbSgB95cLxpF2xvX8m",
            "navn": "Best of Yiruma",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c7eedf0684daea6e5e1d3ad6e",
            "link": "https://open.spotify.com/playlist/63q3sbSgB95cLxpF2xvX8m"
        },
        {
            "id": "6w6fwyua4m13hEaQnlSmRO",
            "navn": "The Best of Yiruma🎹",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da840ae9053c6807dcc25a143ef2",
            "link": "https://open.spotify.com/playlist/6w6fwyua4m13hEaQnlSmRO"
        },
        {
            "id": "5ifMsPihlkYEGCakqfqj17",
            "navn": "Classical Piano Essentials",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cd06aa6f656c9fbd2cc8e88c4",
            "link": "https://open.spotify.com/playlist/5ifMsPihlkYEGCakqfqj17"
        },
        {
            "id": "0OOZzfr4olaGarfeaydGZf",
            "navn": "Relaxing Piano 🎹",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cdad34e47074582b103159974",
            "link": "https://open.spotify.com/playlist/0OOZzfr4olaGarfeaydGZf"
        }
    ],
    "Metallica": [
        {
            "id": "0cVG2aGlZnT4Iy8dv3KPeW",
            "navn": "Metallica Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0208b71692cde48ccddf36737aab67616d00001e02668e3aca3167e6e569a9aa20ab67616d00001e02be9eb6bcb104f222e5fd2cceab67616d00001e02cf84c5b276431b473e924802",
            "link": "https://open.spotify.com/playlist/0cVG2aGlZnT4Iy8dv3KPeW"
        },
        {
            "id": "0mAS2nwUZVBbDof6PH6g7d",
            "navn": "Metallica: Best Of The Best",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cde231de0fa23f2b56688e804",
            "link": "https://open.spotify.com/playlist/0mAS2nwUZVBbDof6PH6g7d"
        },
        {
            "id": "3xMNpePcZqZP1VgdaVMydo",
            "navn": "Metallica (All Songs)",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e022127e0afac383fb73d533a7dab67616d00001e0241eaec65ddc6e4c777cbc04eab67616d00001e02533fd0b248052d04e6b732c0ab67616d00001e02a4c3675649cce210651d150d",
            "link": "https://open.spotify.com/playlist/3xMNpePcZqZP1VgdaVMydo"
        },
        {
            "id": "4aAUmb2xRbpArKkoilRlq0",
            "navn": "Metallica - The Black Album",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cfa451f4e13472066e049d41e",
            "link": "https://open.spotify.com/playlist/4aAUmb2xRbpArKkoilRlq0"
        },
        {
            "id": "6tRZgjK2bpkIqLPMMRMhou",
            "navn": "Metallica Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cb64bc552603d0d43aee9a0af",
            "link": "https://open.spotify.com/playlist/6tRZgjK2bpkIqLPMMRMhou"
        },
        {
            "id": "544q6O0l6mfFVdqGN6IGKL",
            "navn": "Metallica Sphere 2026-2027 Setlist",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c0649c48d74fdc9909c5ad045",
            "link": "https://open.spotify.com/playlist/544q6O0l6mfFVdqGN6IGKL"
        }
    ],
    "Iron Maiden": [
        {
            "id": "7CC4i3OFpdHvDl7n6FLPFg",
            "navn": "Iron Maiden Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e022dfddae87fa3a8a09bc5b666ab67616d00001e024a800fb5499fda0849af7f89ab67616d00001e02a492203c6bb696640e89665bab67616d00001e02a633718a1d28f157193bd865",
            "link": "https://open.spotify.com/playlist/7CC4i3OFpdHvDl7n6FLPFg"
        },
        {
            "id": "6PLqZqbcUT4SxrXsWo2ak5",
            "navn": "BEST OF IRON MAIDEN 🤟",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c16cf63fd024f26ec827f9504",
            "link": "https://open.spotify.com/playlist/6PLqZqbcUT4SxrXsWo2ak5"
        },
        {
            "id": "6FJ7Ore6JnFXCG1l8D2kUV",
            "navn": "Iron Maiden - Best Of",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8421feef65f7e1d316ea879feb",
            "link": "https://open.spotify.com/playlist/6FJ7Ore6JnFXCG1l8D2kUV"
        },
        {
            "id": "2UvKcMkEbvicPLpus1dyKc",
            "navn": "Iron Maiden - Official Playlist",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da844b4bac4289e9020d9e4f01f1",
            "link": "https://open.spotify.com/playlist/2UvKcMkEbvicPLpus1dyKc"
        },
        {
            "id": "0DUWDo4Vx42FVJmKUjUGKR",
            "navn": "Iron Maiden - All Albums",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cf0ca326c801319bd372a6f52",
            "link": "https://open.spotify.com/playlist/0DUWDo4Vx42FVJmKUjUGKR"
        },
        {
            "id": "2XIMCmxZ2wYhpaE8rpNCNX",
            "navn": "IRON MAIDEN Setlist Run For Your Lives World Tour 2025 - 2026",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72caa1557a1dc62cf0ddb21ce48",
            "link": "https://open.spotify.com/playlist/2XIMCmxZ2wYhpaE8rpNCNX"
        },
        {
            "id": "6zYO2j4LaUXBdpX3lrQlFH",
            "navn": "IRON MAIDEN SET LIST 2026",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da840df232b6346ab836710f57ac",
            "link": "https://open.spotify.com/playlist/6zYO2j4LaUXBdpX3lrQlFH"
        }
    ],
    "Slipknot": [
        {
            "id": "764w1cK27dZD9mGSgNXhFH",
            "navn": "Best of slipknot",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cc67d606aef4c4f44c486c3cd",
            "link": "https://open.spotify.com/playlist/764w1cK27dZD9mGSgNXhFH"
        },
        {
            "id": "7wmCteyhg5wUqxz6qHsjNx",
            "navn": "Korn, Slipknot, Limp Bizkit, System of A Down, Marilyn Manson, Papa Roach Playlist",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024e492e787ed64de43c3a3a21ab67616d00001e026a64f9b4a4909f3c86e4572aab67616d00001e026b3463e7160d333ada4b175aab67616d00001e02c65f8d04502eeddbdd61fa71",
            "link": "https://open.spotify.com/playlist/7wmCteyhg5wUqxz6qHsjNx"
        },
        {
            "id": "3F243br5Qm5npQ1AXt4agj",
            "navn": "Slipknot BANGERS 🗣‼️",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e026272409a1daa589d5626ba9dab67616d00001e02a2068bbfe06e5227c091cf3dab67616d00001e02a62eefef8ee83d5e09aa8331ab67616d00001e02c9fb2f3be56b2385ef4221a2",
            "link": "https://open.spotify.com/playlist/3F243br5Qm5npQ1AXt4agj"
        },
        {
            "id": "59qH1AchfVVaQB1m0AKWqx",
            "navn": "All slipknot songs ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e026b3463e7160d333ada4b175aab67616d00001e0281e0d9617e70d75e7ae11fa6ab67616d00001e02a62eefef8ee83d5e09aa8331ab67616d00001e02c9fb2f3be56b2385ef4221a2",
            "link": "https://open.spotify.com/playlist/59qH1AchfVVaQB1m0AKWqx"
        },
        {
            "id": "50SgTaPk2bQGjVDlCN0BMm",
            "navn": "Slipknot: The Complete Collection",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8406e2e1ba7693ca7972749e89",
            "link": "https://open.spotify.com/playlist/50SgTaPk2bQGjVDlCN0BMm"
        },
        {
            "id": "6wGrL2UvD2EAvXx8mSOBvJ",
            "navn": "Slipknot Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e026272409a1daa589d5626ba9dab67616d00001e026b3463e7160d333ada4b175aab67616d00001e02a62eefef8ee83d5e09aa8331ab67616d00001e02e7fbc0883149094912559f2c",
            "link": "https://open.spotify.com/playlist/6wGrL2UvD2EAvXx8mSOBvJ"
        },
        {
            "id": "1wCSSCyVieHSe22FPF9ofQ",
            "navn": "90's/2000's Nu Metal",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da845df4e95e96ec63545b7d4f78",
            "link": "https://open.spotify.com/playlist/1wCSSCyVieHSe22FPF9ofQ"
        }
    ],
    "System Of A Down": [
        {
            "id": "7a7lYXmNtpBqfG3Bh5bu3j",
            "navn": "SYSTEM OF A DOWN - BEST SONGS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0207bc7d2a745636c356b4d0aaab67616d00001e02c65f8d04502eeddbdd61fa71ab67616d00001e02f5e7b2e5adaa87430a3eccffab67616d00001e02ffffd390ca4b699c8702840e",
            "link": "https://open.spotify.com/playlist/7a7lYXmNtpBqfG3Bh5bu3j"
        },
        {
            "id": "7wmCteyhg5wUqxz6qHsjNx",
            "navn": "Korn, Slipknot, Limp Bizkit, System of A Down, Marilyn Manson, Papa Roach Playlist",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024e492e787ed64de43c3a3a21ab67616d00001e026a64f9b4a4909f3c86e4572aab67616d00001e026b3463e7160d333ada4b175aab67616d00001e02c65f8d04502eeddbdd61fa71",
            "link": "https://open.spotify.com/playlist/7wmCteyhg5wUqxz6qHsjNx"
        },
        {
            "id": "0vT3058jTdtu1gL56TwV8L",
            "navn": "System of a Down (all songs)",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0207bc7d2a745636c356b4d0aaab67616d00001e024e7ff4a30597e57f5bc988f9ab67616d00001e027cf4c0d42c5b62c9deebdcd8ab67616d00001e02c65f8d04502eeddbdd61fa71",
            "link": "https://open.spotify.com/playlist/0vT3058jTdtu1gL56TwV8L"
        },
        {
            "id": "4cM5SwhyB1MQAnNt0onyu8",
            "navn": "The Best of System Of A Down",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c32fa6aefbc087c392ae6a489",
            "link": "https://open.spotify.com/playlist/4cM5SwhyB1MQAnNt0onyu8"
        },
        {
            "id": "3LVIJYrOvdplhLGtwynxvD",
            "navn": "System Of A Down Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e025d4bd2c345c95e847b586403ab67616d00001e026e996745f2c7b8036abef213ab67616d00001e02c4f52ef8782f0e8ede4c1aafab67616d00001e02f5e7b2e5adaa87430a3eccff",
            "link": "https://open.spotify.com/playlist/3LVIJYrOvdplhLGtwynxvD"
        },
        {
            "id": "1accz8uUPu5zsuHaXzoLIx",
            "navn": "System Of A Down: Complete Collection",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c2e440dfc8c6cac002b164b3c",
            "link": "https://open.spotify.com/playlist/1accz8uUPu5zsuHaXzoLIx"
        },
        {
            "id": "2w5oXCkfLF6nDY6YA7gjXN",
            "navn": "System of a Down - All Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0207bc7d2a745636c356b4d0aaab67616d00001e027cf4c0d42c5b62c9deebdcd8ab67616d00001e02c65f8d04502eeddbdd61fa71ab67616d00001e02f5e7b2e5adaa87430a3eccff",
            "link": "https://open.spotify.com/playlist/2w5oXCkfLF6nDY6YA7gjXN"
        }
    ],
    "Morgan Wallen": [
        {
            "id": "1IDnZClgWNpmvGaZcqcqBr",
            "navn": "Morgan Wallen Greatest Hits",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c7623090d4abc5967b3dd6f15",
            "link": "https://open.spotify.com/playlist/1IDnZClgWNpmvGaZcqcqBr"
        },
        {
            "id": "7krhhL9zbK6OI3Ml8rzCOS",
            "navn": "MORGAN WALLEN ALL SONGS",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c2f22732d26577a204d23cc8c",
            "link": "https://open.spotify.com/playlist/7krhhL9zbK6OI3Ml8rzCOS"
        },
        {
            "id": "4mEOstPCrjhDl484rH7TH7",
            "navn": "Morgan Wallen New Releases 🔥",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84c24d91dd9c325c53dd28a32b",
            "link": "https://open.spotify.com/playlist/4mEOstPCrjhDl484rH7TH7"
        },
        {
            "id": "18U8l4WZusA3mRr2Lq1Gn9",
            "navn": "ALL MORGAN WALLEN SONGS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0235ea219ce47813b5e2dc3745ab67616d00001e024cf3f116ed6e3f294376d03aab67616d00001e02a70a80359930eea5bfdf11f5ab67616d00001e02c37a94d92b0a874ba2419ed7",
            "link": "https://open.spotify.com/playlist/18U8l4WZusA3mRr2Lq1Gn9"
        },
        {
            "id": "4fho9qBYzR8nnSrkx33dLQ",
            "navn": "Morgan Wallen Setlist 2027  (Updated)",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c0a3c3182b09aee32d46bbc4e",
            "link": "https://open.spotify.com/playlist/4fho9qBYzR8nnSrkx33dLQ"
        },
        {
            "id": "464qefaxV4RfCteotvr3ge",
            "navn": "Morgan Wallen:  The Complete Collection",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c4342395304dd509f6124f61e",
            "link": "https://open.spotify.com/playlist/464qefaxV4RfCteotvr3ge"
        }
    ],
    "Zach Bryan": [
        {
            "id": "53lN6PC4QxIQBuhvwYkem5",
            "navn": "Zach Bryan Most Popular!",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da843ee621ba7f87f1179194f057",
            "link": "https://open.spotify.com/playlist/53lN6PC4QxIQBuhvwYkem5"
        },
        {
            "id": "14uPtGta1PSg6w2yv5MdTu",
            "navn": "best zach bryan songs ",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da842aaa3b5097ca53d80e2ca6b6",
            "link": "https://open.spotify.com/playlist/14uPtGta1PSg6w2yv5MdTu"
        },
        {
            "id": "4RxT0nGZMke4A4nu3pPWSE",
            "navn": "All Zach Bryan Songs",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da846621771d2f7debd114b941af",
            "link": "https://open.spotify.com/playlist/4RxT0nGZMke4A4nu3pPWSE"
        },
        {
            "id": "3gCW7LO32LAq8mc7dW0uwa",
            "navn": "Zach Bryan Setlist 2026 - With Heaven On Tour",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84b260b217c410408d43f6c1a6",
            "link": "https://open.spotify.com/playlist/3gCW7LO32LAq8mc7dW0uwa"
        },
        {
            "id": "2DgoeFFvaZn8W1riJYEIsJ",
            "navn": "ZACH BRYAN ULTIMATE PLAYLIST",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cc048156e1e18545c9d46c975",
            "link": "https://open.spotify.com/playlist/2DgoeFFvaZn8W1riJYEIsJ"
        },
        {
            "id": "27decQMHXqLjPRm4sILfE1",
            "navn": "Zach Bryan - Complete Collection (All Songs)",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cd47d1e2f8a14f04bbc7a2020",
            "link": "https://open.spotify.com/playlist/27decQMHXqLjPRm4sILfE1"
        },
        {
            "id": "6ZHdkzp8XK443k26dbvZuD",
            "navn": "Zach Bryan Concert (live versions)",
            "billede": "https://i.scdn.co/image/ab67616d00001e029eab514a9400ed0aea2d5850",
            "link": "https://open.spotify.com/playlist/6ZHdkzp8XK443k26dbvZuD"
        }
    ],
    "Luke Combs": [
        {
            "id": "0MOtYSEF9q9neD8ktLwCNQ",
            "navn": "Luke Combs greatest hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0216cb49f1a78e4338f07a6d0aab67616d00001e026f555ba312f3317dcbaa2cb9ab67616d00001e02c0a726265d861a6d8ff42c6fab67616d00001e02c6a44ae5693d153d2c331546",
            "link": "https://open.spotify.com/playlist/0MOtYSEF9q9neD8ktLwCNQ"
        },
        {
            "id": "5GaPMui7siLtbG8eIsPGmS",
            "navn": "Luke Combs • Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02493d0a872c97a661b9606e62ab67616d00001e0289b26d4201d9aa5d65000dabab67616d00001e02a456620e42fb68e8976c91b5ab67616d00001e02a8386711c6f52e6f99cde791",
            "link": "https://open.spotify.com/playlist/5GaPMui7siLtbG8eIsPGmS"
        },
        {
            "id": "5sEM3oiygrXyRP2USzyDGs",
            "navn": "Luke Combs - New Album The Way I Am & More",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da841523ad4ea4a65eb4b4f6febb",
            "link": "https://open.spotify.com/playlist/5sEM3oiygrXyRP2USzyDGs"
        },
        {
            "id": "6GpjcRP6Cs6jJF2zjv6kyS",
            "navn": "Luke Combs Setlist 2026",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da841fb68661ae4f1e988cbd4b5f",
            "link": "https://open.spotify.com/playlist/6GpjcRP6Cs6jJF2zjv6kyS"
        },
        {
            "id": "2DrTOnk0mivNnTEXe7byxd",
            "navn": "Luke Combs 2027 Setlist",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0212a1dd8db4de62f6e146a43bab67616d00001e02493d0a872c97a661b9606e62ab67616d00001e0298d0214b1742dbf61de5888eab67616d00001e02a456620e42fb68e8976c91b5",
            "link": "https://open.spotify.com/playlist/2DrTOnk0mivNnTEXe7byxd"
        },
        {
            "id": "6mACywjstpl5WfK7bNQLew",
            "navn": "Country Coffee Mornings ☕️",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84c2aa7a283d84f65c4ff93ee2",
            "link": "https://open.spotify.com/playlist/6mACywjstpl5WfK7bNQLew"
        },
        {
            "id": "2u0s9nWFDl0qaj95cuc7dR",
            "navn": "Country Music Workout 2027 💪🏽",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c6a9f8222ac46d8e3969e222c",
            "link": "https://open.spotify.com/playlist/2u0s9nWFDl0qaj95cuc7dR"
        }
    ],
    "Dolly Parton": [
        {
            "id": "6vWJ7MMxKw8PGtkJzz5Asf",
            "navn": "The 50 Best Dolly Parton Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02220f3b1f40e3276662155f16ab67616d00001e027fad1327fda63bea0e059072ab67616d00001e02cadaeb40592dbf56778a2313ab67616d00001e02f6b59b662ca7c409822302e9",
            "link": "https://open.spotify.com/playlist/6vWJ7MMxKw8PGtkJzz5Asf"
        },
        {
            "id": "6VljeQfMpY2eHerhpL606y",
            "navn": "Dolly Parton Christmas",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c2f0556b80b85a9d085757011",
            "link": "https://open.spotify.com/playlist/6VljeQfMpY2eHerhpL606y"
        },
        {
            "id": "43gidxMq8gt9dClWih5Kb3",
            "navn": "Dolly Parton - Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cec1d4fe7357adbedd2c78c95",
            "link": "https://open.spotify.com/playlist/43gidxMq8gt9dClWih5Kb3"
        },
        {
            "id": "0eNKJmHbUXXTKBc3NIrOrn",
            "navn": "Country Christmas 2026 🎄🤠",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cab61330cd39ddfb8f2117dbb",
            "link": "https://open.spotify.com/playlist/0eNKJmHbUXXTKBc3NIrOrn"
        },
        {
            "id": "4FqS88p5VnSaoFzaFvo7na",
            "navn": "Dolly Parton Duets & Collabs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c40908cf98e6599ff331aa820",
            "link": "https://open.spotify.com/playlist/4FqS88p5VnSaoFzaFvo7na"
        }
    ],
    "Arctic Monkeys": [
        {
            "id": "5Bgt3TfosjXGKkrnVTL050",
            "navn": "Arctic monkeys 🎀",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c29b1ee12043d22ca2cf10a0d",
            "link": "https://open.spotify.com/playlist/5Bgt3TfosjXGKkrnVTL050"
        },
        {
            "id": "50qdxUa0Er3zY623z4eoho",
            "navn": "sexiest arctic monkeys songs to exist",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84895c1d6b8facdb702ad0c739",
            "link": "https://open.spotify.com/playlist/50qdxUa0Er3zY623z4eoho"
        },
        {
            "id": "2q1JLhxSlgERmVONFzh91k",
            "navn": "Artic Monkeys x Chase Atlantic x The neighborhood",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024ae1c4c5c45aabe565499163ab67616d00001e025260c62db020e5861a51556dab67616d00001e02c6853bb1af2bed82d15918f4ab67616d00001e02c8a2b0b665bd9cb8da378234",
            "link": "https://open.spotify.com/playlist/2q1JLhxSlgERmVONFzh91k"
        },
        {
            "id": "2z3KAnxKrS9egrZgctHdBr",
            "navn": "fall but like in an arctic monkey’s way",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020c8ac83035e9588e8ad34b90ab67616d00001e024ae1c4c5c45aabe565499163ab67616d00001e02511b07369101734098b14b0dab67616d00001e0258267bd34420a00d5cf83a49",
            "link": "https://open.spotify.com/playlist/2z3KAnxKrS9egrZgctHdBr"
        },
        {
            "id": "0mQbGXAlmsI3T2Vyfa0IVd",
            "navn": "Sex Playlist 👅💦Hottest Bedroom Music🔞 (Isabel LaRosa, Montell Fish, Two feet, The Neighbourhood",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ce7bb495a5a6f704edc6a701",
            "link": "https://open.spotify.com/playlist/0mQbGXAlmsI3T2Vyfa0IVd"
        },
        {
            "id": "6aNRTLY2ODuKrb1WnWGvil",
            "navn": "Best of artic monkeys",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0207823ee6237208c835802663ab67616d00001e020c8ac83035e9588e8ad34b90ab67616d00001e0217997aeea63f3135e3c07e09ab67616d00001e024ae1c4c5c45aabe565499163",
            "link": "https://open.spotify.com/playlist/6aNRTLY2ODuKrb1WnWGvil"
        }
    ],
    "The Marías": [
        {
            "id": "3od3WrDeXiWgRdhkCLmp6r",
            "navn": "best of the marias 🌀",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020924b9c6232d2348d4efa0dcab67616d00001e02657d6776f64aa731c8d1748bab67616d00001e027fd42afaffee501a5872592dab67616d00001e028aa339341a0b0c813909c831",
            "link": "https://open.spotify.com/playlist/3od3WrDeXiWgRdhkCLmp6r"
        },
        {
            "id": "0X3W1er77DJUdGfVDar0xx",
            "navn": "THE MARÍAS PLAYLIST",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cd9c40ffe177c6f05a63ef144",
            "link": "https://open.spotify.com/playlist/0X3W1er77DJUdGfVDar0xx"
        },
        {
            "id": "4mWd9ZVlasiUwL4yza0Of0",
            "navn": "beabadoobee, laufey, the marias, faye webster, daniel caesar, pink pantheress, clairo, frank ocean",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72caa6ce627d19e53551baec8ee",
            "link": "https://open.spotify.com/playlist/4mWd9ZVlasiUwL4yza0Of0"
        },
        {
            "id": "2lap2my3IAFwdDXBR5hMcQ",
            "navn": "The Marías - All Songs ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c43f27cd1602d3cd74e4cfe35",
            "link": "https://open.spotify.com/playlist/2lap2my3IAFwdDXBR5hMcQ"
        },
        {
            "id": "7s9JjsrMJ46wiFcc9rrinT",
            "navn": "The Marías best songs 😍🙏",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cd2b53fc2205acee9795409f0",
            "link": "https://open.spotify.com/playlist/7s9JjsrMJ46wiFcc9rrinT"
        }
    ],
    "Justice": [
        {
            "id": "2bOVhHjbnVxPHzVcpqZ4fv",
            "navn": "My Only Vice - The Weeknd, Justice",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da849a4acc4fb4883cbc72d35773",
            "link": "https://open.spotify.com/playlist/2bOVhHjbnVxPHzVcpqZ4fv"
        },
        {
            "id": "4f9GQigPMCuMut8NJvELYH",
            "navn": "Justice / GTA6",
            "billede": "https://i.scdn.co/image/ab67616d00001e024c4af9f49f2c276dca687ced",
            "link": "https://open.spotify.com/playlist/4f9GQigPMCuMut8NJvELYH"
        },
        {
            "id": "1WsQelgKiiSpg50pyKcHOx",
            "navn": "Justice Essentials Playlist ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c77eb3fa8582acfdf18bd02d6",
            "link": "https://open.spotify.com/playlist/1WsQelgKiiSpg50pyKcHOx"
        },
        {
            "id": "2UUgO8glGiA9Yb1EYUPA4c",
            "navn": "Justice x Tame Impala",
            "billede": "https://i.scdn.co/image/ab67616d00001e02c768df472fddb34f4ebf2347",
            "link": "https://open.spotify.com/playlist/2UUgO8glGiA9Yb1EYUPA4c"
        },
        {
            "id": "4e6WMuMP2Rs8SfEiK3ABQB",
            "navn": "Justice Complete Discography",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ea6da120d53ffe578970afcd",
            "link": "https://open.spotify.com/playlist/4e6WMuMP2Rs8SfEiK3ABQB"
        }
    ],
    "Tame Impala": [
        {
            "id": "5HpkkM0bOPDUgLcho7nCoZ",
            "navn": "tame impala best songs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cfdd5c34221c475b4c9dc2178",
            "link": "https://open.spotify.com/playlist/5HpkkM0bOPDUgLcho7nCoZ"
        },
        {
            "id": "4BwxfIXr8s4HctJYXUToFr",
            "navn": "Tame Impala Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0262100064780b1d919a95fcf4ab67616d00001e027582716b3666a5235d5af4eaab67616d00001e029b9b36b0e22870b9f542d937ab67616d00001e029e1cfc756886ac782e363d79",
            "link": "https://open.spotify.com/playlist/4BwxfIXr8s4HctJYXUToFr"
        },
        {
            "id": "5hcSPlLy4cI7qO5pVZE8El",
            "navn": "DON TOLIVER - CAN WE DANCE (ft Tame Impala) - NITROUS",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c743d381393f05d09ef5bbfa7",
            "link": "https://open.spotify.com/playlist/5hcSPlLy4cI7qO5pVZE8El"
        },
        {
            "id": "4wmXlb759ceIV2O4JRWjSo",
            "navn": "Tame Impala Complete",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72ceab552ee34feabfe2e6f36aa",
            "link": "https://open.spotify.com/playlist/4wmXlb759ceIV2O4JRWjSo"
        },
        {
            "id": "50uj9Ll8G8YW461dYSiDWA",
            "navn": "Tame Impala Bangers 🤷",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02370c12f82872c9cfaee80193ab67616d00001e0258267bd34420a00d5cf83a49ab67616d00001e02730e327760fe592ad69bf18eab67616d00001e029e1cfc756886ac782e363d79",
            "link": "https://open.spotify.com/playlist/50uj9Ll8G8YW461dYSiDWA"
        },
        {
            "id": "5Byo8dgM4gqO6PeatNP6dH",
            "navn": "Tame Impala Setlist 2027 Deadbeat Tour",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72ce0b1a18a0694aebf0e515263",
            "link": "https://open.spotify.com/playlist/5Byo8dgM4gqO6PeatNP6dH"
        }
    ],
    "Mac DeMarco": [
        {
            "id": "5wBsGgkqCN20XOCnUVf5zz",
            "navn": "Mac DeMarco Playlist ",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e029d377496c6bc8724b521222dab67616d00001e029f1b21f21b13ff2d3e891f6bab67616d00001e02b395acedffa5fa8e7696aea2ab67616d00001e02ec6e9c13eeed14eedbd5f7c9",
            "link": "https://open.spotify.com/playlist/5wBsGgkqCN20XOCnUVf5zz"
        },
        {
            "id": "3d53wRBZU6H7w2bDWsKI0T",
            "navn": "Best Mac Demarco Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e029f1b21f21b13ff2d3e891f6bab67616d00001e02b395acedffa5fa8e7696aea2ab67616d00001e02e9f3700dc3d895b659d88192ab67616d00001e02ec6e9c13eeed14eedbd5f7c9",
            "link": "https://open.spotify.com/playlist/3d53wRBZU6H7w2bDWsKI0T"
        },
        {
            "id": "5yd2htckeWR7ZyFcnuDwR8",
            "navn": "tv girl, mac demarco, tame impala, cas, lana del rey",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0232f5fec7a879ed6ef28f0dfdab67616d00001e026b701428ed4c6e053902174aab67616d00001e029f1b21f21b13ff2d3e891f6bab67616d00001e02e1bc1af856b42dd7fdba9f84",
            "link": "https://open.spotify.com/playlist/5yd2htckeWR7ZyFcnuDwR8"
        },
        {
            "id": "6JdqayoBi1vzlQkc0ZGjv1",
            "navn": "A Mac DeMarco Christmas",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02292a3767391b5767f95e708fab67616d00001e0230dc6027fd140c7ba68e900cab67616d00001e025e8ed9b5848e7139dc087c48ab67616d00001e027459a0913548d00ff4455259",
            "link": "https://open.spotify.com/playlist/6JdqayoBi1vzlQkc0ZGjv1"
        },
        {
            "id": "6kAFjjoUQADd5xm3JL7sBy",
            "navn": "TRIPPY MUSIC 🌿🍃(ON THE LEVEL, 9AM IN CALABASAS, TELL EM, ASTROTHUNDER, CHAMBER OF REFLECTION, NANG",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cdff0bb9dc6f191c6da2be4c5",
            "link": "https://open.spotify.com/playlist/6kAFjjoUQADd5xm3JL7sBy"
        },
        {
            "id": "35rPbJkZRgjiVtGQNvtgHJ",
            "navn": "Mac DeMarco type music",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e023fe10c957fc57e5dd7c1db24ab67616d00001e0240faefaf8ebe0e1564c60faaab67616d00001e02c3545bbe806b845c2b52bc20ab67616d00001e02ec6e9c13eeed14eedbd5f7c9",
            "link": "https://open.spotify.com/playlist/35rPbJkZRgjiVtGQNvtgHJ"
        },
        {
            "id": "17ofLWZrP3JfFxlnDI4BWf",
            "navn": "Best of Mac DeMarco",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c555c1709f1d209f8baaadf8b",
            "link": "https://open.spotify.com/playlist/17ofLWZrP3JfFxlnDI4BWf"
        }
    ],
    "Bob Marley & The Wailers": [
        {
            "id": "13mSKGefyqQctAigf2Eejm",
            "navn": "Bob Marley Greatest Hits 2026",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c770bd4f6dc9810dbc4cafd7a",
            "link": "https://open.spotify.com/playlist/13mSKGefyqQctAigf2Eejm"
        },
        {
            "id": "24plp0jy5ZIgbwd6FWa795",
            "navn": "Bob Marley & The Wailers – Legend - The Best Of Bob Marley And The Wailers",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e021c40418d1c37d727e8e91b04ab67616d00001e022472544246a04774b4a4fd4aab67616d00001e02413a6c2c7b296d98171e5e21ab67616d00001e02811bfdc4f55b3a7484524aaf",
            "link": "https://open.spotify.com/playlist/24plp0jy5ZIgbwd6FWa795"
        },
        {
            "id": "1iNpYNuHz2Q2JXgilVxyjB",
            "navn": "YG Marley- Praise Jah In the Moonlight",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c152e53a01f7da530f8994eba",
            "link": "https://open.spotify.com/playlist/1iNpYNuHz2Q2JXgilVxyjB"
        },
        {
            "id": "4v78hm7QOX9Qw59gWPp1fF",
            "navn": "Bob Marley Greatest Hits ",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84dcd3e0ed573ef0bfb9748011",
            "link": "https://open.spotify.com/playlist/4v78hm7QOX9Qw59gWPp1fF"
        },
        {
            "id": "6urh5MJeKxeDv5lYpf2Uyp",
            "navn": "Bob Marley thank you lord",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e023dad91f4a796045ac25496f3ab67616d00001e0240acb08c509c455c9d4a0561ab67616d00001e026c8e68955407f9b14c06b7c4ab67616d00001e026e70fa0bb3c11339c1a07415",
            "link": "https://open.spotify.com/playlist/6urh5MJeKxeDv5lYpf2Uyp"
        }
    ],
    "Shaggy": [
        {
            "id": "26k45owlwp8ShfmKduUBkO",
            "navn": "Shaggy - Greatest hits",
            "billede": "https://i.scdn.co/image/ab67616d00001e02da2ce3d9cde5079895ff1df8",
            "link": "https://open.spotify.com/playlist/26k45owlwp8ShfmKduUBkO"
        },
        {
            "id": "7M5epDdbVaUEvYXrxph9gy",
            "navn": "Shaggy Greatest Hits ~ Best Songs Of 80s 90s Old Music Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0211394cad51642144dc4014b3ab67616d00001e022524247a34b368c436296272ab67616d00001e029449f9491c364d28a9668e17ab67616d00001e029791e400bf42ca4130a11ae9",
            "link": "https://open.spotify.com/playlist/7M5epDdbVaUEvYXrxph9gy"
        },
        {
            "id": "3rqQmTJvh6RlLlEQIViJZH",
            "navn": "SHAGGY, DON OMAR, SEAN PAUL...",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0205043a74b708ade6d006ba0cab67616d00001e023c91d328c912c112858e8b94ab67616d00001e02d6ab2ff415cc6b28ab27ac5dab67616d00001e02df82ce803b2a84ce68e66e6d",
            "link": "https://open.spotify.com/playlist/3rqQmTJvh6RlLlEQIViJZH"
        },
        {
            "id": "634akEbNkMXZy9WRM5qIiT",
            "navn": "2000's Booty Shakers",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e023ba0e7112f965bfda72b1c5bab67616d00001e02aa119fab1d342e3a7e4ddb2cab67616d00001e02abba73f5c24c0066908196e1ab67616d00001e02f7f74100d5cc850e01172cbf",
            "link": "https://open.spotify.com/playlist/634akEbNkMXZy9WRM5qIiT"
        },
        {
            "id": "3JiacBNFJOK9ZBVuj34Ehf",
            "navn": "Shaggy Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e027750146aac26aade0a867913ab67616d00001e029449f9491c364d28a9668e17ab67616d00001e02a7ad64a69a42647de9dd0dadab67616d00001e02a8b9f97b9ea065b9a857e93f",
            "link": "https://open.spotify.com/playlist/3JiacBNFJOK9ZBVuj34Ehf"
        },
        {
            "id": "3TZb9OGNZ26rZHjLkKuUgN",
            "navn": "🔥!SHAGGY!🔥",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02340c15f773bedce4ea64cb50ab67616d00001e027debc5955942c34c1303337cab67616d00001e02eb0cbbd018c6a3b451ed1bb2ab67616d00001e02f8558e8b0ceb521977e4c5bf",
            "link": "https://open.spotify.com/playlist/3TZb9OGNZ26rZHjLkKuUgN"
        }
    ],
    "UB40": [
        {
            "id": "2sF3XmKykZyV3K3b2cS77T",
            "navn": "UB40 (Greatest Hits)",
            "billede": "https://i.scdn.co/image/ab67616d00001e02f1dd69d7399290cc25324706",
            "link": "https://open.spotify.com/playlist/2sF3XmKykZyV3K3b2cS77T"
        },
        {
            "id": "0y4ZpXnsmB1InJPiPTK857",
            "navn": "UB40 MEJORES EXITOS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0228fc1c4ca395c4a2ffa31a47ab67616d00001e022dc219f646be779b0e43a36bab67616d00001e02dfeb2eb5f36d7879dec30874ab67616d00001e02f1dd69d7399290cc25324706",
            "link": "https://open.spotify.com/playlist/0y4ZpXnsmB1InJPiPTK857"
        },
        {
            "id": "3oHP7U2qwPVPPE5rbE6PfT",
            "navn": "REGGAE  TOP HITS",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c97fe5a18cab6cecbeb95dd7b",
            "link": "https://open.spotify.com/playlist/3oHP7U2qwPVPPE5rbE6PfT"
        },
        {
            "id": "706MqbmXAGaCn1yO8mSu7R",
            "navn": "UB40 All Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0228fc1c4ca395c4a2ffa31a47ab67616d00001e022dc219f646be779b0e43a36bab67616d00001e02678217496fb787a68f14f8afab67616d00001e02ac36739ab6c641370c7c7686",
            "link": "https://open.spotify.com/playlist/706MqbmXAGaCn1yO8mSu7R"
        },
        {
            "id": "6BSEeiXBZYpqU6GnkvdEDm",
            "navn": "UB40 exitos",
            "billede": "https://i.scdn.co/image/ab67616d00001e028949d9805df054b4bc9cd563",
            "link": "https://open.spotify.com/playlist/6BSEeiXBZYpqU6GnkvdEDm"
        },
        {
            "id": "66hXZLCNq5EcTGn8Oh81sK",
            "navn": "UB40 Setlist 2026",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0228fc1c4ca395c4a2ffa31a47ab67616d00001e02d32be116ce022ea732eb247fab67616d00001e02dfeb2eb5f36d7879dec30874ab67616d00001e02f1dd69d7399290cc25324706",
            "link": "https://open.spotify.com/playlist/66hXZLCNq5EcTGn8Oh81sK"
        }
    ],
    "Amy Winehouse": [
        {
            "id": "7hp6VXS4BXHbgYNEBTFYul",
            "navn": "BEST OF AMY WINEHOUSE💚",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c969532eb004181f1543d51b8",
            "link": "https://open.spotify.com/playlist/7hp6VXS4BXHbgYNEBTFYul"
        },
        {
            "id": "57EtSaU22Hw1OmL2NaKsCV",
            "navn": "Amy Winehouse Best Of",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72ce1d0a0ae240dd5676f60e37d",
            "link": "https://open.spotify.com/playlist/57EtSaU22Hw1OmL2NaKsCV"
        },
        {
            "id": "63KslZF324m8Js6R4iM9wg",
            "navn": "AMY WINEHOUSE Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020ffc7fde438a5c016db8c5f9ab67616d00001e024b6583b0a1505e40779faec6ab67616d00001e02cb726b11210be585dbe11b0fab67616d00001e02f107906afa29f6f453d08f76",
            "link": "https://open.spotify.com/playlist/63KslZF324m8Js6R4iM9wg"
        },
        {
            "id": "7q6WbHz7VugclibZwFtzSt",
            "navn": "amy winehouse vibes 🚬",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c175a6e51493306677e810fd0",
            "link": "https://open.spotify.com/playlist/7q6WbHz7VugclibZwFtzSt"
        },
        {
            "id": "11IEpWK4LyUQoBu75lK5zA",
            "navn": "Amy Winehouse Christmas",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02339d05408707a71691264c8cab67616d00001e0256849c42c652a7e4025fd6ebab67616d00001e027f0f9007ecec7225b8594d7bab67616d00001e02eebf685888d59949f405b0d8",
            "link": "https://open.spotify.com/playlist/11IEpWK4LyUQoBu75lK5zA"
        },
        {
            "id": "7MyrSTqQUaZfUr6H7syxyR",
            "navn": "The Best of Amy Winehouse - Greatest Hits ",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cc691e58a7010d6066b79adce",
            "link": "https://open.spotify.com/playlist/7MyrSTqQUaZfUr6H7syxyR"
        }
    ],
    "Mark Ronson": [
        {
            "id": "2eRGJx5E8wvHPaH4byD00f",
            "navn": "Uptown Funk (feat. Bruno Mars) Mark Ronson Bruno Mars  Girls hit your hallelujah (Woo) 'Cause uptown",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da842946fb488823a195621da876",
            "link": "https://open.spotify.com/playlist/2eRGJx5E8wvHPaH4byD00f"
        },
        {
            "id": "0Q80xsodXg0SFOyfUjA84G",
            "navn": "BEST OF: Mark Ronson",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024e1ce5c19325a80d8300cb64ab67616d00001e026a5beb0500ad6e3b0f7aea22ab67616d00001e029860171ddfee17f77a570cf6ab67616d00001e02de087ae2924d2c1654f60d74",
            "link": "https://open.spotify.com/playlist/0Q80xsodXg0SFOyfUjA84G"
        },
        {
            "id": "5ZYVsf2cyH2yk4hDFSvF00",
            "navn": "Produced By Mark Ronson",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e021404b8bb1a8c25e1ca02137dab67616d00001e02aa6eab82ec3dc8174f39b2fcab67616d00001e02e58775d8015f2ea0b85dc57dab67616d00001e02f2b6c0a03bd223b344f67ff9",
            "link": "https://open.spotify.com/playlist/5ZYVsf2cyH2yk4hDFSvF00"
        },
        {
            "id": "2pHJ8HdOXnIk8qKUnI8HTR",
            "navn": "Mark Ronson: Top Tracks ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cc98549b8b2e61861129a5511",
            "link": "https://open.spotify.com/playlist/2pHJ8HdOXnIk8qKUnI8HTR"
        }
    ],
    "Olivia Dean": [
        {
            "id": "71cqs1rorifR2Vch7nnyYh",
            "navn": "Olivia Dean Christmas 🎄 ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c6c6772c1b8f7b861b9342781",
            "link": "https://open.spotify.com/playlist/71cqs1rorifR2Vch7nnyYh"
        },
        {
            "id": "1pMkS4LvFWRCTguXeIWSmt",
            "navn": "Best of Olivia Dean ♥️",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e024ffe04d753f279a3c7640076ab67616d00001e025f7fb7f37396d311f56c15c3ab67616d00001e02b05c07b076354a0542c92544ab67616d00001e02cac9b52107643faf13a7587b",
            "link": "https://open.spotify.com/playlist/1pMkS4LvFWRCTguXeIWSmt"
        },
        {
            "id": "1SQrONlEsizeQyLT04c5QQ",
            "navn": "A Very Olivia Dean Christmas",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84a6cd9df0d348c034dd69bb9b",
            "link": "https://open.spotify.com/playlist/1SQrONlEsizeQyLT04c5QQ"
        },
        {
            "id": "6Ypc5cgntIGW5vZ5w8iAzx",
            "navn": "Olivia Dean Complete",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cfdc81c1bdd2b42a61534f7aa",
            "link": "https://open.spotify.com/playlist/6Ypc5cgntIGW5vZ5w8iAzx"
        }
    ],
    "Marvin Gaye": [
        {
            "id": "7jBkEtXp80vXneXV9B6ydq",
            "navn": "Marvin Gaye's Greatest Hits",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da841f1fc8a1e559461e43c50d2b",
            "link": "https://open.spotify.com/playlist/7jBkEtXp80vXneXV9B6ydq"
        },
        {
            "id": "6UyRbm5dZuqEiVjDyTXC9z",
            "navn": "marvin gaye Yearning",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72c287946897b7e159d0f5ed4bb",
            "link": "https://open.spotify.com/playlist/6UyRbm5dZuqEiVjDyTXC9z"
        },
        {
            "id": "43mVugaGp413FtK2rynMoZ",
            "navn": "marvin gaye type of yearning",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c2d6fcdb8eddca73425bc8a86",
            "link": "https://open.spotify.com/playlist/43mVugaGp413FtK2rynMoZ"
        },
        {
            "id": "2TNTiIqh3fZBFuAoW1cV41",
            "navn": "Best of 70s - 80s R&B Oldies Soul Music Mix / Paradise I Have Within",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c1f4eafac8d0afa9c5864cb3a",
            "link": "https://open.spotify.com/playlist/2TNTiIqh3fZBFuAoW1cV41"
        },
        {
            "id": "4sO83fdki5cuT6RqtVQ3CO",
            "navn": "Marvin Gaye ‎– 18 Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cb15ae296bff5f2110d40a709",
            "link": "https://open.spotify.com/playlist/4sO83fdki5cuT6RqtVQ3CO"
        },
        {
            "id": "3YhO6XSVQ9d72fU8lsqkTE",
            "navn": "Marvin Gaye's 40 best songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0246e859872ed30a898160aeb2ab67616d00001e029173e50e99bdea2400222f02ab67616d00001e02aff6573c5110e0732fbab3d8ab67616d00001e02b36949bee43217351961ffbc",
            "link": "https://open.spotify.com/playlist/3YhO6XSVQ9d72fU8lsqkTE"
        }
    ],
    "Aretha Franklin": [
        {
            "id": "26KQKnFD3nIGCBaygAR2Vq",
            "navn": "Aretha Franklin Greatest Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cb5464ceb3506ffb06054650e",
            "link": "https://open.spotify.com/playlist/26KQKnFD3nIGCBaygAR2Vq"
        },
        {
            "id": "3gxHkxbFiJ5tQwxAJzD7Ug",
            "navn": "Aretha Franklin christmas songs 🎁🎄🎅🎵🎶🎙",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cdccb8d49e3e4eae747aa34dd",
            "link": "https://open.spotify.com/playlist/3gxHkxbFiJ5tQwxAJzD7Ug"
        },
        {
            "id": "4zqwArLhmatQOJcPyByDl4",
            "navn": "100 Motown Classics",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e027363d910cd4220e601582fbaab67616d00001e02a5720a947f234def270bce55ab67616d00001e02b7d69f48b104003377bf6984ab67616d00001e02dabb260cf41a2fbb2c842787",
            "link": "https://open.spotify.com/playlist/4zqwArLhmatQOJcPyByDl4"
        },
        {
            "id": "0UMMtEt5No8Q8vDc6HRMFy",
            "navn": "Aretha Franklin – Gospel Greats",
            "billede": "https://i.scdn.co/image/ab67616d00001e028381327dd7e71fd1e3bccdb5",
            "link": "https://open.spotify.com/playlist/0UMMtEt5No8Q8vDc6HRMFy"
        },
        {
            "id": "3IpPd1KG170tx2NBulFEJ1",
            "navn": "100 Greatest Soul Songs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cd88820680ab6586ff90fff01",
            "link": "https://open.spotify.com/playlist/3IpPd1KG170tx2NBulFEJ1"
        },
        {
            "id": "4ZuX2YvKAlym0a8VozqV1U",
            "navn": "1960s Hits 💥 Classics",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da8444b59ba8b0166fdb63bfc3c8",
            "link": "https://open.spotify.com/playlist/4ZuX2YvKAlym0a8VozqV1U"
        },
        {
            "id": "6r9bBIixCX2Xe0RdKdFKne",
            "navn": "Aretha Franklin Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e023443b2f12a45d9a05b0d7c33ab67616d00001e028402fc9afb457b5d227ba32bab67616d00001e02bcf41b3f72ea060094258cfbab67616d00001e02c0be8d81074db0fa085bcd02",
            "link": "https://open.spotify.com/playlist/6r9bBIixCX2Xe0RdKdFKne"
        }
    ],
    "Green Day": [
        {
            "id": "3HK7ijkfbOD4Qb3OJV4FWv",
            "navn": "Green Day ((Best Of))",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c27213f02fe9a7eadb6a1d3f8",
            "link": "https://open.spotify.com/playlist/3HK7ijkfbOD4Qb3OJV4FWv"
        },
        {
            "id": "6YeN7v8VVLonMbiwCSUA02",
            "navn": "The Best Of Green Day (Greatest Hits)",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0208a1b1e0674086d3f1995e1bab67616d00001e026869f1cd33bf72e00313520dab67616d00001e027f213369d5265a60af5f7e82ab67616d00001e02db89b08034de626ebee6823d",
            "link": "https://open.spotify.com/playlist/6YeN7v8VVLonMbiwCSUA02"
        },
        {
            "id": "2iztJbiCr179klIZJkfy3e",
            "navn": "90's and 00's rock",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0276780a4f7b1ae4ee1038b1f7ab67616d00001e02a8884c298d3fc9b70c4e9196ab67616d00001e02c2ced39899b0d67cd5a724faab67616d00001e02f8f048a5f4749c970078a4fb",
            "link": "https://open.spotify.com/playlist/2iztJbiCr179klIZJkfy3e"
        },
        {
            "id": "1d3rKoroDCWelMNolleSpI",
            "navn": "Green Day (clean)",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0208a1b1e0674086d3f1995e1bab67616d00001e021bb1db39abc18755d7ab2114ab67616d00001e02c2ced39899b0d67cd5a724faab67616d00001e02db89b08034de626ebee6823d",
            "link": "https://open.spotify.com/playlist/1d3rKoroDCWelMNolleSpI"
        },
        {
            "id": "6K5Yozxen8DjFeYqcb1h0o",
            "navn": "2000s Rock and Alternative Hits",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da841842ba1f37ff11d6d0cdf7b2",
            "link": "https://open.spotify.com/playlist/6K5Yozxen8DjFeYqcb1h0o"
        }
    ],
    "blink-182": [
        {
            "id": "72Mk9iMHQqnXCTix22iDJx",
            "navn": "Best of Blink 182",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0215a7914ef11f09b4c537f078ab67616d00001e0251bd11d0313fcff5bd341c5bab67616d00001e02dc9345d794d1e4866d23e5feab67616d00001e02e10b27558b0c5985b5c1c14f",
            "link": "https://open.spotify.com/playlist/72Mk9iMHQqnXCTix22iDJx"
        },
        {
            "id": "4izoqPssSWWbw3h0AGoUpd",
            "navn": "Early 2000s Rock/Alternative/Punk",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e026741ca6e9ba6fdc166037321ab67616d00001e02890ce61533a89e00ce593fcbab67616d00001e029079e678be6b947cc2b3b5c6ab67616d00001e02fbee462a3aa4e7ea05e07aa5",
            "link": "https://open.spotify.com/playlist/4izoqPssSWWbw3h0AGoUpd"
        },
        {
            "id": "5mLZxhafS63u7eIHhpBiyw",
            "navn": "Pop Punk Christmas 💀🎁⛄",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ebdb3a730698245c954c26bf",
            "link": "https://open.spotify.com/playlist/5mLZxhafS63u7eIHhpBiyw"
        },
        {
            "id": "4v6BgF5mA3VfWXXqS3yXap",
            "navn": "Blink 182 Radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02136d7250568820409f8fdd60ab67616d00001e02645606c85724da85f15f6deeab67616d00001e0276f7617e9edb40d42f7094b6ab67616d00001e027b40b2abdbcb8520874f29ed",
            "link": "https://open.spotify.com/playlist/4v6BgF5mA3VfWXXqS3yXap"
        },
        {
            "id": "5r82uAXckTBjjCH7JBTVPb",
            "navn": "Blink-182 All Songs",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020153faf0def5084faabe2b0fab67616d00001e023d3b60439616a720ee90b464ab67616d00001e026da502e35a7a3e48de2b0f74ab67616d00001e0275a98bb95ef4bc7faffc3592",
            "link": "https://open.spotify.com/playlist/5r82uAXckTBjjCH7JBTVPb"
        },
        {
            "id": "7qUUCowRQcF5lDGvWr4KIM",
            "navn": "When We Were Young 2027 Official Playlist",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8416f738cd82fa155eb2c3728e",
            "link": "https://open.spotify.com/playlist/7qUUCowRQcF5lDGvWr4KIM"
        }
    ],
    "The Offspring": [
        {
            "id": "0DAMYfXP61e7TfBGRqbXyc",
            "navn": "THE OFFSPRING - BEST SONGS",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020158cbde70672dd821972907ab67616d00001e022d4c593f0f35672767d881a9ab67616d00001e02890ce61533a89e00ce593fcbab67616d00001e02cbd2ee7dff77bfb2b5f0af52",
            "link": "https://open.spotify.com/playlist/0DAMYfXP61e7TfBGRqbXyc"
        },
        {
            "id": "4kLY5klg0dSWyc2Lv92he4",
            "navn": "Offspring’s Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020158cbde70672dd821972907ab67616d00001e022d4c593f0f35672767d881a9ab67616d00001e02890ce61533a89e00ce593fcbab67616d00001e02cbd2ee7dff77bfb2b5f0af52",
            "link": "https://open.spotify.com/playlist/4kLY5klg0dSWyc2Lv92he4"
        },
        {
            "id": "3uQdgdRC4LNRTtUJFZh50J",
            "navn": "The Offspring: All Songs",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da843c811b9bdc0b739b0215bd8e",
            "link": "https://open.spotify.com/playlist/3uQdgdRC4LNRTtUJFZh50J"
        },
        {
            "id": "73oBGPWqPjfigpJmEFoS9U",
            "navn": "The Offspring radio",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e02053f006079bce979e5fef1e1ab67616d00001e02142116a6c5ed50b5c7c5351eab67616d00001e02a82d10a00b1821ce323645c0ab67616d00001e02ee0285c63a334af9b91fa12b",
            "link": "https://open.spotify.com/playlist/73oBGPWqPjfigpJmEFoS9U"
        },
        {
            "id": "1FjTTnVQjucDFIIT29C5w7",
            "navn": "90s-2000s Pop Punk / Skate Punk / Alt Rock",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da844dc8d2fa42b727c5bb20b680",
            "link": "https://open.spotify.com/playlist/1FjTTnVQjucDFIIT29C5w7"
        },
        {
            "id": "1wl8GlgMELV28gzTaZwAjq",
            "navn": "DadCore 🍺 ",
            "billede": "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cdbe5fdb285291423ec354894",
            "link": "https://open.spotify.com/playlist/1wl8GlgMELV28gzTaZwAjq"
        },
        {
            "id": "45hHnQ5wujqVesdmkM3vG0",
            "navn": "The Offspring Setlist 2026 Tour",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e020158cbde70672dd821972907ab67616d00001e022d4c593f0f35672767d881a9ab67616d00001e02ba12c467b8cc7eb3be9e7d8bab67616d00001e02cb978f4f085587476c600a8b",
            "link": "https://open.spotify.com/playlist/45hHnQ5wujqVesdmkM3vG0"
        }
    ],
    "Ramones": [
        {
            "id": "4kf2AuUVNAj7r668swikki",
            "navn": "RAMONES GREATEST HITS",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cf4b9b82565d44224099fc07b",
            "link": "https://open.spotify.com/playlist/4kf2AuUVNAj7r668swikki"
        },
        {
            "id": "5I5mwpjl75W05p9jLvNWV7",
            "navn": "Xmas Punk : Christmas Punk Rock ",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da8429ae818ffb45d6bc680be2e9",
            "link": "https://open.spotify.com/playlist/5I5mwpjl75W05p9jLvNWV7"
        },
        {
            "id": "5cs51izx3ZXvmupfUOlPpf",
            "navn": "The Ramones Best Of",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72cebc0a29d7c24e5788781e85f",
            "link": "https://open.spotify.com/playlist/5cs51izx3ZXvmupfUOlPpf"
        },
        {
            "id": "40ZGHKGeAjm8tf4sjDhlUb",
            "navn": "Ramones Greatest Hits",
            "billede": "https://mosaic.scdn.co/640/ab67616d00001e0283cea284db8b556ecd696756ab67616d00001e02ce30702f742567fbc3ce7f30ab67616d00001e02d96d36f3b5ee6d8bce0ea1c9ab67616d00001e02db687db0afb257abdee10816",
            "link": "https://open.spotify.com/playlist/40ZGHKGeAjm8tf4sjDhlUb"
        },
        {
            "id": "0lkG04Dbcqodh1GQ7XgUKY",
            "navn": "Ramones Mania (Remastered)",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c5c6fabb3e8b00369fe7bf662",
            "link": "https://open.spotify.com/playlist/0lkG04Dbcqodh1GQ7XgUKY"
        },
        {
            "id": "4aOFWyX3IwCLT9CZoDXbCs",
            "navn": "RAMONES X",
            "billede": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84cbf2ce5973dbf489523e6fd7",
            "link": "https://open.spotify.com/playlist/4aOFWyX3IwCLT9CZoDXbCs"
        }
    ]
};
