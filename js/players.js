const season = "2026/27";
const statsDate = "30 November 2026";

const players = [
    {
        id: 101,
        name: "Erling Haaland",
        nationality: "Norway",
        club: "Manchester City",
        position: "ST",
        goals: 10,
        assists: 0,
        rating: 91,
        value: 180,
        pace: 89,
        shooting: 94,
        passing: 70,
        dribbling: 81,
        defending: 45,
        physical: 92,
        image: "js/assets/haaland.jpeg"
    },
    {
        id: 102,
        name: "Alexander Isak",
        nationality: "Sweden",
        club: "Liverpool",
        position: "ST",
        goals: 7,
        assists: 0,
        rating: 88,
        value: 120,
        pace: 88,
        shooting: 89,
        passing: 78,
        dribbling: 88,
        defending: 40,
        physical: 80,
        image: "js/assets/Isak.jpeg"
    },
    {
        id: 103,
        name: "Bruno Fernandes",
        nationality: "Portugal",
        club: "Manchester United",
        position: "CAM",
        goals: 4,
        assists: 2,
        rating: 89,
        value: 65,
        pace: 75,
        shooting: 88,
        passing: 94,
        dribbling: 87,
        defending: 68,
        physical: 76,
        image: "js/assets/bruno.jpeg"
    },
    {
        id: 104,
        name: "João Pedro",
        nationality: "Brazil",
        club: "Chelsea",
        position: "ST",
        goals: 5,
        assists: 3,
        rating: 85,
        value: 70,
        pace: 85,
        shooting: 86,
        passing: 82,
        dribbling: 88,
        defending: 45,
        physical: 79,
        image: "js/assets/joaopedro.jpeg"
    },
    {
        id: 105,
        name: "Evanilson",
        nationality: "Brazil",
        club: "Bournemouth",
        position: "ST",
        goals: 6,
        assists: 5,
        rating: 83,
        value: 45,
        pace: 83,
        shooting: 85,
        passing: 77,
        dribbling: 82,
        defending: 42,
        physical: 84,
        image: "js/assets/evanilson.jpeg"
    },
    {
        id: 108,
        name: "Nicolas Jackson",
        nationality: "Senegal",
        club: "Aston Villa",
        position: "ST",
        goals: 6,
        assists: null,
        rating: 83,
        value: 50,
        pace: 90,
        shooting: 82,
        passing: 75,
        dribbling: 85,
        defending: 43,
        physical: 83,
        image: "js/assets/jackson.jpeg"
    },
    {
        id: 109,
        name: "Thierno Barry",
        nationality: "France",
        club: "Everton",
        position: "ST",
        goals: 6,
        assists: 1,
        rating: 80,
        value: 35,
        pace: 84,
        shooting: 82,
        passing: 71,
        dribbling: 79,
        defending: 42,
        physical: 86,
        image: "js/assets/barry.jpeg"
    },
    {
        id: 110,
        name: "Marcus Tavernier",
        nationality: "England",
        club: "Bournemouth",
        position: "CM",
        goals: 6,
        assists: 1,
        rating: 81,
        value: 30,
        pace: 82,
        shooting: 80,
        passing: 84,
        dribbling: 83,
        defending: 65,
        physical: 76,
        image: "js/assets/tavernier.jpeg"
    },
    {
        id: 111,
        name: "Bukayo Saka",
        nationality: "England",
        club: "Arsenal",
        position: "RW",
        goals: 8,
        assists: 6,
        rating: 89,
        value: 140,
        pace: 88,
        shooting: 86,
        passing: 87,
        dribbling: 91,
        defending: 55,
        physical: 76,
        image: "js/assets/saka.jpeg"
    },
    {
        id: 112,
        name: "Wirtz",
        nationality: "Germany",
        club: "Liverpool",
        position: "CAM",
        goals: 7,
        assists: 10,
        rating: 89,
        value: 130,
        pace: 82,
        shooting: 85,
        passing: 92,
        dribbling: 93,
        defending: 52,
        physical: 71,
        image: "js/assets/wirtz.jpeg"
    },
    {
        id: 113,
        name: "Allison Becker",
        nationality: "Brazil",
        club: "Liverpool",
        position: "GK",
        goals: 0,
        assists: 0,
        rating: 89,
        value: 25,
        pace: 55,
        shooting: 20,
        passing: 65,
        dribbling: 35,
        defending: 25,
        physical: 78,
        image: "js/assets/allison.jpeg"
    },
    {
        id: 114,
        name: "David Raya",
        nationality: "Spain",
        club: "Arsenal",
        position: "GK",
        goals: 0,
        assists: 0,
        rating: 86,
        value: 40,
        pace: 60,
        shooting: 18,
        passing: 72,
        dribbling: 40,
        defending: 25,
        physical: 74,
        image: "js/assets/raya.jpeg"
    },
    {
        id: 115,
        name: "Virgil van Dijk",
        nationality: "Netherlands",
        club: "Liverpool",
        position: "CB",
        goals: 2,
        assists: 1,
        rating: 90,
        value: 30,
        pace: 78,
        shooting: 60,
        passing: 75,
        dribbling: 72,
        defending: 92,
        physical: 91,
        image: "js/assets/van dijk.jpeg"
    },
    {
        id: 116,
        name: "William Saliba",
        nationality: "France",
        club: "Arsenal",
        position: "CB",
        goals: 1,
        assists: 0,
        rating: 88,
        value: 80,
        pace: 82,
        shooting: 45,
        passing: 75,
        dribbling: 74,
        defending: 89,
        physical: 86,
        image: "js/assets/saliba.jpeg"
    },
    {
        id: 117,
        name: "Alessandro Bastoni",
        nationality: "Italy",
        club: "Inter Milan",
        position: "CB",
        goals: 1,
        assists: 0,
        rating: 87,
        value: 75,
        pace: 76,
        shooting: 52,
        passing: 83,
        dribbling: 78,
        defending: 88,
        physical: 84,
        image: "js/assets/bastoni.jpeg"
    },
    {
        id: 118,
        name: "Achraf Hakimi",
        nationality: "Morocco",
        club: "Pari Sain -Germain",
        position: "RB",
        goals: 3,
        assists: 6,
        rating: 87,
        value: 80,
        pace: 94,
        shooting: 76,
        passing: 83,
        dribbling: 86,
        defending: 80,
        physical: 79,
        image: "js/assets/hakimi.jpeg"
    },
    {
        id: 119,
        name: "Alphonso Davies",
        nationality: "Canada",
        club: "Bayern Munixh",
        position: "LB",
        goals: 1,
        assists: 4,
        rating: 85,
        value: 55,
        pace: 95,
        shooting: 70,
        passing: 78,
        dribbling: 86,
        defending: 77,
        physical: 78,
        image: "js/assets/davies.jpeg"
    },
    {
        id: 120,
        name: "Declan Rice",
        nationality: "England",
        club: "Arsenal",
        position: "CDM",
        goals: 3,
        assists: 4,
        rating: 87,
        value: 110,
        pace: 77,
        shooting: 75,
        passing: 85,
        dribbling: 82,
        defending: 88,
        physical: 87,
        image: "js/assets/rice.jpeg"
    },
    {
        id: 121,
        name: "Federico Valverde",
        nationality: "Uruguay",
        club: "Real Madrid",
        position: "CM",
        goals: 4,
        assists: 5,
        rating: 89,
        value: 130,
        pace: 89,
        shooting: 85,
        passing: 87,
        dribbling: 85,
        defending: 82,
        physical: 86,
        image: "js/assets/valverde.jpeg"
    },
    {
        id: 122,
        name: "Pedri",
        nationality: "Spain",
        club: "Barcelona",
        position: "CM",
        goals: 3,
        assists: 6,
        rating: 88,
        value: 120,
        pace: 78,
        shooting: 76,
        passing: 91,
        dribbling: 92,
        defending: 72,
        physical: 69,
        image: "js/assets/pedri.jpeg"
    },
    {
        id: 123,
        name: "Jude Bellingham",
        nationality: "England",
        club: "Real Madrid",
        position: "CAM",
        goals: 7,
        assists: 5,
        rating: 90,
        value: 180,
        pace: 82,
        shooting: 88,
        passing: 88,
        dribbling: 91,
        defending: 78,
        physical: 85,
        image: "js/assets/bellingham.jpeg"
    },
    {
        id: 124,
        name: "Vinicius Junior",
        nationality: "Brazil",
        club: "Real Madrid",
        position: "LW",
        goals: 9,
        assists: 6,
        rating: 90,
        value: 150,
        pace: 96,
        shooting: 86,
        passing: 82,
        dribbling: 94,
        defending: 35,
        physical: 72,
        image: "js/assets/vinicius.jpeg"
    },
    {
        id: 125,
        name: "Lamine Yamal",
        nationality: "Spain",
        club: "Barcelona",
        position: "RW",
        goals: 8,
        assists: 9,
        rating: 91,
        value: 200,
        pace: 92,
        shooting: 85,
        passing: 89,
        dribbling: 95,
        defending: 35,
        physical: 65,
        image: "js/assets/yamal.jpeg"
    },
    {
        id: 126,
        name: "Cristiano Ronaldo",
        nationality: "Portugal",
        club: "Real Madrid",
        position: "ST",
        goals: 0,
        assists: 0,
        rating: 97,
        value: 0,
        pace: 96,
        shooting: 99,
        passing: 86,
        dribbling: 94,
        defending: 38,
        physical: 94,
        image: "js/assets/cristiano.jpeg"
    },
    {
        id: 127,
        name: "Lionel Messi",
        nationality: "Argentina",
        club: "Barcelona",
        position: "RW",
        goals: 9,
        assists: 0,
        rating: 97,
        value: 0,
        pace: 94,
        shooting: 96,
        passing: 98,
        dribbling: 99,
        defending: 40,
        physical: 75,
        image: "js/assets/messi.jpeg"
    }
];

// ========================================
// SCOUTPRO LOCAL STORAGE
// ========================================

const STORAGE_KEY = "scoutproPlayersV1";

const defaultPlayers = JSON.parse(
    JSON.stringify(players)
);

// SAVE PLAYER RECORDS

function savePlayerDatabase() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(players)
    );

}

// LOAD SAVED PLAYER RECORDS

function loadPlayerDatabase() {

    const savedData =
        localStorage.getItem(STORAGE_KEY);

    if (savedData !== null) {

        try {

            const savedPlayers =
                JSON.parse(savedData);

            if (Array.isArray(savedPlayers)) {

                players.splice(
                    0,
                    players.length,
                    ...savedPlayers
                );

            }

        } catch (error) {

            console.error(
                "Unable to load player records.",
                error
            );

        }

    }

}

// LOAD DATABASE WHEN WEBSITE STARTS

loadPlayerDatabase();
