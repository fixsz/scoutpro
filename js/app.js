
// PAGE NAVIGATION

const pageNames = {
    dashboard: "Dashboard",
    players: "Player Database",
    ranking: "Player Ranking",
    comparison: "Player Comparison",
    transfer: "Transfer Finder",
    squad: "Squad Builder",
    shortlist: "Scouting Shortlist",
    sorting: "Sorting Arena",
    hashing: "Hashing Lab"
};

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId)
        .classList.add("active");

    document.getElementById("pageTitle")
        .textContent = pageNames[pageId];

    const buttons =
        document.querySelectorAll(".nav-btn");

    buttons.forEach(function (button) {

        button.classList.remove("active");

        if (button.dataset.page === pageId) {
            button.classList.add("active");
        }

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// SIDEBAR BUTTONS

document.querySelectorAll(".nav-btn")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            showPage(button.dataset.page);

        });

    });


// LIVE CLOCK

function updateClock() {

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("en-MY", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

}

updateClock();

setInterval(updateClock, 1000);


// ANIMATED NUMBER COUNTER

function animateNumber(id, target, prefix = "",
                       suffix = "", decimals = 0) {

    const element = document.getElementById(id);

    let current = 0;

    const steps = 40;

    const increment = target / steps;

    let count = 0;

    const timer = setInterval(function () {

        count++;

        current += increment;

        if (count >= steps) {

            current = target;

            clearInterval(timer);

        }

        element.textContent =
            prefix +
            current.toFixed(decimals) +
            suffix;

    }, 25);

}


// DASHBOARD STATISTICS

function loadStatistics() {

    let totalRating = 0;

    let totalValue = 0;

    let goals = 0;

    players.forEach(function (player) {

        totalRating += player.rating;

        totalValue += player.value;

        goals += player.goals;

    });

    const average = players.length > 0
        ? totalRating / players.length
        : 0;

    animateNumber("totalPlayers", players.length);

    animateNumber(
        "averageRating",
        average,
        "",
        "",
        1
    );

    animateNumber(
        "marketValue",
        totalValue,
        "€",
        "M"
    );

    animateNumber("totalGoals", goals);

}


// PERFORMANCE CHART

function loadPerformanceChart() {

    const chart =
        document.getElementById("performanceChart");

    chart.innerHTML = "";

    players.forEach(function (player, index) {

        const column = document.createElement("div");

        column.className = "chart-column";

        const firstName = player.name.split(" ")[0];

        column.innerHTML = `

            <span class="chart-value">
                ${player.rating}
            </span>

            <div class="chart-bar"
                 style="
                    --height: ${player.rating * 0.75}%;
                    animation-delay: ${index * 0.1}s;
                 ">
            </div>

            <span class="chart-name">
                ${firstName}
            </span>

        `;

        chart.appendChild(column);

    });

}


// PLAYER LEADERBOARD

function loadLeaderboard() {

    const leaderboard =
        document.getElementById("leaderboard");

    // Use our own Bubble Sort algorithm
    const rankedPlayers =
        bubbleSort(players, "rating", true);

    leaderboard.innerHTML = "";

    rankedPlayers.slice(0, 5)
        .forEach(function (player, index) {

            const row = document.createElement("div");

            row.className = "leader-row";

            const initials = player.name
                .split(" ")
                .map(function (word) {
                    return word[0];
                })
                .join("");

            row.innerHTML = `

                <span class="rank">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <div class="player-avatar">
                    ${initials}
                </div>

                <div class="player-info">

                    <h4>${player.name}</h4>

                    <p>
                        ${player.club} · ${player.position}
                    </p>

                </div>

                <span class="rating">
                    ${player.rating}
                </span>

            `;

            leaderboard.appendChild(row);

        });

}


// INITIALISE DASHBOARD

loadStatistics();

loadPerformanceChart();

loadLeaderboard();

// ====================================
// SCOUTPRO MODULES
// ====================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c =>
        ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]
    );
}

function playerCard(p) {

    return `
        <article class="football-card">

            <div class="card-photo">

                <span class="photo-fallback">
                    ${escapeHTML(p.name.slice(0, 2))}
                </span>

                <img src="${escapeHTML(p.image || '')}"
                     alt="${escapeHTML(p.name)}"
                     onerror="this.style.display='none'">

                <span class="overall">${p.rating}</span>

                <span class="position">
                    ${escapeHTML(p.position)}
                </span>

            </div>

            <h3>${escapeHTML(p.name)}</h3>

            <p>${escapeHTML(p.club)}</p>

            <div class="player-stats">

                <div>
                    <strong>${p.goals}</strong>
                    <small>GOALS</small>
                </div>

                <div>
                    <strong>${p.assists ?? "—"}</strong>
                    <small>ASSISTS</small>
                </div>

                <div>
                    <strong>€${p.value}M</strong>
                    <small>EST. VALUE</small>
                </div>

            </div>

            <button class="secondary-btn"
                    onclick="savePlayer(${p.id})">
                ☆ Add to Shortlist
            </button>

        </article>
    `;
}


// PLAYER DATABASE

function renderPlayers() {

    const page = document.getElementById("players");

    page.innerHTML = `

        <div class="module-header">
            <h2>Player Database</h2>
            <p>Explore football talent · ${season}</p>
        </div>

        <input class="field"
               placeholder="Search player or club..."
               oninput="filterPlayers(this.value)">

        <div id="playerGrid" class="football-grid"></div>

    `;

    filterPlayers("");

}

function filterPlayers(query) {

    const filtered = players.filter(p =>
        (p.name + " " + p.club)
            .toLowerCase()
            .includes(query.toLowerCase())
    );

    document.getElementById("playerGrid").innerHTML =
        filtered.map(playerCard).join("") ||
        "<p>No players found.</p>";

}


// PLAYER RANKING

function renderRanking() {

    document.getElementById("ranking").innerHTML = `

        <div class="module-header">
            <h2>Player Rankings</h2>
            <p>Powered by Bubble Sort</p>
        </div>

        <select class="field"
                onchange="updateRanking(this.value)">

            <option value="rating">Overall Rating</option>
            <option value="goals">Goals</option>
            <option value="assists">Assists</option>
            <option value="value">Estimated Value</option>

        </select>

        <div class="panel" id="rankingResult"></div>

    `;

    updateRanking("rating");

}

function updateRanking(attribute) {

    const known = players.filter(
        p => p[attribute] !== null
    );

    const sorted = bubbleSort(
        known, attribute, true
    );

    document.getElementById("rankingResult").innerHTML =
        sorted.map((p, i) => `

            <div class="leader-row">

                <span class="rank">${i + 1}</span>

                <div class="player-info">
                    <h4>${escapeHTML(p.name)}</h4>
                    <p>${escapeHTML(p.club)}</p>
                </div>

                <span class="rating">
                    ${p[attribute]}
                </span>

            </div>

        `).join("");

}


// PLAYER COMPARISON

function playerOptions() {

    return players.map(p => `
        <option value="${p.id}">
            ${escapeHTML(p.name)}
        </option>
    `).join("");

}

function renderComparison() {

    document.getElementById("comparison").innerHTML = `

        <div class="module-header">
            <h2>Head to Head</h2>
            <p>Compare football player attributes</p>
        </div>

        <div class="control-row">

            <select id="compareA" class="field"
                    onchange="comparePlayers()">
                ${playerOptions()}
            </select>

            <select id="compareB" class="field"
                    onchange="comparePlayers()">
                ${playerOptions()}
            </select>

        </div>

        <div id="comparisonResult" class="panel"></div>

    `;

    document.getElementById("compareB").selectedIndex = 1;

    comparePlayers();

}

