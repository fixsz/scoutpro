/* ==========================================
   SCOUTPRO - ANALYTICS SYSTEM
========================================== */

let moneyballResults = [];
let searchRaceTimer = null;


/* ==========================================
   1. MONEYBALL SCORE
========================================== */

function calculateMoneyballScore(player) {

    if (player.value <= 0) {
        return 0;
    }

    return player.rating / player.value;

}


/* ==========================================
   2. MONEYBALL INTERFACE
========================================== */

function renderMoneyballDashboard() {

    const page = document.getElementById("transfer");

    page.innerHTML = `

        <div class="analytics-heading">

            <span>TRANSFER INTELLIGENCE</span>

            <h2>Moneyball Analytics</h2>

            <p>
                Discover suitable football players
                based on budget, rating and position.
            </p>

        </div>

        <div class="panel">

            <div class="analytics-controls">

                <div>
                    <label>Transfer Budget (€M)</label>

                    <input type="number"
                        id="moneyballBudget"
                        value="100"
                        min="0">
                </div>

                <div>
                    <label>Position</label>

                    <select id="moneyballPosition">

                        <option value="ALL">All Positions</option>
                        <option value="GK">Goalkeeper</option>
                        <option value="CB">Centre Back</option>
                        <option value="LB">Left Back</option>
                        <option value="RB">Right Back</option>
                        <option value="CDM">Defensive Midfielder</option>
                        <option value="CM">Central Midfielder</option>
                        <option value="CAM">Attacking Midfielder</option>
                        <option value="LW">Left Winger</option>
                        <option value="RW">Right Winger</option>
                        <option value="ST">Striker</option>

                    </select>
                </div>

                <div>
                    <label>Minimum Rating</label>

                    <input type="number"
                        id="moneyballRating"
                        value="75"
                        min="1"
                        max="100">
                </div>

                <div>
                    <label>Rank By</label>

                    <select id="moneyballSort">

                        <option value="moneyball">
                            Moneyball Score
                        </option>

                        <option value="rating">
                            Overall Rating
                        </option>

                        <option value="value">
                            Lowest Market Value
                        </option>

                        <option value="goals">
                            Goals
                        </option>

                    </select>
                </div>

                <button class="primary-btn"
                    onclick="analyseMoneyball()">

                    Analyse Players

                </button>

            </div>

        </div>

        <div class="analytics-stats">

            <div class="analytics-stat">
                <span>Transfer Budget</span>
                <strong id="mbBudget">€0M</strong>
            </div>

            <div class="analytics-stat">
                <span>Eligible Players</span>
                <strong id="mbCount">0</strong>
            </div>

            <div class="analytics-stat">
                <span>Best Moneyball Score</span>
                <strong id="mbScore">0</strong>
            </div>

            <div class="analytics-stat">
                <span>Average Rating</span>
                <strong id="mbAverage">0</strong>
            </div>

        </div>

        <div class="panel">

            <h3>Market Value vs Player Rating</h3>

            <p class="analytics-description">

                Select any player point to open
                their scouting report.

            </p>

            <div id="moneyballChart"></div>

            <div class="analytics-legend">

                <span>
                    <i class="dot-green"></i>
                    Eligible players
                </span>

                <span>
                    <i class="dot-grey"></i>
                    Outside criteria
                </span>

            </div>

        </div>

        <div class="panel">

            <h3>Recommended Transfer Target</h3>

            <div id="moneyballRecommendation"></div>

        </div>

        <div class="panel">

            <h3>Transfer Target Ranking</h3>

            <div id="moneyballRanking"></div>

        </div>

    `;

    analyseMoneyball();

}


/* ==========================================
   3. ANALYSE PLAYERS
========================================== */

