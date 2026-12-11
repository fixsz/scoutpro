/* ==========================================
   SCOUTPRO - GOAT DEBATE
========================================== */

const goatAttributes = [

    { key: "pace", label: "Pace" },

    { key: "shooting", label: "Shooting" },

    { key: "passing", label: "Passing" },

    { key: "dribbling", label: "Dribbling" },

    { key: "physical", label: "Physical" }

];


const goatAchievements = [

    {
        label: "Ballon d'Or",
        messi: 8,
        ronaldo: 5
    },

    {
        label: "FIFA World Cup",
        messi: 1,
        ronaldo: 0
    },

    {
        label: "UEFA Champions League",
        messi: 4,
        ronaldo: 5
    },

    {
        label: "Copa America / EURO",
        messi: 2,
        ronaldo: 1
    }

];


let goatRadarChart = null;


/* ==========================================
   1. RETRIEVE PLAYERS USING HASHING
========================================== */

function getGoatPlayers() {

    const nameTable = scoutSecondaryIndexes.name;

    const messiResult = nameTable.search(
        "Lionel Messi"
    );

    const ronaldoResult = nameTable.search(
        "Cristiano Ronaldo"
    );

    return {

        messi: messiResult.results[0] || null,

        ronaldo: ronaldoResult.results[0] || null,

        messiIndex: messiResult.index,

        ronaldoIndex: ronaldoResult.index,

        messiComparisons: messiResult.comparisons,

        ronaldoComparisons: ronaldoResult.comparisons

    };

}


/* ==========================================
   2. CREATE SIDEBAR BUTTON
========================================== */

function createGoatPage() {

    const existingButton = document.querySelector(
        ".nav-btn[data-page='hashing']"
    );

    const button = document.createElement("button");

    button.className = "nav-btn";

    button.dataset.page = "goat";

    button.innerHTML = "🏆 GOAT Debate";

    existingButton.parentElement.appendChild(button);

    pageNames.goat = "GOAT Debate";

    const section = document.createElement("section");

    section.id = "goat";

    section.className = "page";

    document.getElementById(
        "dashboard"
    ).parentElement.appendChild(section);

    button.addEventListener("click", function() {

        showPage("goat");

        renderGoatDebate();

    });

}


/* ==========================================
   3. PLAYER PROFILE CARD
========================================== */

function goatPlayerCard(player, side) {

    return `

        <div class="goat-player ${side}">

            <div class="goat-player-image">

                <span>
                    ${side === "messi" ? "LM10" : "CR7"}
                </span>

                ${player.image ? `

                    <img
                        src="${escapeHTML(player.image)}"
                        alt="${escapeHTML(player.name)}"
                        onerror="this.style.display='none'">

                ` : ""}

            </div>

            <div class="goat-player-details">

                <span>PRIME EDITION</span>

                <h2>${escapeHTML(player.name)}</h2>

                <p>
                    ${escapeHTML(player.nationality)}
                </p>

                <strong>${player.rating} OVR</strong>

            </div>

        </div>

    `;

}


/* ==========================================
   4. RENDER GOAT DEBATE
========================================== */