function comparePlayers() {

    const a = players.find(p =>
        p.id === Number(
            document.getElementById("compareA").value
        )
    );

    const b = players.find(p =>
        p.id === Number(
            document.getElementById("compareB").value
        )
    );

    const attributes = [
        "pace", "shooting", "passing",
        "dribbling", "defending", "physical"
    ];

    document.getElementById("comparisonResult").innerHTML = `

        <div class="comparison-names">
            <h3>${escapeHTML(a.name)}</h3>
            <h3>${escapeHTML(b.name)}</h3>
        </div>

        ${attributes.map(key => `

            <div class="compare-row">

                <strong>${a[key]}</strong>

                <div class="compare-track reverse">
                    <i style="width:${a[key]}%"></i>
                </div>

                <span>${key.toUpperCase()}</span>

                <div class="compare-track blue">
                    <i style="width:${b[key]}%"></i>
                </div>

                <strong>${b[key]}</strong>

            </div>

        `).join("")}

    `;

}


// TRANSFER FINDER

function renderTransfer() {

    document.getElementById("transfer").innerHTML = `

        <div class="module-header">
            <h2>Smart Transfer Finder</h2>
            <p>Find the best player for your budget</p>
        </div>

        <div class="panel">

            <label>Transfer Budget (€ Million)</label>

            <input type="number" id="budget"
                   class="field" value="100" min="0">

            <select id="transferPosition" class="field">

                <option value="ALL">All Positions</option>
                <option value="ST">Striker</option>
                <option value="CAM">Attacking Midfielder</option>
                <option value="CM">Central Midfielder</option>

            </select>

            <button class="primary-btn"
                    onclick="findTransfers()">
                Find Players
            </button>

        </div>

        <div id="transferResult"
             class="football-grid"></div>

    `;

    findTransfers();

}

function findTransfers() {

    const budget = Number(
        document.getElementById("budget").value
    );

    const position =
        document.getElementById("transferPosition").value;

    const available = players.filter(p =>
        p.value <= budget &&
        (position === "ALL" || p.position === position)
    );

    const ranked = bubbleSort(
        available, "rating", true
    );

    document.getElementById("transferResult").innerHTML =
        ranked.map(playerCard).join("") ||
        "<p>No suitable players found.</p>";

}


// SHORTLIST

let shortlist = JSON.parse(
    localStorage.getItem("scoutproShortlist") || "[]"
);

function savePlayer(id) {

    if (!shortlist.includes(id)) {

        shortlist.push(id);

        localStorage.setItem(
            "scoutproShortlist",
            JSON.stringify(shortlist)
        );

    }

    renderShortlist();

    alert("Player saved to your shortlist!");

}

function removeShortlist(id) {

    shortlist = shortlist.filter(item => item !== id);

    localStorage.setItem(
        "scoutproShortlist",
        JSON.stringify(shortlist)
    );

    renderShortlist();

}

function renderShortlist() {

    const saved = players.filter(p =>
        shortlist.includes(p.id)
    );

    document.getElementById("shortlist").innerHTML = `

        <div class="module-header">
            <h2>Scouting Shortlist</h2>
            <p>${saved.length} saved players</p>
        </div>

        <div class="football-grid">

            ${saved.map(p => `

                <div>
                    ${playerCard(p)}

                    <button class="secondary-btn"
                            onclick="removeShortlist(${p.id})">
                        Remove
                    </button>
                </div>

            `).join("") || "<p>Your shortlist is empty.</p>"}

        </div>

    `;

}


// SQUAD BUILDER

function renderSquad() {

    const formation = [
        ["LW", 20, 15], ["ST", 50, 12], ["RW", 80, 15],
        ["CM", 25, 40], ["CAM", 50, 35], ["CM", 75, 40],
        ["LB", 15, 70], ["CB", 38, 70],
        ["CB", 62, 70], ["RB", 85, 70],
        ["GK", 50, 90]
    ];

    document.getElementById("squad").innerHTML = `

        <div class="module-header">
            <h2>Dream Squad Builder</h2>
            <p>4-3-3 Formation · Select your players</p>
        </div>

        <div class="squad-pitch">

            ${formation.map(([pos, x, y]) => `

                <div class="squad-slot"
                     style="left:${x}%;top:${y}%">

                    <span>${pos}</span>

                    <select onchange="updateSquad(this)">

                        <option value="">Select</option>

                        ${playerOptions()}

                    </select>

                </div>

            `).join("")}

        </div>

        <h3 id="squadTotal">Squad value: €0M</h3>

    `;

}

function updateSquad(changed) {

    const selections = [
        ...document.querySelectorAll(".squad-slot select")
    ];

    if (changed.value && selections.some(s =>
        s !== changed && s.value === changed.value
    )) {
        alert("This player is already in your squad.");
        changed.value = "";
    }

    let total = 0;

    selections.forEach(select => {

        const p = players.find(item =>
            item.id === Number(select.value)
        );

        if (p) total += p.value;

    });

    document.getElementById("squadTotal").textContent =
        "Squad value: €" + total + "M";

}


// INITIALISE MODULES

renderPlayers();
renderRanking();
renderComparison();
renderTransfer();
renderShortlist();
renderSquad();

document.querySelector(".topbar p").textContent =
    "Season " + season + " | Stats: " + statsDate;


// ========================================
// SORTING ARENA
// ========================================

let sortingSteps = [];

let sortingIndex = 0;

let sortingTimer = null;

let sortingData = [];

let sortingAttribute = "rating";

let sortingMax = 100;


function renderSortingArena() {

    document.getElementById("sorting").innerHTML = `

        <div class="module-header">

            <div class="eyebrow">
                INTERACTIVE DATA STRUCTURE LAB
            </div>

            <h2>Sorting Arena</h2>

            <p>
                Visualise football player sorting
                algorithms in real time.
            </p>

        </div>

        <div class="panel">

            <div class="sorting-controls">

                <div>
                    <label>Algorithm</label>

                    <select id="sortAlgorithm" class="field">

                        <option value="bubble">
                            Bubble Sort
                        </option>

                        <option value="selection">
                            Selection Sort
                        </option>

                        <option value="insertion">
                            Insertion Sort
                        </option>

                    </select>
                </div>

                <div>
                    <label>Sort Attribute</label>

                    <select id="sortAttribute" class="field">

                        <option value="rating">Rating</option>
                        <option value="goals">Goals</option>
                        <option value="assists">Assists</option>
                        <option value="value">Market Value</option>

                    </select>
                </div>

                <div>
                    <label>Animation Speed</label>

                    <select id="sortSpeed" class="field">

                        <option value="1000">Slow</option>

                        <option value="500" selected>
                            Normal
                        </option>

                        <option value="150">Fast</option>

                    </select>
                </div>

            </div>

            <div class="arena-buttons">

                <button class="primary-btn"
                        onclick="startSorting()">
                    ▶ Start Sorting
                </button>

                <button class="secondary-btn"
                        onclick="pauseSorting()">
                    Ⅱ Pause
                </button>

                <button class="secondary-btn"
                        onclick="nextSortingStep()">
                    Next Step →
                </button>

                <button class="secondary-btn"
                        onclick="resetSorting()">
                    ↻ Reset
                </button>

                <button class="secondary-btn"
                        onclick="shuffleSorting()">
                    Shuffle Players
                </button>

            </div>

        </div>


        <div class="arena-stats">

            <div class="stat-card">
                <p>Comparisons</p>
                <h2 id="sortComparisons">0</h2>
            </div>

            <div class="stat-card">
                <p>Swaps</p>
                <h2 id="sortSwaps">0</h2>
            </div>

            <div class="stat-card">
                <p>Time Complexity</p>
                <h2>O(n²)</h2>
                <small>Average case</small>
            </div>

            <div class="stat-card">
                <p>Status</p>
                <h2 id="sortStatus">Ready</h2>
            </div>

        </div>


        <div class="panel">

            <div class="panel-header">

                <div>
                    <h3>Live Sorting Visualisation</h3>
                    <p>Highest value to lowest value</p>
                </div>

                <span class="tag">LIVE ALGORITHM</span>

            </div>

            <div id="sortingChart"
                 class="sorting-chart">
            </div>

            <div class="sorting-legend">

                <span>
                    <i class="legend-green"></i>
                    Player
                </span>

                <span>
                    <i class="legend-yellow"></i>
                    Comparing
                </span>

                <span>
                    <i class="legend-blue"></i>
                    Swapping
                </span>

            </div>

        </div>


        <div class="panel operation-panel">

            <h3>Live Operation Log</h3>

            <div id="sortMessage" class="operation-log">
                Ready to start sorting.
            </div>

        </div>

    `;

    document.getElementById("sortAlgorithm")
        .addEventListener("change", resetSorting);

    document.getElementById("sortAttribute")
        .addEventListener("change", resetSorting);

    document.getElementById("sortSpeed")
        .addEventListener("change", function () {

            if (sortingTimer !== null) {

                pauseSorting();

                startSorting();

            }

        });

    resetSorting();

}