function analyseMoneyball() {

    const budget = Number(
        document.getElementById("moneyballBudget").value
    );

    const position = document.getElementById(
        "moneyballPosition"
    ).value;

    const minimumRating = Number(
        document.getElementById("moneyballRating").value
    );

    const sortBy = document.getElementById(
        "moneyballSort"
    ).value;

    if (
        !Number.isFinite(budget) ||
        !Number.isFinite(minimumRating) ||
        budget < 0 ||
        minimumRating < 1 ||
        minimumRating > 100
    ) {

        alert("Please enter a valid budget and rating.");

        return;

    }

    const analysedPlayers = players.map(player => ({

        ...player,

        moneyball: calculateMoneyballScore(player)

    }));

    const eligible = analysedPlayers.filter(player =>

        player.value <= budget &&

        player.rating >= minimumRating &&

        (
            position === "ALL" ||
            player.position === position
        )

    );

    const descending = sortBy !== "value";

    moneyballResults = bubbleSort(

        eligible.filter(player =>
            Number.isFinite(player[sortBy])
        ),

        sortBy,

        descending

    );

    const scoredPlayers = bubbleSort(

        eligible.filter(player => player.value > 0),

        "moneyball",

        true

    );

    const bestPlayer = scoredPlayers[0] || null;

    const averageRating = eligible.length > 0

        ? eligible.reduce(
            (total, player) => total + player.rating,
            0
        ) / eligible.length

        : 0;

    document.getElementById(
        "mbBudget"
    ).textContent = "€" + budget + "M";

    document.getElementById(
        "mbCount"
    ).textContent = eligible.length;

    document.getElementById(
        "mbScore"
    ).textContent = bestPlayer

        ? bestPlayer.moneyball.toFixed(2)

        : "N/A";

    document.getElementById(
        "mbAverage"
    ).textContent = averageRating.toFixed(1);

    drawMoneyballChart(budget, eligible);

    renderMoneyballRanking(budget);

    renderMoneyballRecommendation(bestPlayer, budget);

}


/* ==========================================
   4. INTERACTIVE SCATTER CHART
========================================== */

function drawMoneyballChart(budget, eligible) {

    const container = document.getElementById(
        "moneyballChart"
    );

    const width = 800;
    const height = 380;

    const left = 65;
    const right = 30;
    const top = 30;
    const bottom = 55;

    const plotWidth = width - left - right;

    const plotHeight = height - top - bottom;

    const maximumValue = Math.max(

        10,

        Math.ceil(

            Math.max(
                budget,
                ...players.map(player => player.value)
            ) / 10

        ) * 10

    );

    function xPosition(value) {

        return left +
            value / maximumValue * plotWidth;

    }

    function yPosition(rating) {

        return top +
            (100 - rating) / 100 * plotHeight;

    }

    let svg = `

        <svg viewBox="0 0 ${width} ${height}"
            class="moneyball-svg">

    `;

    // Horizontal grid lines

    for (let rating = 0; rating <= 100; rating += 20) {

        const y = yPosition(rating);

        svg += `

            <line x1="${left}"
                y1="${y}"
                x2="${width - right}"
                y2="${y}"
                stroke="#304638"
                stroke-dasharray="5 5"/>

            <text x="${left - 12}"
                y="${y + 4}"
                fill="#8ba497"
                font-size="12"
                text-anchor="end">

                ${rating}

            </text>

        `;

    }

    // Market value labels

    for (let i = 0; i <= 5; i++) {

        const value = maximumValue / 5 * i;

        const x = xPosition(value);

        svg += `

            <text x="${x}"
                y="${height - bottom + 22}"
                fill="#8ba497"
                font-size="12"
                text-anchor="middle">

                ${value.toFixed(0)}

            </text>

        `;

    }

    // Chart axes

    svg += `

        <path
            d="M${left} ${top}
               V${height - bottom}
               H${width - right}"
            fill="none"
            stroke="#8ba497"/>

        <text x="${width / 2}"
            y="${height - 10}"
            fill="#8ba497"
            text-anchor="middle"
            font-size="13">

            Market Value (€M)

        </text>

        <text x="16"
            y="${height / 2}"
            fill="#8ba497"
            font-size="13"
            text-anchor="middle"
            transform="rotate(-90 16 ${height / 2})">

            Overall Rating

        </text>

    `;

    // Budget reference line

    const budgetX = xPosition(budget);

    svg += `

        <line x1="${budgetX}"
            y1="${top}"
            x2="${budgetX}"
            y2="${height - bottom}"
            stroke="#eab308"
            stroke-width="2"
            stroke-dasharray="7 5"/>

        <text x="${Math.min(budgetX, width - 65)}"
            y="18"
            fill="#eab308"
            font-size="12"
            text-anchor="middle">

            Budget

        </text>

    `;

    const eligibleIds = new Set(
        eligible.map(player => player.id)
    );

    // Draw every player

    for (const player of players) {

        const x = xPosition(player.value);

        const y = yPosition(player.rating);

        const isEligible = eligibleIds.has(player.id);

        const colour = isEligible
            ? "#4ade80"
            : "#94a3b8";

        svg += `

            <g class="moneyball-point"
                tabindex="0"
                role="button"
                onclick="openMoneyballReport(${player.id})"
                onkeydown="if(event.key === 'Enter') openMoneyballReport(${player.id})">

                <title>

                    ${escapeHTML(player.name)}
                    | Rating: ${player.rating}
                    | Value: €${player.value}M

                </title>

                <circle
                    cx="${x}"
                    cy="${y}"
                    r="7"
                    fill="${colour}"
                    stroke="#090f0d"
                    stroke-width="2"/>

                <text x="${x}"
                    y="${y - 12}"
                    text-anchor="middle"
                    fill="#d4e4da"
                    font-size="10">

                    ${escapeHTML(
                        player.name.split(" ").pop()
                    )}

                </text>

            </g>

        `;

    }

    svg += "</svg>";

    container.innerHTML = svg;

}