function renderGoatDebate() {

    const page = document.getElementById("goat");

    const legends = getGoatPlayers();

    if (!legends.messi || !legends.ronaldo) {

        page.innerHTML = `

            <div class="panel">

                <h2>GOAT Debate</h2>

                <p>
                    Please add Lionel Messi and
                    Cristiano Ronaldo to the
                    Player Database first.
                </p>

                <button class="primary-btn"
                    onclick="showPage('players')">

                    Open Player Database

                </button>

            </div>

        `;

        return;

    }

    page.innerHTML = `

        <div class="goat-heading">

            <span>SCOUTPRO LEGENDS EDITION</span>

            <h1>THE GOAT DEBATE</h1>

            <p>
                Two legends. One football rivalry.
            </p>

        </div>

        <div class="goat-hero">

            ${goatPlayerCard(legends.messi, "messi")}

            <div class="goat-versus">VS</div>

            ${goatPlayerCard(legends.ronaldo, "ronaldo")}

        </div>

        <div class="panel">

            <h3>Career Achievements</h3>

            <p class="goat-description">

                Historical snapshot:
                31 December 2024.

            </p>

            <div id="goatTrophies"></div>

        </div>

        <div class="panel">

            <h3>Prime Attribute Comparison</h3>

            <div class="goat-radar">

                <canvas id="goatRadarCanvas"></canvas>

            </div>

            <div id="goatAttributeComparison"></div>

        </div>

        <div class="panel">

            <h3>Build Your GOAT Criteria</h3>

            <p class="goat-description">

                Adjust the importance of each attribute
                to determine your preferred player.

            </p>

            <div id="goatWeightControls">

                ${goatAttributes.map(attribute => `

                    <div class="goat-weight">

                        <label>

                            ${attribute.label}

                            <strong id="weight_${attribute.key}">

                                20

                            </strong>

                        </label>

                        <input type="range"

                            id="goat_${attribute.key}"

                            min="0"

                            max="100"

                            step="5"

                            value="20"

                            oninput="calculateGoatRanking()">

                    </div>

                `).join("")}

            </div>

            <button class="secondary-btn"
                onclick="resetGoatWeights()">

                Reset Criteria

            </button>

            <div id="goatRanking"></div>

        </div>

        <div class="panel">

            <h3>Fan Voting</h3>

            <p class="goat-description">

                Choose your greatest footballer.

                Votes are stored locally in this browser.

            </p>

            <div class="goat-vote-buttons">

                <button class="goat-messi-button"
                    onclick="voteGoat('messi')">

                    Vote Messi

                </button>

                <button class="goat-ronaldo-button"
                    onclick="voteGoat('ronaldo')">

                    Vote Ronaldo

                </button>

            </div>

            <div id="goatVotingResult"></div>

            <button class="secondary-btn"
                onclick="resetGoatVotes()">

                Reset Votes

            </button>

        </div>

        <div class="panel">

            <h3>Hashing Behind the Debate</h3>

            <div class="goat-hash-grid">

                <div class="goat-hash-card">

                    <h4>Lionel Messi</h4>

                    <p>
                        Hash Bucket:
                        ${legends.messiIndex}
                    </p>

                    <p>
                        Key Comparisons:
                        ${legends.messiComparisons}
                    </p>

                </div>

                <div class="goat-hash-card">

                    <h4>Cristiano Ronaldo</h4>

                    <p>
                        Hash Bucket:
                        ${legends.ronaldoIndex}
                    </p>

                    <p>
                        Key Comparisons:
                        ${legends.ronaldoComparisons}
                    </p>

                </div>

            </div>

            <p class="goat-description">

                Both players are retrieved using
                name hashing and separate chaining.
                Their weighted scores are ranked
                using Bubble Sort.

            </p>

        </div>

    `;

    renderGoatAchievements();

    renderGoatAttributes(
        legends.messi,
        legends.ronaldo
    );

    renderGoatRadar(
        legends.messi,
        legends.ronaldo
    );

    calculateGoatRanking();

    renderGoatVotes();

}


/* ==========================================
   5. CAREER ACHIEVEMENTS
========================================== */

function renderGoatAchievements() {

    document.getElementById(
        "goatTrophies"
    ).innerHTML = goatAchievements.map(item => `

        <div class="goat-trophy-row">

            <strong class="goat-blue">

                ${item.messi}

            </strong>

            <span>${item.label}</span>

            <strong class="goat-red">

                ${item.ronaldo}

            </strong>

        </div>

    `).join("");

}


/* ==========================================
   6. ATTRIBUTE COMPARISON
========================================== */

function renderGoatAttributes(messi, ronaldo) {

    document.getElementById(
        "goatAttributeComparison"
    ).innerHTML = goatAttributes.map(attribute => `

        <div class="goat-attribute-row">

            <strong class="goat-blue">

                ${messi[attribute.key]}

            </strong>

            <div class="goat-attribute-track">

                <div class="goat-blue-bar"

                    style="width:${messi[attribute.key]}%">

                </div>

            </div>

            <span>${attribute.label}</span>

            <div class="goat-attribute-track">

                <div class="goat-red-bar"

                    style="width:${ronaldo[attribute.key]}%">

                </div>

            </div>

            <strong class="goat-red">

                ${ronaldo[attribute.key]}

            </strong>

        </div>

    `).join("");

}


/* ==========================================
   7. RADAR CHART
========================================== */