// CREATE PLAYER BARS

function createSortingBars() {

    const chart =
        document.getElementById("sortingChart");

    chart.innerHTML = "";

    sortingMax = Math.max(
        1,
        ...sortingData.map(p => p[sortingAttribute])
    );

    sortingData.forEach(function (p) {

        const column = document.createElement("div");

        column.className = "sorting-column";

        column.id = "sorting-player-" + p.id;

        const height =
            (p[sortingAttribute] / sortingMax) * 180;

        column.innerHTML = `

            <span class="sorting-value">
                ${p[sortingAttribute]}
            </span>

            <div class="sorting-bar"
                 style="height:${height}px">
            </div>

            <img class="sorting-photo"
                 src="${escapeHTML(p.image || '')}"
                 onerror="this.style.display='none'"
                 alt="">

            <span class="sorting-name">
                ${escapeHTML(p.name)}
            </span>

        `;

        chart.appendChild(column);

    });

    drawSortingBars(sortingData, [], "normal");

}


// UPDATE BAR POSITIONS

function drawSortingBars(data, active, type) {

    const width = 100 / Math.max(data.length, 1);

    data.forEach(function (p, index) {

        const column = document.getElementById(
            "sorting-player-" + p.id
        );

        if (!column) return;

        column.style.width = width + "%";

        column.style.left = index * width + "%";

        const bar = column.querySelector(".sorting-bar");

        bar.className = "sorting-bar";

        if (active.includes(index)) {

            if (type === "compare") {

                bar.classList.add("comparing");

            } else if (type === "swap") {

                bar.classList.add("swapping");

            }

        }

        if (type === "complete") {

            bar.classList.add("completed");

        }

    });

}


// RESET

function resetSorting() {

    clearInterval(sortingTimer);

    sortingTimer = null;

    sortingSteps = [];

    sortingIndex = 0;

    sortingAttribute =
        document.getElementById("sortAttribute").value;

    sortingData = players.filter(
        p => Number.isFinite(p[sortingAttribute])
    );

    document.getElementById("sortComparisons")
        .textContent = "0";

    document.getElementById("sortSwaps")
        .textContent = "0";

    document.getElementById("sortStatus")
        .textContent = "Ready";

    document.getElementById("sortMessage")
        .textContent = "Ready to start sorting.";

    createSortingBars();

}


// SHUFFLE PLAYERS

function shuffleSorting() {

    resetSorting();

    for (let i = sortingData.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        let temp = sortingData[i];

        sortingData[i] = sortingData[j];

        sortingData[j] = temp;

    }

    createSortingBars();

    document.getElementById("sortMessage")
        .textContent = "Player records shuffled.";

}


// PREPARE ALGORITHM

function prepareSorting() {

    const algorithm =
        document.getElementById("sortAlgorithm").value;

    sortingSteps = generateSortingSteps(

        sortingData,

        sortingAttribute,

        algorithm

    );

    sortingIndex = 0;

}


// EXECUTE ONE ANIMATION STEP

function executeSortingStep() {

    if (sortingIndex >= sortingSteps.length) {

        clearInterval(sortingTimer);

        sortingTimer = null;

        return;

    }

    const step = sortingSteps[sortingIndex];

    drawSortingBars(
        step.data,
        step.active,
        step.type
    );

    document.getElementById("sortComparisons")
        .textContent = step.comparisons;

    document.getElementById("sortSwaps")
        .textContent = step.swaps;

    document.getElementById("sortMessage")
        .textContent = step.message;

    sortingIndex++;

    if (step.type === "complete") {

        clearInterval(sortingTimer);

        sortingTimer = null;

        document.getElementById("sortStatus")
            .textContent = "Complete";

    }

}


// START / RESUME

function startSorting() {

    if (sortingTimer !== null) return;

    if (
        sortingSteps.length === 0 ||
        sortingIndex >= sortingSteps.length
    ) {

        prepareSorting();

    }

    const speed = Number(
        document.getElementById("sortSpeed").value
    );

    document.getElementById("sortStatus")
        .textContent = "Running";

    sortingTimer = setInterval(
        executeSortingStep,
        speed
    );

}


// PAUSE

function pauseSorting() {

    clearInterval(sortingTimer);

    sortingTimer = null;

    if (
        sortingIndex > 0 &&
        sortingIndex < sortingSteps.length
    ) {

        document.getElementById("sortStatus")
            .textContent = "Paused";

    }

}


// MANUAL STEP

function nextSortingStep() {

    pauseSorting();

    if (sortingSteps.length === 0) {

        prepareSorting();

    }

    if (sortingIndex < sortingSteps.length) {

        document.getElementById("sortStatus")
            .textContent = "Manual";

        executeSortingStep();

    }

}


// INITIALISE SORTING ARENA

renderSortingArena();


// ========================================
// SCOUTPRO HASHING LAB
// ========================================

let scoutHashTable = new PlayerHashTable(
    7,
    "linear"
);

let hashBusy = false;


// MAIN DATABASE HASH TABLE

const playerDatabaseHash =
    new PlayerHashTable(17, "linear");

players.forEach(function (player) {

    playerDatabaseHash.insert(player);

});


// ========================================
// RENDER HASHING LAB
// ========================================

function renderHashingLab() {

    document.getElementById("hashing").innerHTML = `

        <div class="module-header">

            <div class="eyebrow">
                SMART PLAYER LOOKUP
            </div>

            <h2>Hashing Lab</h2>

            <p>
                Explore player storage, fast searching
                and collision handling.
            </p>

        </div>


        <div class="panel">

            <div class="hash-controls">

                <div>

                    <label>Collision Handling</label>

                    
<select id="hashMethod"
        class="field"
        onchange="resetHashLab()">

    <option value="linear">
        Linear Probing (Closed Hashing)
    </option>

    <option value="quadratic">
        Quadratic Probing (Closed Hashing)
    </option>

    <option value="chaining">
        Separate Chaining (Open Hashing)
    </option>

</select>


                </div>

               <div>
    <label>Table Size</label>

    <select id="hashSize"
        class="field"
        onchange="resetHashLab()">

        <option value="7">7 Slots</option>
        <option value="11">11 Slots</option>
        <option value="17">17 Slots</option>
        <option value="31">31 Slots</option>
        <option value="53">53 Slots</option>
        <option value="101">101 Slots</option>
        <option value="211">211 Slots</option>

    </select>
</div>

<div>
    <label>Select Player</label>

    <select id="hashPlayer" class="field">

        ${playerOptions()}

    </select>
</div>

            </div>


            <div class="arena-buttons">

                <button class="primary-btn"
                        onclick="insertHashPlayer()">
                    + Insert Player
                </button>

                <button class="secondary-btn"
                        onclick="searchHashPlayer()">
                    Search Player
                </button>

                <button class="secondary-btn"
                        onclick="loadAllHashPlayers()">
                    Load All Players
                </button>

                <button class="secondary-btn"
                        onclick="resetHashLab()">
                    Reset Table
                </button>

            </div>

        </div>


        <div class="arena-stats">

            <div class="stat-card">

                <p>Stored Players</p>

                <h2 id="hashCount">0</h2>

            </div>

            <div class="stat-card">

                <p>Collisions</p>

                <h2 id="hashCollisions">0</h2>

            </div>

            <div class="stat-card">

                <p>Load Factor</p>

                <h2 id="hashLoad">0%</h2>

            </div>

            <div class="stat-card">

                <p>Search Probes</p>

                <h2 id="hashProbes">0</h2>

            </div>

        </div>


        <div class="panel">

            <h3>Hash Function</h3>

            <div class="hash-formula"
                 id="hashFormula">

                h(key) = key % 7

            </div>

            <div class="hash-arrow">
                ↓
            </div>

            <h3>Scouting Database Slots</h3>

            <div id="hashTable"
                 class="hash-grid">
            </div>

            <div class="sorting-legend">

                <span>
                    <i class="legend-green"></i>
                    Stored
                </span>

                <span>
                    <i class="legend-yellow"></i>
                    Checking
                </span>

                <span>
                    <i class="legend-red"></i>
                    Collision
                </span>

            </div>

        </div>


        <div class="panel operation-panel">

            <h3>Live Operation Log</h3>

            <div class="operation-log"
                 id="hashMessage">

                Select a player to begin.

            </div>

        </div>


        <div id="hashSearchResult"></div>


        <div class="panel operation-panel">

            <h3>Search Algorithm Battle</h3>

            <p>
                Compare Linear Search and Hash Search
                using the full player database.
            </p>

            <button class="primary-btn"
                    onclick="compareSearchAlgorithms()">

                Run Search Comparison

            </button>

            <div id="searchBattleResult"></div>

        </div>

    `;

    drawHashTable();

}