/* ==========================================
   5. MONEYBALL RANKING TABLE
========================================== */

function renderMoneyballRanking(budget) {

    const container = document.getElementById(
        "moneyballRanking"
    );

    if (moneyballResults.length === 0) {

        container.innerHTML = `

            <p class="analytics-description">

                No players match the selected criteria.

            </p>

        `;

        return;

    }

    container.innerHTML = `

        <div class="analytics-table-wrapper">

            <table class="analytics-table">

                <thead>

                    <tr>

                        <th>Rank</th>
                        <th>Player</th>
                        <th>Club</th>
                        <th>Position</th>
                        <th>Rating</th>
                        <th>Value</th>
                        <th>Score</th>
                        <th>Budget Left</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    ${moneyballResults.map((player, index) => `

                        <tr>

                            <td>${index + 1}</td>

                            <td>
                                ${escapeHTML(player.name)}
                            </td>

                            <td>
                                ${escapeHTML(player.club)}
                            </td>

                            <td>${player.position}</td>

                            <td class="analytics-green">
                                ${player.rating}
                            </td>

                            <td>€${player.value}M</td>

                            <td class="analytics-green">

                                ${player.value > 0
                                    ? player.moneyball.toFixed(2)
                                    : "N/A"}

                            </td>

                            <td>

                                €${(budget - player.value).toFixed(1)}M

                            </td>

                            <td>

                                <button class="secondary-btn"
                                    onclick="openMoneyballReport(${player.id})">

                                    Report

                                </button>

                            </td>

                        </tr>

                    `).join("")}

                </tbody>

            </table>

        </div>

    `;

}


/* ==========================================
   6. TRANSFER RECOMMENDATION
========================================== */

function renderMoneyballRecommendation(player, budget) {

    const container = document.getElementById(
        "moneyballRecommendation"
    );

    if (!player) {

        container.innerHTML = `

            <p class="analytics-description">

                No eligible player with a positive
                market value was found.

            </p>

        `;

        return;

    }

    container.innerHTML = `

        <div class="moneyball-recommendation">

            <span>BEST VALUE TARGET</span>

            <h2>${escapeHTML(player.name)}</h2>

            <p>

                ${escapeHTML(player.club)}
                | ${player.position}

            </p>

            <div class="analytics-stats">

                <div class="analytics-stat">

                    <span>Rating</span>

                    <strong>${player.rating}</strong>

                </div>

                <div class="analytics-stat">

                    <span>Market Value</span>

                    <strong>€${player.value}M</strong>

                </div>

                <div class="analytics-stat">

                    <span>Moneyball Score</span>

                    <strong>

                        ${player.moneyball.toFixed(2)}

                    </strong>

                </div>

                <div class="analytics-stat">

                    <span>Remaining Budget</span>

                    <strong>

                        €${(budget - player.value).toFixed(1)}M

                    </strong>

                </div>

            </div>

            <div class="analytics-controls">

                <button class="primary-btn"
                    onclick="savePlayer(${player.id})">

                    Add to Shortlist

                </button>

                <button class="secondary-btn"
                    onclick="openMoneyballReport(${player.id})">

                    View Scouting Report

                </button>

            </div>

        </div>

    `;

}