function renderGoatRadar(messi, ronaldo) {

    if (goatRadarChart) {

        goatRadarChart.destroy();

        goatRadarChart = null;

    }

    if (typeof Chart === "undefined") {

        return;

    }

    const canvas = document.getElementById(
        "goatRadarCanvas"
    );

    goatRadarChart = new Chart(canvas, {

        type: "radar",

        data: {

            labels: goatAttributes.map(
                attribute => attribute.label
            ),

            datasets: [

                {

                    label: "Lionel Messi",

                    data: goatAttributes.map(
                        attribute => messi[attribute.key]
                    ),

                    borderColor: "#60a5fa",

                    backgroundColor:
                        "rgba(96,165,250,0.25)",

                    pointBackgroundColor: "#60a5fa"

                },

                {

                    label: "Cristiano Ronaldo",

                    data: goatAttributes.map(
                        attribute => ronaldo[attribute.key]
                    ),

                    borderColor: "#f87171",

                    backgroundColor:
                        "rgba(248,113,113,0.25)",

                    pointBackgroundColor: "#f87171"

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            scales: {

                r: {

                    min: 0,

                    max: 100,

                    ticks: {

                        stepSize: 20,

                        color: "#8ba497",

                        backdropColor: "transparent"

                    },

                    grid: {

                        color: "#304638"

                    },

                    angleLines: {

                        color: "#304638"

                    },

                    pointLabels: {

                        color: "#f0f7f3"

                    }

                }

            },

            plugins: {

                legend: {

                    labels: {

                        color: "#f0f7f3"

                    }

                }

            }

        }

    });

}


/* ==========================================
   8. CALCULATE WEIGHTED GOAT SCORE
========================================== */

function calculateGoatRanking() {

    const legends = getGoatPlayers();

    if (!legends.messi || !legends.ronaldo) {

        return;

    }

    let messiTotal = 0;

    let ronaldoTotal = 0;

    let totalWeight = 0;

    for (const attribute of goatAttributes) {

        const weight = Number(

            document.getElementById(

                "goat_" + attribute.key

            ).value

        );

        document.getElementById(

            "weight_" + attribute.key

        ).textContent = weight;

        messiTotal +=

            legends.messi[attribute.key] * weight;

        ronaldoTotal +=

            legends.ronaldo[attribute.key] * weight;

        totalWeight += weight;

    }

    if (totalWeight === 0) {

        document.getElementById(
            "goatRanking"
        ).textContent =

            "Please select at least one criterion.";

        return;

    }

    const messiScore = messiTotal / totalWeight;

    const ronaldoScore = ronaldoTotal / totalWeight;

    const ranking = [

        {

            name: "Lionel Messi",

            score: messiScore,

            side: "messi"

        },

        {

            name: "Cristiano Ronaldo",

            score: ronaldoScore,

            side: "ronaldo"

        }

    ];

    // Rank players using our existing Bubble Sort

    const sortedRanking = bubbleSort(

        ranking,

        "score",

        true

    );

    const tied = Math.abs(

        messiScore - ronaldoScore

    ) < 0.005;

    const winner = tied

        ? "Both players are tied"

        : sortedRanking[0].name;

    document.getElementById(
        "goatRanking"
    ).innerHTML = `

        <div class="goat-ranking-result">

            ${sortedRanking.map((player, index) => `

                <div class="goat-ranking-row">

                    <div class="goat-ranking-label">

                        <strong>

                            #${tied ? 1 : index + 1}
                            ${player.name}

                        </strong>

                        <strong>

                            ${player.score.toFixed(2)}

                        </strong>

                    </div>

                    <div class="goat-score-track">

                        <div class="${player.side === "messi"
                            ? "goat-blue-bar"
                            : "goat-red-bar"}"

                            style="width:${player.score}%">

                        </div>

                    </div>

                </div>

            `).join("")}

            <div class="goat-winner">

                <span>🏆 YOUR GOAT</span>

                <h2>${winner}</h2>

                <p>

                    Based on your selected
                    attribute weights.

                </p>

            </div>

        </div>

    `;

}


/* ==========================================
   9. RESET CRITERIA
========================================== */

function resetGoatWeights() {

    for (const attribute of goatAttributes) {

        document.getElementById(

            "goat_" + attribute.key

        ).value = 20;

    }

    calculateGoatRanking();

}


/* ==========================================
   10. FAN VOTING SYSTEM
========================================== */

function getGoatVotes() {

    try {

        const saved = JSON.parse(

            localStorage.getItem("scoutproGoatVotes")

        );

        if (

            saved &&

            Number.isSafeInteger(saved.messi) &&

            Number.isSafeInteger(saved.ronaldo) &&

            saved.messi >= 0 &&

            saved.ronaldo >= 0

        ) {

            return saved;

        }

    } catch (error) {

        console.error(error);

    }

    return {

        messi: 0,

        ronaldo: 0

    };

}


function voteGoat(player) {

    if (player !== "messi" && player !== "ronaldo") {

        return;

    }

    const votes = getGoatVotes();

    votes[player]++;

    localStorage.setItem(

        "scoutproGoatVotes",

        JSON.stringify(votes)

    );

    renderGoatVotes();

}


function renderGoatVotes() {

    const votes = getGoatVotes();

    const total = votes.messi + votes.ronaldo;

    const messiPercentage = total

        ? votes.messi / total * 100

        : 0;

    const ronaldoPercentage = total

        ? votes.ronaldo / total * 100

        : 0;

    document.getElementById(
        "goatVotingResult"
    ).innerHTML = `

        <div class="goat-vote-label">

            <strong class="goat-blue">

                Messi: ${messiPercentage.toFixed(1)}%

            </strong>

            <strong class="goat-red">

                Ronaldo: ${ronaldoPercentage.toFixed(1)}%

            </strong>

        </div>

        <div class="goat-vote-track">

            <div class="goat-blue-bar"

                style="width:${messiPercentage}%">

            </div>

            <div class="goat-red-bar"

                style="width:${ronaldoPercentage}%">

            </div>

        </div>

        <p class="goat-description">

            Messi: ${votes.messi} votes |

            Ronaldo: ${votes.ronaldo} votes |

            Total: ${total}

        </p>

    `;

}


function resetGoatVotes() {

    if (!confirm("Reset all GOAT votes?")) {

        return;

    }

    localStorage.removeItem("scoutproGoatVotes");

    renderGoatVotes();

}


/* ==========================================
   INITIALISE GOAT MODULE
========================================== */

createGoatPage();