// ========================================
// PLAYER CARD INSIDE HASH SLOT
// ========================================

function hashPlayerCard(player) {

    return `

        <div class="hash-player">

            <img src="${escapeHTML(player.image)}"
                 onerror="this.style.display='none'"
                 alt="">

            <strong>
                ${escapeHTML(player.name)}
            </strong>

            <small>ID: ${player.id}</small>

            <small>
                ${escapeHTML(player.club)}
            </small>

        </div>

    `;

}


// ========================================
// DRAW HASH TABLE
// ========================================

function drawHashTable(
    activeIndex = -1,
    activeType = "",
    snapshot = null
) {

    const container =
        document.getElementById("hashTable");

    const table =
        snapshot || scoutHashTable.table;

    let html = "";

    for (let i = 0; i < table.length; i++) {

        const entry = table[i];

        let content = "";

        if (entry === null) {

            content = `
                <div class="hash-empty">
                    Empty Slot
                </div>
            `;

       } else if (
    scoutHashTable.method !== "chaining"
) {

    content = hashPlayerCard(entry);

        } else {

            let current = entry;

            while (current !== null) {

                content +=
                    hashPlayerCard(current.player);

                if (current.next !== null) {

                    content += `
                        <div class="chain-arrow">↓</div>
                    `;

                }

                current = current.next;

            }

        }

        let state = "";

        if (i === activeIndex) {

            state = activeType;

        }

        html += `

            <div class="hash-slot ${state}">

                <div class="slot-number">

                    SLOT ${String(i).padStart(2, "0")}

                </div>

                ${content}

            </div>

        `;

    }

    container.innerHTML = html;

}


// ========================================
// UPDATE STATISTICS
// ========================================

function updateHashStats() {

    document.getElementById("hashCount")
        .textContent =
            scoutHashTable.count +
            "/" +
            scoutHashTable.size;

    document.getElementById("hashCollisions")
        .textContent =
            scoutHashTable.collisions;

    document.getElementById("hashLoad")
        .textContent =
            (
                scoutHashTable.getLoadFactor() * 100
            ).toFixed(1) + "%";

}


// ========================================
// ANIMATION DELAY
// ========================================

function hashDelay(ms) {

    return new Promise(
        resolve => setTimeout(resolve, ms)
    );

}


// ========================================
// PLAY HASHING ANIMATION
// ========================================

async function animateHashSteps(
    steps,
    oldTable = null
) {

    for (const step of steps) {

        document.getElementById("hashMessage")
            .textContent = step.message;

       if (
    step.type === "calculate" ||
    step.type === "check"
) {

    document.getElementById("hashFormula")
        .textContent = step.message;

}

        const snapshot =
            step.type === "success"
                ? null
                : oldTable;

        drawHashTable(
            step.index,
            step.type,
            snapshot
        );

        await hashDelay(650);

    }

    drawHashTable();

    updateHashStats();

}


// ========================================
// INSERT SELECTED PLAYER
// ========================================

async function insertHashPlayer() {

    if (hashBusy) return;

    const id = Number(
        document.getElementById("hashPlayer").value
    );

    const player =
        playerDatabaseHash.search(id).player;

    if (!player) return;

    hashBusy = true;

    try {

        const oldSize = scoutHashTable.size;

        const oldTable = JSON.parse(
            JSON.stringify(scoutHashTable.table)
        );

        const result =
            scoutHashTable.insert(player);

        if (!result.success) {

            document.getElementById("hashMessage")
                .textContent = result.message;

            return;

        }

        await animateHashSteps(

            result.steps,

            oldSize === scoutHashTable.size
                ? oldTable
                : null

        );

    } finally {

        hashBusy = false;

    }

}


// ========================================
// SEARCH SELECTED PLAYER
// ========================================

async function searchHashPlayer() {

    if (hashBusy) return;

    const id = Number(
        document.getElementById("hashPlayer").value
    );

    hashBusy = true;

    try {

        const result =
            scoutHashTable.search(id);

        await animateHashSteps(result.steps);

        document.getElementById("hashProbes")
            .textContent = result.probes;

        const container =
            document.getElementById(
                "hashSearchResult"
            );

        if (result.player !== null) {

            container.innerHTML = `

                <div class="panel operation-panel">

                    <h3>Player Found Successfully</h3>

                    <p>
                        Storage Index: ${result.index}
                        |
                        Probes: ${result.probes}
                    </p>

                    <div class="football-grid">

                        ${playerCard(result.player)}

                    </div>

                </div>

            `;

        } else {

            container.innerHTML = `

                <div class="panel operation-panel">

                    <h3>Player Not Found</h3>

                    <p>
                        Insert this player into
                        the hash table first.
                    </p>

                </div>

            `;

        }

    } finally {

        hashBusy = false;

    }

}


// ========================================
// LOAD ALL PLAYERS
// ========================================

async function loadAllHashPlayers() {

    if (hashBusy) return;

    hashBusy = true;

    try {

        for (const player of players) {

            const oldSize = scoutHashTable.size;

            const oldTable = JSON.parse(
                JSON.stringify(scoutHashTable.table)
            );

            const result =
                scoutHashTable.insert(player);

            if (result.success) {

                await animateHashSteps(

                    result.steps,

                    oldSize === scoutHashTable.size
                        ? oldTable
                        : null

                );

            }

        }

        document.getElementById("hashMessage")
            .textContent =
                "All player records loaded successfully.";

    } finally {

        hashBusy = false;

    }

}


// ========================================
// RESET HASH TABLE
// ========================================

function resetHashLab() {

    if (hashBusy) {

        document.getElementById("hashMethod").value =
            scoutHashTable.method;

        return;

    }

    const size = Number(
        document.getElementById("hashSize").value
    );

    const method =
        document.getElementById("hashMethod").value;

    scoutHashTable =
        new PlayerHashTable(size, method);

    document.getElementById("hashFormula")
        .textContent =
            "h(key) = key % " + size;

    document.getElementById("hashMessage")
        .textContent = "Hash table reset.";

    document.getElementById("hashProbes")
        .textContent = "0";

    document.getElementById("hashSearchResult")
        .innerHTML = "";

    drawHashTable();

    updateHashStats();

}


// ========================================
// SEARCH ALGORITHM BATTLE
// ========================================