function openMoneyballReport(id) {

    const result = playerDatabaseHash.search(id);

    if (!result.player) {

        alert("Player not found.");

        return;

    }

    showPage("players");

    openScoutingReport(id);

}


/* ==========================================
   7. HASHING ANALYTICS INTERFACE
========================================== */

function renderHashAnalytics() {

    const page = document.getElementById("hashing");

    const existing = document.getElementById(
        "hashAnalytics"
    );

    if (existing) {
        existing.remove();
    }

    const section = document.createElement("div");

    section.id = "hashAnalytics";

    section.innerHTML = `

        <div class="analytics-heading">

            <span>HASH TABLE INTELLIGENCE</span>

            <h2>Hashing Performance Dashboard</h2>

            <p>

                Analyse the performance of ScoutPro's
                main player database hash table.

            </p>

        </div>

        <div class="analytics-stats">

            <div class="analytics-stat">

                <span>Stored Records</span>

                <strong id="haRecords">0</strong>

            </div>

            <div class="analytics-stat">

                <span>Table Capacity</span>

                <strong id="haCapacity">0</strong>

            </div>

            <div class="analytics-stat">

                <span>Total Collisions</span>

                <strong id="haCollisions">0</strong>

            </div>

            <div class="analytics-stat">

                <span>Empty Slots</span>

                <strong id="haEmpty">0</strong>

            </div>

        </div>

        <div class="hash-analytics-layout">

            <div class="panel">

                <h3>Hash Table Load Factor</h3>

                <div id="hashGauge"
                    class="hash-gauge">

                    <div class="hash-gauge-inner">

                        <strong id="hashGaugeValue">
                            0%
                        </strong>

                        <span>Load Factor</span>

                    </div>

                </div>

                <p id="hashHealth"
                    class="analytics-description">

                </p>

            </div>

            <div class="panel">

                <h3>Hash Table Distribution</h3>

                <p class="analytics-description">

                    Each box represents one hash slot.

                </p>

                <div id="hashDistribution"
                    class="hash-distribution">

                </div>

            </div>

        </div>

        <div class="panel">

            <h3>Average Search Performance</h3>

            <div id="averageSearchPerformance"></div>

        </div>

        <div class="panel">

            <h3>Animated Search Race</h3>

            <p class="analytics-description">

                Watch Linear Search and Hash Search
                retrieve the same player record.

            </p>

            <div class="analytics-controls">

                <div>

                    <label>Select Player</label>

                    <select id="racePlayer">

                        ${playerOptions()}

                    </select>

                </div>

                <button class="primary-btn"
                    id="raceStartButton"
                    onclick="startSearchRace()">

                    Start Search Race

                </button>

                <button class="secondary-btn"
                    onclick="resetSearchRace()">

                    Reset

                </button>

            </div>

            <div class="race-track">

                <div class="race-heading">

                    <h4>Linear Search</h4>

                    <strong id="raceLinearCount">
                        0 comparisons
                    </strong>

                </div>

                <div id="raceLinearSlots"
                    class="race-slots">

                </div>

            </div>

            <div class="race-track">

                <div class="race-heading">

                    <h4>Hash Search</h4>

                    <strong id="raceHashCount">
                        0 probes
                    </strong>

                </div>

                <div id="raceHashSlots"
                    class="race-slots">

                </div>

            </div>

            <div id="raceFormula"
                class="race-formula">

                Select a player to begin.

            </div>

            <div id="raceResult"></div>

        </div>

    `;

    page.appendChild(section);

    updateHashAnalytics();

    resetSearchRace();

}


/* ==========================================
   8. HASH TABLE STATISTICS
========================================== */

