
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