function compareSearchAlgorithms() {

    const id = Number(
        document.getElementById("hashPlayer").value
    );

    const linearResult =
        linearSearchPlayer(players, id);

    const hashResult =
        playerDatabaseHash.search(id);

    const linearChecks =
        linearResult.comparisons;

    const hashChecks =
        hashResult.probes;

    const maxChecks = Math.max(
        linearChecks,
        hashChecks,
        1
    );

    let winner = "Draw";

    if (hashChecks < linearChecks) {

        winner = "Hash Search Wins!";

    } else if (linearChecks < hashChecks) {

        winner = "Linear Search Wins!";

    }

    document.getElementById(
        "searchBattleResult"
    ).innerHTML = `

        <div class="search-battle">

            <h3>
                Searching:
                ${escapeHTML(
                    linearResult.player
                        ? linearResult.player.name
                        : "Unknown"
                )}
            </h3>

            <div class="battle-label">

                <span>Linear Search — O(n)</span>

                <strong>
                    ${linearChecks} checks
                </strong>

            </div>

            <div class="battle-track">

                <div class="battle-linear"

                     style="width:${
                        linearChecks / maxChecks * 100
                     }%">

                </div>

            </div>


            <div class="battle-label">

                <span>
                    Hash Search — Expected O(1)
                </span>

                <strong>
                    ${hashChecks} checks
                </strong>

            </div>

            <div class="battle-track">

                <div class="battle-hash"

                     style="width:${
                        hashChecks / maxChecks * 100
                     }%">

                </div>

            </div>

            <div class="battle-winner">

                ${winner}

            </div>

        </div>

    `;

}


// ========================================
// INITIALISE HASHING LAB
// ========================================

renderHashingLab();

updateHashStats();


// ========================================
// SMART DATABASE SEARCH
// ========================================

function filterPlayers(query) {

    const keyword =
        query.trim().toLowerCase();

    let results;

    // Search by Player ID using Hashing

    if (/^\d+$/.test(keyword)) {

        const result =
            playerDatabaseHash.search(
                Number(keyword)
            );

        results = result.player
            ? [result.player]
            : [];

    }

    // Search by name or club

    else {

        results = players.filter(function (p) {

            return (

                p.name.toLowerCase()
                    .includes(keyword) ||

                p.club.toLowerCase()
                    .includes(keyword)

            );

        });

    }

    document.getElementById("playerGrid")
        .innerHTML = results.length > 0

        ? results.map(playerCard).join("")

        : "<p>No players found.</p>";

}


const databaseSearchInput =
    document.querySelector(
        "#players input"
    );

if (databaseSearchInput) {

    databaseSearchInput.placeholder =
        "Search player ID, name or club...";

}


// ========================================
// SORTING ALGORITHM BATTLE
// ========================================

let battleTimer = null;

function renderSortingBattle() {

    const section = document.createElement("div");

    section.className = "panel operation-panel";

    section.innerHTML = `

        <div class="module-header">

            <div class="eyebrow">
                PERFORMANCE LAB
            </div>

            <h2>Sorting Algorithm Battle</h2>

            <p>
                Three algorithms. Same player data.
                Which performs fewer operations?
            </p>

        </div>

        <select id="battleAttribute" class="field">

            <option value="rating">Player Rating</option>
            <option value="goals">Goals</option>
            <option value="assists">Assists</option>
            <option value="value">Market Value</option>

        </select>

        <div class="arena-buttons">

            <button class="primary-btn"
                    onclick="startAlgorithmBattle()">

                Start Battle

            </button>

            <button class="secondary-btn"
                    onclick="resetAlgorithmBattle()">

                Reset Battle

            </button>

        </div>

        <div id="algorithmBattleGrid"
             class="algorithm-battle-grid">
        </div>

        <div id="algorithmWinner"
             class="operation-log">

            Ready to start the competition.

        </div>

    `;

    document.getElementById("sorting")
        .appendChild(section);

    resetAlgorithmBattle();

}


function drawBattleCard(name, step, attribute, color) {

    const maximum = Math.max(
        1,
        ...step.data.map(p => p[attribute])
    );

    return `

        <div class="algorithm-card">

            <h3>${name}</h3>

            <div class="algorithm-bars">

                ${step.data.map((p, index) => `

                    <div class="algorithm-column">

                        <strong>${p[attribute]}</strong>

                        <div class="algorithm-bar"

                             style="
                             height:${
                                p[attribute] / maximum * 140
                             }px;

                             background:${
                                step.active.includes(index)
                                    ? "#fbbf24"
                                    : color
                             };">

                        </div>

                        <img src="${escapeHTML(p.image || '')}"
                             onerror="this.style.display='none'"
                             alt="">

                        <small>
                            ${escapeHTML(
                                p.name.split(" ").pop()
                            )}
                        </small>

                    </div>

                `).join("")}

            </div>

            <div class="algorithm-metrics">

                <p>
                    Comparisons:
                    <strong>${step.comparisons}</strong>
                </p>

                <p>
                    Swaps:
                    <strong>${step.swaps}</strong>
                </p>

                <p>
                    Total Operations:
                    <strong>
                        ${step.comparisons + step.swaps}
                    </strong>
                </p>

            </div>

            <div class="algorithm-status">

                ${
                    step.type === "complete"
                        ? "COMPLETED"
                        : step.type === "ready"
                            ? "READY"
                            : "PROCESSING..."
                }

            </div>

        </div>

    `;

}


function resetAlgorithmBattle() {

    clearInterval(battleTimer);

    battleTimer = null;

    const attribute =
        document.getElementById("battleAttribute").value;

    const initial = {

        data: players.filter(
            p => Number.isFinite(p[attribute])
        ),

        active: [],
        comparisons: 0,
        swaps: 0,
        type: "ready"

    };

    document.getElementById("algorithmBattleGrid")
        .innerHTML =

        drawBattleCard(
            "Bubble Sort", initial, attribute, "#4ade80"
        ) +

        drawBattleCard(
            "Selection Sort", initial, attribute, "#60a5fa"
        ) +

        drawBattleCard(
            "Insertion Sort", initial, attribute, "#c084fc"
        );

    document.getElementById("algorithmWinner")
        .textContent = "Ready to start the competition.";

}


function startAlgorithmBattle() {

    clearInterval(battleTimer);

    const attribute =
        document.getElementById("battleAttribute").value;

    const data = players.filter(
        p => Number.isFinite(p[attribute])
    );

    // Shuffle the records once.
    // Every algorithm receives the same order.

    for (let i = data.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        let temp = data[i];
        data[i] = data[j];
        data[j] = temp;

    }

    const algorithms = [

        {
            name: "Bubble Sort",
            color: "#4ade80",
            steps: generateSortingSteps(
                data, attribute, "bubble"
            )
        },

        {
            name: "Selection Sort",
            color: "#60a5fa",
            steps: generateSortingSteps(
                data, attribute, "selection"
            )
        },

        {
            name: "Insertion Sort",
            color: "#c084fc",
            steps: generateSortingSteps(
                data, attribute, "insertion"
            )
        }

    ];

    let frame = 0;

    const totalFrames = Math.max(
        ...algorithms.map(a => a.steps.length)
    );

    document.getElementById("algorithmWinner")
        .textContent = "Battle in progress...";

    battleTimer = setInterval(function () {

        document.getElementById("algorithmBattleGrid")
            .innerHTML = algorithms.map(function (a) {

                const index = Math.min(
                    frame,
                    a.steps.length - 1
                );

                return drawBattleCard(

                    a.name,
                    a.steps[index],
                    attribute,
                    a.color

                );

            }).join("");

        frame++;

        if (frame >= totalFrames) {

            clearInterval(battleTimer);

            battleTimer = null;

            showAlgorithmWinner(algorithms);

        }

    }, 350);

}


function showAlgorithmWinner(algorithms) {

    const results = algorithms.map(function (a) {

        const last = a.steps[a.steps.length - 1];

        return {

            name: a.name,

            operations:
                last.comparisons + last.swaps

        };

    });

    const minimum = Math.min(
        ...results.map(r => r.operations)
    );

    const winners = results.filter(
        r => r.operations === minimum
    );

    document.getElementById("algorithmWinner")
        .innerHTML = `

            <h3>
                Winner: ${
                    winners.map(w => w.name).join(" & ")
                }
            </h3>

            <p>
                Fewest total operations: ${minimum}
            </p>

            ${results.map(r => `

                <p>
                    ${r.name}: ${r.operations} operations
                </p>

            `).join("")}

        `;

}