function updateHashAnalytics() {

    const table = playerDatabaseHash;

    const occupied = table.table.filter(
        slot => slot !== null
    ).length;

    const empty = table.size - occupied;

    const loadFactor = table.getLoadFactor();

    const percentage = loadFactor * 100;

    document.getElementById(
        "haRecords"
    ).textContent = table.count;

    document.getElementById(
        "haCapacity"
    ).textContent = table.size;

    document.getElementById(
        "haCollisions"
    ).textContent = table.collisions;

    document.getElementById(
        "haEmpty"
    ).textContent = empty;

    document.getElementById(
        "hashGaugeValue"
    ).textContent = percentage.toFixed(1) + "%";

    document.getElementById(
        "hashGauge"
    ).style.background = `

        conic-gradient(
            #4ade80 ${percentage}%,
            #24382d ${percentage}%
        )

    `;

    let health;

    if (percentage <= 50) {

        health = "Low load: plenty of available slots.";

    } else if (percentage <= 75) {

        health = "Moderate load: collisions may increase.";

    } else {

        health = "High load: consider rehashing.";

    }

    document.getElementById(
        "hashHealth"
    ).textContent = health;

    document.getElementById(
        "hashDistribution"
    ).innerHTML = table.table.map((player, index) => `

        <div class="distribution-slot
            ${player ? "used" : "unused"}"

            title="${player
                ? escapeHTML(player.name)
                : "Empty slot"}">

            <small>Slot ${index}</small>

            <strong>

                ${player ? player.id : "Empty"}

            </strong>

        </div>

    `).join("");

    calculateAverageSearchPerformance();

}


/* ==========================================
   9. AVERAGE SEARCH PERFORMANCE
========================================== */

function calculateAverageSearchPerformance() {

    let linearTotal = 0;

    let hashTotal = 0;

    for (const player of players) {

        const linearResult = linearSearchPlayer(
            players,
            player.id
        );

        const hashResult = playerDatabaseHash.search(
            player.id
        );

        linearTotal += linearResult.comparisons;

        hashTotal += hashResult.probes;

    }

    const linearAverage = players.length

        ? linearTotal / players.length

        : 0;

    const hashAverage = players.length

        ? hashTotal / players.length

        : 0;

    const maximum = Math.max(
        linearAverage,
        hashAverage,
        1
    );

    document.getElementById(
        "averageSearchPerformance"
    ).innerHTML = `

        <div class="performance-row">

            <div>

                <span>Linear Search</span>

                <strong>

                    ${linearAverage.toFixed(2)}
                    comparisons

                </strong>

            </div>

            <div class="performance-track">

                <div class="performance-linear"
                    style="width:${linearAverage / maximum * 100}%">

                </div>

            </div>

        </div>

        <div class="performance-row">

            <div>

                <span>Hash Search</span>

                <strong>

                    ${hashAverage.toFixed(2)}
                    probes

                </strong>

            </div>

            <div class="performance-track">

                <div class="performance-hash"
                    style="width:${hashAverage / maximum * 100}%">

                </div>

            </div>

        </div>

        <p class="analytics-description">

            Average operations calculated by searching
            for every existing player ID.

        </p>

    `;

}


/* ==========================================
   10. RESET SEARCH RACE
========================================== */

function resetSearchRace() {

    clearInterval(searchRaceTimer);

    searchRaceTimer = null;

    document.getElementById(
        "raceLinearSlots"
    ).innerHTML = players.map((player, index) => `

        <div class="race-slot"
            id="raceLinear${index}">

            <small>${index}</small>

            <strong>${player.id}</strong>

        </div>

    `).join("");

    document.getElementById(
        "raceHashSlots"
    ).innerHTML = playerDatabaseHash.table.map(
        (player, index) => `

            <div class="race-slot"
                id="raceHash${index}">

                <small>${index}</small>

                <strong>

                    ${player ? player.id : "-"}

                </strong>

            </div>

        `
    ).join("");

    document.getElementById(
        "raceLinearCount"
    ).textContent = "0 comparisons";

    document.getElementById(
        "raceHashCount"
    ).textContent = "0 probes";

    document.getElementById(
        "raceFormula"
    ).textContent = "Select a player to begin.";

    document.getElementById(
        "raceResult"
    ).innerHTML = "";

    document.getElementById(
        "raceStartButton"
    ).disabled = false;

}


/* ==========================================
   11. GENERATE LINEAR SEARCH STEPS
========================================== */