renderSortingBattle();

document.getElementById("battleAttribute")
    .addEventListener("change", resetAlgorithmBattle);


// ========================================
// PLAYER RADAR ANALYSIS
// ========================================

let scoutRadarChart = null;


function renderRadarAnalysis() {

    const panel = document.createElement("div");

    panel.className = "panel operation-panel";

    panel.innerHTML = `

        <div class="module-header">

            <div class="eyebrow">
                ADVANCED SCOUTING ANALYTICS
            </div>

            <h2>Player Radar Analysis</h2>

            <p>
                Compare six key football attributes.
            </p>

        </div>

        <div class="radar-controls">

            <select id="radarPlayerA"
                    class="field"
                    onchange="updateRadarChart()">

                ${playerOptions()}

            </select>

            <select id="radarPlayerB"
                    class="field"
                    onchange="updateRadarChart()">

                ${playerOptions()}

            </select>

        </div>

        <div class="radar-player-header"
             id="radarPlayerHeader">
        </div>

        <div class="radar-container">

            <canvas id="playerRadarChart"></canvas>

        </div>

        <div id="radarAnalysis"
             class="operation-log">
        </div>

    `;

    document.getElementById("comparison")
        .appendChild(panel);

    document.getElementById("radarPlayerB")
        .selectedIndex = 1;

    updateRadarChart();

}


function updateRadarChart() {

    const idA = Number(
        document.getElementById("radarPlayerA").value
    );

    const idB = Number(
        document.getElementById("radarPlayerB").value
    );

    // Retrieve player records using hashing.

    const a = playerDatabaseHash.search(idA).player;

    const b = playerDatabaseHash.search(idB).player;

    if (!a || !b) return;

    const attributes = [

        "pace",
        "shooting",
        "passing",
        "dribbling",
        "defending",
        "physical"

    ];

    document.getElementById("radarPlayerHeader")
        .innerHTML = `

        <div class="radar-profile">

            <img src="${escapeHTML(a.image || '')}"
                 onerror="this.style.display='none'"
                 alt="">

            <h3>${escapeHTML(a.name)}</h3>

            <p>${escapeHTML(a.club)}</p>

            <strong style="color:#4ade80">
                ${a.rating} OVR
            </strong>

        </div>

        <div class="radar-versus">VS</div>

        <div class="radar-profile">

            <img src="${escapeHTML(b.image || '')}"
                 onerror="this.style.display='none'"
                 alt="">

            <h3>${escapeHTML(b.name)}</h3>

            <p>${escapeHTML(b.club)}</p>

            <strong style="color:#60a5fa">
                ${b.rating} OVR
            </strong>

        </div>

    `;

    if (typeof Chart === "undefined") {

        document.getElementById("radarAnalysis")
            .textContent =
            "Chart.js could not load. Check your internet connection.";

        return;

    }

    if (scoutRadarChart !== null) {

        scoutRadarChart.destroy();

    }

    scoutRadarChart = new Chart(

        document.getElementById("playerRadarChart"),

        {

            type: "radar",

            data: {

                labels: [
                    "Pace",
                    "Shooting",
                    "Passing",
                    "Dribbling",
                    "Defending",
                    "Physical"
                ],

                datasets: [

                    {

                        label: a.name,

                        data: attributes.map(
                            key => a[key]
                        ),

                        backgroundColor:
                            "rgba(74,222,128,0.20)",

                        borderColor: "#4ade80",

                        pointBackgroundColor: "#4ade80",

                        borderWidth: 2

                    },

                    {

                        label: b.name,

                        data: attributes.map(
                            key => b[key]
                        ),

                        backgroundColor:
                            "rgba(96,165,250,0.20)",

                        borderColor: "#60a5fa",

                        pointBackgroundColor: "#60a5fa",

                        borderWidth: 2

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                animation: {
                    duration: 1000
                },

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
                            color: "#294535"
                        },

                        angleLines: {
                            color: "#294535"
                        },

                        pointLabels: {

                            color: "#edf7ef",

                            font: {
                                size: 13
                            }

                        }

                    }

                },

                plugins: {

                    legend: {

                        labels: {
                            color: "#edf7ef"
                        }

                    }

                }

            }

        }

    );


    // Compare attribute advantages.

    let winsA = 0;

    let winsB = 0;

    attributes.forEach(function (key) {

        if (a[key] > b[key]) {

            winsA++;

        } else if (b[key] > a[key]) {

            winsB++;

        }

    });

    document.getElementById("radarAnalysis")
        .innerHTML = `

        <h3>Scouting Analysis</h3>

        <p>
            ${escapeHTML(a.name)} leads in
            ${winsA} attributes.
        </p>

        <p>
            ${escapeHTML(b.name)} leads in
            ${winsB} attributes.
        </p>

        <p>
            Player records retrieved using Hash Search.
        </p>

    `;

}


renderRadarAnalysis();


// ========================================
// PLAYER MANAGEMENT - CRUD
// ========================================

let editingPlayerId = null;


// ========================================
// RENDER PLAYER MANAGEMENT
// ========================================

function renderPlayerManagement() {

    const section =
        document.getElementById("players");

    section.innerHTML = `

        <div class="module-header">

            <div class="eyebrow">
                SCOUTING DATABASE
            </div>

            <h2>Player Management</h2>

            <p>
                Manage, search and analyse football players.
            </p>

        </div>

        <div class="arena-stats">

            <div class="stat-card">

                <p>Total Players</p>

                <h2 id="crudTotal">0</h2>

            </div>

            <div class="stat-card">

                <p>Hash Table Size</p>

                <h2 id="crudHashSize">0</h2>

            </div>

            <div class="stat-card">

                <p>Hash Load Factor</p>

                <h2 id="crudLoad">0%</h2>

            </div>

            <div class="stat-card">

                <p>Storage</p>

                <h2>Local</h2>

            </div>

        </div>

        <div class="panel">

            <div class="management-toolbar">

                <input type="text"
                       id="managementSearch"
                       class="field"
                       placeholder="Search ID, name or club..."
                       oninput="filterManagedPlayers(this.value)">

                <button class="primary-btn"
                        onclick="openPlayerForm()">

                    + Add New Player

                </button>

                <button class="secondary-btn"
                        onclick="restoreDefaultPlayers()">

                    Restore Defaults

                </button>

            </div>

        </div>

        <div id="playerGrid"
             class="football-grid">
        </div>

        <div id="playerModal"
             class="scout-modal">
        </div>

        <div id="reportModal"
             class="scout-modal">
        </div>

    `;

    updateManagementStats();

    filterManagedPlayers("");

}


// ========================================
// DISPLAY MANAGED PLAYER CARD
// ========================================

function managedPlayerCard(player) {

    return `

        <div class="managed-player-card">

            ${playerCard(player)}

            <div class="management-actions">

                <button class="secondary-btn"
                        onclick="openScoutingReport(${player.id})">

                    Report

                </button>

                <button class="secondary-btn"
                        onclick="openPlayerForm(${player.id})">

                    Edit

                </button>

                <button class="danger-btn"
                        onclick="deletePlayerRecord(${player.id})">

                    Delete

                </button>

            </div>

            <div class="player-id-label">

                Player ID: ${player.id}

            </div>

        </div>

    `;

}


// ========================================
// SEARCH PLAYERS
// ========================================

function filterManagedPlayers(query) {

    const keyword =
        query.trim().toLowerCase();

    let results;

    // Hash Search for numeric player ID

    if (/^\d+$/.test(keyword)) {

        const result =
            playerDatabaseHash.search(
                Number(keyword)
            );

        results = result.player
            ? [result.player]
            : [];

    }

    // Search by name, club or position

    else {

        results = players.filter(p =>

            p.name.toLowerCase().includes(keyword) ||

            p.club.toLowerCase().includes(keyword) ||

            p.position.toLowerCase().includes(keyword)

        );

    }

    document.getElementById("playerGrid")
        .innerHTML = results.length

        ? results.map(managedPlayerCard).join("")

        : "<p>No player records found.</p>";

}