function generateLinearRaceSteps(id) {

    const steps = [];

    for (let i = 0; i < players.length; i++) {

        const found = players[i].id === id;

        steps.push({

            index: i,

            found: found

        });

        if (found) {
            break;
        }

    }

    return steps;

}


/* ==========================================
   12. GENERATE HASH SEARCH STEPS
========================================== */

function generateHashRaceSteps(id) {

    const result = playerDatabaseHash.search(id);

    return result.steps

        .filter(step => step.type === "check")

        .map(step => ({

            index: step.index,

            found:

                result.player !== null &&

                step.index === result.index

        }));

}


/* ==========================================
   13. START ANIMATED SEARCH RACE
========================================== */

function startSearchRace() {

    resetSearchRace();

    const id = Number(

        document.getElementById("racePlayer").value

    );

    const target = playerDatabaseHash.search(id).player;

    if (!target) {

        alert("Please select a valid player.");

        return;

    }

    const linearSteps = generateLinearRaceSteps(id);

    const hashSteps = generateHashRaceSteps(id);

    let linearIndex = 0;

    let hashIndex = 0;

    document.getElementById(
        "raceStartButton"
    ).disabled = true;

    document.getElementById(
        "raceFormula"
    ).textContent =

        "Searching for " + target.name +

        " | h(" + id + ") = " +

        id + " % " + playerDatabaseHash.size +

        " = " + playerDatabaseHash.hash(id);

    searchRaceTimer = setInterval(function() {

        // Execute one Linear Search step

        if (linearIndex < linearSteps.length) {

            const step = linearSteps[linearIndex];

            const slot = document.getElementById(

                "raceLinear" + step.index

            );

            slot.classList.add(

                step.found
                    ? "race-found"
                    : "race-checked"

            );

            linearIndex++;

            document.getElementById(
                "raceLinearCount"
            ).textContent =

                linearIndex + " comparisons";

        }

        // Execute one Hash Search step

        if (hashIndex < hashSteps.length) {

            const step = hashSteps[hashIndex];

            const slot = document.getElementById(

                "raceHash" + step.index

            );

            slot.classList.add(

                step.found
                    ? "race-found"
                    : "race-checked"

            );

            hashIndex++;

            document.getElementById(
                "raceHashCount"
            ).textContent =

                hashIndex + " probes";

        }

        // Finish when both searches are complete

        if (

            linearIndex >= linearSteps.length &&

            hashIndex >= hashSteps.length

        ) {

            clearInterval(searchRaceTimer);

            searchRaceTimer = null;

            displayRaceResult(

                linearSteps.length,

                hashSteps.length,

                target

            );

            document.getElementById(
                "raceStartButton"
            ).disabled = false;

        }

    }, 550);

}


/* ==========================================
   14. DISPLAY SEARCH RACE RESULT
========================================== */

function displayRaceResult(linear, hash, player) {

    let winner;

    if (hash < linear) {

        winner = "Hash Search wins!";

    } else if (linear < hash) {

        winner = "Linear Search wins!";

    } else {

        winner = "Both algorithms are tied.";

    }

    const reduction = linear > 0

        ? (linear - hash) / linear * 100

        : 0;

    const comparison = reduction >= 0

        ? reduction.toFixed(1) + "% fewer operations"

        : Math.abs(reduction).toFixed(1) +
            "% more operations";

    document.getElementById(
        "raceResult"
    ).innerHTML = `

        <div class="race-result-card">

            <h2>${winner}</h2>

            <p>

                Player found:
                ${escapeHTML(player.name)}

            </p>

            <div class="analytics-stats">

                <div class="analytics-stat">

                    <span>Linear Comparisons</span>

                    <strong>${linear}</strong>

                </div>

                <div class="analytics-stat">

                    <span>Hash Probes</span>

                    <strong>${hash}</strong>

                </div>

            </div>

            <h3>Hash Search: ${comparison}</h3>

            <p class="analytics-description">

                This animation compares lookup operations,
                not actual execution time.

            </p>

        </div>

    `;

}


/* ==========================================
   INITIALISE ANALYTICS MODULE
========================================== */

renderMoneyballDashboard();

renderHashAnalytics();