// ========================================
// GENERATE NEXT PLAYER ID
// ========================================

function generatePlayerId() {

    return Math.max(
        100,
        ...players.map(p => p.id)
    ) + 1;

}


// ========================================
// OPEN ADD / EDIT PLAYER FORM
// ========================================

function openPlayerForm(id = null) {

    editingPlayerId = id;

    const player = id === null

        ? null

        : playerDatabaseHash.search(id).player;

    if (id !== null && !player) return;

    const p = player || {

        id: generatePlayerId(),
        name: "",
        nationality: "",
        club: "",
        position: "ST",
        goals: 0,
        assists: 0,
        rating: 75,
        value: 10,
        pace: 75,
        shooting: 75,
        passing: 75,
        dribbling: 75,
        defending: 75,
        physical: 75,
        image: ""

    };

    const modal =
        document.getElementById("playerModal");

    modal.innerHTML = `

        <div class="scout-modal-content">

            <div class="modal-heading">

                <h2>
                    ${
                        id === null
                            ? "Add New Player"
                            : "Edit Player"
                    }
                </h2>

                <button class="modal-close"
                        onclick="closePlayerForm()">

                    ×

                </button>

            </div>

            <form onsubmit="submitPlayerForm(event)">

                <div class="player-form-grid">

                    <div>

                        <label>Player ID</label>

                        <input class="field"
                               id="formId"
                               value="${p.id}"
                               readonly>

                    </div>

                    <div>

                        <label>Player Name</label>

                        <input class="field"
                               id="formName"
                               value="${escapeHTML(p.name)}"
                               required>

                    </div>

                    <div>

                        <label>Club</label>

                        <input class="field"
                               id="formClub"
                               value="${escapeHTML(p.club)}"
                               required>

                    </div>

                    <div>

                        <label>Nationality</label>

                        <input class="field"
                               id="formNationality"
                               value="${escapeHTML(p.nationality)}"
                               required>

                    </div>

                    <div>

                        <label>Position</label>

                        <select class="field"
                                id="formPosition">

                            ${[
                                "GK", "CB", "LB", "RB",
                                "CDM", "CM", "CAM",
                                "LW", "RW", "ST"
                            ].map(pos => `

                                <option value="${pos}"

                                    ${
                                        p.position === pos
                                            ? "selected"
                                            : ""
                                    }>

                                    ${pos}

                                </option>

                            `).join("")}

                        </select>

                    </div>

                    <div>

                        <label>Overall Rating</label>

                        <input type="number"
                               class="field"
                               id="formRating"
                               min="1"
                               max="100"
                               value="${p.rating}"
                               required>

                    </div>

                    <div>

                        <label>Goals</label>

                        <input type="number"
                               class="field"
                               id="formGoals"
                               min="0"
                               value="${p.goals ?? ''}">

                    </div>

                    <div>

                        <label>Assists</label>

                        <input type="number"
                               class="field"
                               id="formAssists"
                               min="0"
                               value="${p.assists ?? ''}">

                    </div>

                    <div>

                        <label>Market Value (€ Million)</label>

                        <input type="number"
                               class="field"
                               id="formValue"
                               min="0"
                               step="0.1"
                               value="${p.value}"
                               required>

                    </div>

                    <div>

                        <label>Image Path</label>

                        <input class="field"
                               id="formImage"
                               value="${escapeHTML(p.image || '')}"
                               placeholder="js/assets/player.jpeg">

                    </div>

                </div>

                <h3>Player Attributes</h3>

                <div class="player-form-grid">

                    ${[
                        "pace",
                        "shooting",
                        "passing",
                        "dribbling",
                        "defending",
                        "physical"
                    ].map(attribute => `

                        <div>

                            <label>
                                ${
                                    attribute.charAt(0)
                                        .toUpperCase() +
                                    attribute.slice(1)
                                }
                            </label>

                            <input type="number"
                                   class="field"
                                   id="form-${attribute}"
                                   min="1"
                                   max="100"
                                   value="${p[attribute]}"
                                   required>

                        </div>

                    `).join("")}

                </div>

                <div class="arena-buttons">

                    <button type="submit"
                            class="primary-btn">

                        Save Player

                    </button>

                    <button type="button"
                            class="secondary-btn"
                            onclick="closePlayerForm()">

                        Cancel

                    </button>

                </div>

            </form>

        </div>

    `;

    modal.classList.add("active");

}


// ========================================
// CLOSE FORM
// ========================================

function closePlayerForm() {

    document.getElementById("playerModal")
        .classList.remove("active");

}


// ========================================
// SAVE NEW OR EDITED PLAYER
// ========================================

function submitPlayerForm(event) {

    event.preventDefault();

    const value = id =>
        document.getElementById(id).value.trim();

    const optionalNumber = id =>
        value(id) === ""
            ? null
            : Number(value(id));

    const player = {

        id: Number(value("formId")),

        name: value("formName"),

        nationality: value("formNationality"),

        club: value("formClub"),

        position: value("formPosition"),

        goals: optionalNumber("formGoals"),

        assists: optionalNumber("formAssists"),

        rating: Number(value("formRating")),

        value: Number(value("formValue")),

        pace: Number(value("form-pace")),

        shooting: Number(value("form-shooting")),

        passing: Number(value("form-passing")),

        dribbling: Number(value("form-dribbling")),

        defending: Number(value("form-defending")),

        physical: Number(value("form-physical")),

        image: value("formImage")

    };

    if (
        !player.name ||
        !player.club ||
        !player.nationality
    ) {

        alert("Please complete all required fields.");

        return;

    }

    if (hashBusy) {

        alert("Please wait for the hashing animation to finish.");

        return;

    }

    // CREATE

    if (editingPlayerId === null) {

        players.push(player);

    }

    // UPDATE

    else {

        const index = players.findIndex(
            p => p.id === editingPlayerId
        );

        if (index !== -1) {

            players[index] = player;

        }

    }

    closePlayerForm();

    refreshScoutDatabase();

    alert("Player record saved successfully.");

}


// ========================================
// DELETE PLAYER
// ========================================

function deletePlayerRecord(id) {

    if (hashBusy) {

        alert("Please wait for the hashing animation to finish.");

        return;

    }

    const player =
        playerDatabaseHash.search(id).player;

    if (!player) return;

    const confirmed = confirm(

        "Delete " + player.name +
        " from the scouting database?"

    );

    if (!confirmed) return;

    const index = players.findIndex(
        p => p.id === id
    );

    if (index !== -1) {

        players.splice(index, 1);

    }

    shortlist = shortlist.filter(
        savedId => savedId !== id
    );

    localStorage.setItem(
        "scoutproShortlist",
        JSON.stringify(shortlist)
    );

    refreshScoutDatabase();

}


// ========================================
// RESTORE ORIGINAL PLAYERS
// ========================================

function restoreDefaultPlayers() {

    if (hashBusy) return;

    const confirmed = confirm(

        "Restore the original players? " +
        "All custom player changes will be removed."

    );

    if (!confirmed) return;

    players.splice(

        0,

        players.length,

        ...JSON.parse(
            JSON.stringify(defaultPlayers)
        )

    );

    refreshScoutDatabase();

}


// ========================================
// AUTOMATIC HASH TABLE UPDATE
// ========================================

function rebuildDatabaseHash() {

    let size = Math.max(
        17,
        players.length * 2 + 1
    );

    while (!playerDatabaseHash.isPrime(size)) {

        size++;

    }

    playerDatabaseHash.size = size;

    playerDatabaseHash.table =
        new Array(size).fill(null);

    playerDatabaseHash.count = 0;

    playerDatabaseHash.collisions = 0;

    players.forEach(function (player) {

        playerDatabaseHash.insert(player);

    });

}


// ========================================
// UPDATE MANAGEMENT STATISTICS
// ========================================

function updateManagementStats() {

    document.getElementById("crudTotal")
        .textContent = players.length;

    document.getElementById("crudHashSize")
        .textContent = playerDatabaseHash.size;

    document.getElementById("crudLoad")
        .textContent =

        (
            playerDatabaseHash.getLoadFactor() * 100
        ).toFixed(1) + "%";

}


// ========================================
// REFRESH ALL SCOUTPRO MODULES
// ========================================

function refreshScoutDatabase() {

    savePlayerDatabase();

    // Reload the website.
    // All modules and the database hash table
    // will be rebuilt using the saved records.

    window.location.reload();

}


// ========================================
// AUTOMATIC SCOUTING REPORT
// ========================================

function generateScoutingReport(player) {

    const attributes = [

        {
            name: "Pace",
            score: player.pace,
            strength: "Excellent speed and acceleration"
        },

        {
            name: "Shooting",
            score: player.shooting,
            strength: "Strong finishing ability"
        },

        {
            name: "Passing",
            score: player.passing,
            strength: "Excellent distribution and creativity"
        },

        {
            name: "Dribbling",
            score: player.dribbling,
            strength: "Strong ball control"
        },

        {
            name: "Defending",
            score: player.defending,
            strength: "Strong defensive awareness"
        },

        {
            name: "Physical",
            score: player.physical,
            strength: "Excellent physical strength"
        }

    ];

    const rankedAttributes = bubbleSort(

        attributes,

        "score",

        true

    );

    const strengths = rankedAttributes.filter(
        a => a.score >= 85
    );

    const weaknesses = rankedAttributes.filter(
        a => a.score < 70
    );

    let playingStyle = "Balanced Player";

    let description =
        "A versatile player with balanced attributes.";


    // STRIKER

    if (
        player.position === "ST" &&
        player.shooting >= 85 &&
        player.pace >= 80
    ) {

        playingStyle = "Advanced Forward";

        description =
            "Suitable for direct attacks, quick runs " +
            "and finishing inside the penalty area.";

    }

    // PHYSICAL STRIKER

    else if (
        player.position === "ST" &&
        player.physical >= 85
    ) {

        playingStyle = "Target Forward";

        description =
            "Suitable for holding up the ball " +
            "and supporting attacking teammates.";

    }

    // PLAYMAKER

    else if (
        ["CM", "CAM", "CDM"].includes(player.position) &&
        player.passing >= 85
    ) {

        playingStyle = "Creative Playmaker";

        description =
            "Suitable for controlling possession " +
            "and creating goal-scoring opportunities.";

    }

    // WINGER

    else if (
        ["LW", "RW"].includes(player.position) &&
        player.pace >= 85 &&
        player.dribbling >= 80
    ) {

        playingStyle = "Explosive Winger";

        description =
            "Suitable for wide attacks, one-on-one " +
            "situations and counterattacks.";

    }

    // DEFENDER

    else if (
        ["CB", "LB", "RB"].includes(player.position) &&
        player.defending >= 80
    ) {

        playingStyle = "Defensive Specialist";

        description =
            "Suitable for defensive organisation " +
            "and protecting the team's back line.";

    }

    // GOALKEEPER

    else if (player.position === "GK") {

        playingStyle = "Goalkeeper";

        description =
            "Specialised goalkeeper attributes are " +
            "required for a complete assessment.";

    }


    let category;

    if (player.rating >= 90) {

        category = "Elite Player";

    } else if (player.rating >= 85) {

        category = "World-Class Player";

    } else if (player.rating >= 80) {

        category = "First-Team Player";

    } else {

        category = "Development Player";

    }


    // MONEYBALL SCORE

    const moneyballScore = player.value > 0

        ? player.rating / player.value

        : null;


    return {

        attributes: rankedAttributes,

        strengths: strengths,

        weaknesses: weaknesses,

        playingStyle: playingStyle,

        description: description,

        category: category,

        moneyballScore: moneyballScore

    };

}


// ========================================
// DISPLAY SCOUTING REPORT
// ========================================

function openScoutingReport(id) {

    // Retrieve player using Hash Search

    const result = playerDatabaseHash.search(id);

    const player = result.player;

    if (!player) return;

    const report =
        generateScoutingReport(player);

    const modal =
        document.getElementById("reportModal");

    modal.innerHTML = `

        <div class="scout-modal-content">

            <div class="modal-heading">

                <h2>Professional Scouting Report</h2>

                <button class="modal-close"
                        onclick="closeScoutingReport()">

                    ×

                </button>

            </div>

            <div class="report-profile">

                <img src="${escapeHTML(player.image || '')}"
                     onerror="this.style.display='none'"
                     alt="">

                <div>

                    <div class="eyebrow">

                        ${report.category}

                    </div>

                    <h2>${escapeHTML(player.name)}</h2>

                    <p>
                        ${escapeHTML(player.club)}
                        |
                        ${escapeHTML(player.nationality)}
                        |
                        ${escapeHTML(player.position)}
                    </p>

                    <div class="report-rating">

                        ${player.rating} OVR

                    </div>

                </div>

            </div>

            <div class="report-summary">

                <div>

                    <small>Market Value</small>

                    <h3>€${player.value}M</h3>

                </div>

                <div>

                    <small>Goals</small>

                    <h3>${player.goals ?? "—"}</h3>

                </div>

                <div>

                    <small>Assists</small>

                    <h3>${player.assists ?? "—"}</h3>

                </div>

            </div>

            <h3>Attribute Analysis</h3>

            <p>Sorted from highest to lowest using Bubble Sort.</p>

            <div class="report-attributes">

                ${report.attributes.map(a => `

                    <div class="report-attribute">

                        <span>${a.name}</span>

                        <div class="report-track">

                            <div class="report-fill"

                                 style="

                                 width:${a.score}%;

                                 background:${
                                    a.score >= 85
                                        ? "#4ade80"
                                        : a.score >= 70
                                            ? "#fbbf24"
                                            : "#ef4444"
                                 };

                                 ">

                            </div>

                        </div>

                        <strong>${a.score}</strong>

                    </div>

                `).join("")}

            </div>

            <div class="report-analysis-grid">

                <div class="report-strengths">

                    <h3>Strengths</h3>

                    ${
                        report.strengths.length

                        ? report.strengths.map(a => `

                            <p>✓ ${a.strength}</p>

                        `).join("")

                        : "<p>No attributes above the elite threshold.</p>"
                    }

                </div>

                <div class="report-weaknesses">

                    <h3>Development Areas</h3>

                    ${
                        report.weaknesses.length

                        ? report.weaknesses.map(a => `

                            <p>• Improve ${a.name.toLowerCase()}</p>

                        `).join("")

                        : "<p>No attributes below 70.</p>"
                    }

                </div>

            </div>

            <div class="report-style">

                <small>RECOMMENDED PLAYING STYLE</small>

                <h2>${report.playingStyle}</h2>

                <p>${report.description}</p>

            </div>

            <div class="report-style">

                <small>MONEYBALL VALUE SCORE</small>

                <h2>

                    ${
                        report.moneyballScore === null

                        ? "N/A"

                        : report.moneyballScore.toFixed(2)
                    }

                </h2>

                <p>
                    Overall rating divided by market value
                    in millions of euros.
                </p>

                <p>
                    Higher scores suggest better value
                    according to this simplified model.
                </p>

            </div>

            <div class="operation-log">

                Data Structure Information

                <p>Search Algorithm: Hash Search</p>

                <p>Player ID: ${player.id}</p>

                <p>Storage Index: ${result.index}</p>

                <p>Search Probes: ${result.probes}</p>

                <p>Sorting Algorithm: Bubble Sort</p>

            </div>

            <div class="arena-buttons">

                <button class="primary-btn"
                        onclick="savePlayer(${player.id})">

                    Add to Shortlist

                </button>

                <button class="secondary-btn"
                        onclick="closeScoutingReport()">

                    Close Report

                </button>

            </div>

        </div>

    `;

    modal.classList.add("active");

}


function closeScoutingReport() {

    document.getElementById("reportModal")
        .classList.remove("active");

}


// ========================================
// INITIALISE PLAYER MANAGEMENT
// ========================================

rebuildDatabaseHash();

renderPlayerManagement();

