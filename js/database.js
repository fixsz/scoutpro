
/* ==========================================
   SCOUTPRO - DATABASE MANAGEMENT
========================================== */


/* ==========================================
   1. CREATE DATABASE MANAGEMENT INTERFACE
========================================== */

function renderDatabaseManagement() {

    const page = document.getElementById("players");

    const panel = document.createElement("div");

    panel.id = "databaseManagementPanel";
    panel.className = "panel database-panel";

    panel.innerHTML = `

        <div class="database-heading">

            <span>DATA MANAGEMENT</span>

            <h2>Database Management Centre</h2>

            <p>
                Import, export and manage football
                player records.
            </p>

        </div>

        <div class="database-stat-grid">

            <div class="database-stat">
                <span>Total Records</span>
                <strong>${players.length}</strong>
            </div>

            <div class="database-stat">
                <span>Duplicate Records</span>
                <strong id="databaseDuplicateCount">0</strong>
            </div>

            <div class="database-stat">
                <span>Storage Format</span>
                <strong>JSON</strong>
            </div>

        </div>

        <div class="database-action-grid">

            <div class="database-action">

                <h3>Export Player Database</h3>

                <p>
                    Download all player information
                    into a JSON backup file.
                </p>

                <button class="primary-btn"
                    onclick="exportPlayerDatabase()">

                    Export JSON

                </button>

            </div>

            <div class="database-action">

                <h3>Import Player Database</h3>

                <p>
                    Import player records and skip
                    duplicate entries automatically.
                </p>

                <input type="file"
                    id="databaseImportFile"
                    accept=".json,application/json"
                    hidden
                    onchange="importPlayerDatabase(event)">

                <button class="primary-btn"
                    onclick="document.getElementById(
                        'databaseImportFile'
                    ).click()">

                    Import JSON

                </button>

            </div>

            <div class="database-action">

                <h3>Duplicate Detection</h3>

                <p>
                    Scan the existing database for
                    repeated player identities or IDs.
                </p>

                <button class="secondary-btn"
                    onclick="scanDuplicatePlayers()">

                    Scan Database

                </button>

            </div>

        </div>

        <div id="databaseMessage"
            class="database-message">

            Database management system ready.

        </div>

        <div id="duplicateResult"></div>

    `;

    page.appendChild(panel);

    updateDuplicateCount();

}


/* ==========================================
   2. EXPORT DATABASE
========================================== */

function exportPlayerDatabase() {

    const backup = {

        application: "ScoutPro",

        version: 1,

        exportedAt: new Date().toISOString(),

        totalPlayers: players.length,

        players: players

    };

    const jsonData = JSON.stringify(
        backup,
        null,
        4
    );

    const blob = new Blob(
        [jsonData],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "ScoutPro_Player_Database.json";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(function() {
        URL.revokeObjectURL(url);
    }, 1000);

    showDatabaseMessage(
        players.length +
        " player records prepared for download.",
        "success"
    );

}


/* ==========================================
   3. NORMALISE PLAYER IDENTITY
========================================== */

function normalisePlayerText(value) {

    return String(value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, " ");

}


function getPlayerIdentity(player) {

    return normalisePlayerText(player.name)
        + "|"
        + normalisePlayerText(player.nationality);

}


/* ==========================================
   4. FIND DUPLICATE PLAYERS
========================================== */

function findDuplicatePlayers(data) {

    const identities = new Set();

    const ids = new Set();

    const duplicates = [];

    for (const player of data) {

        const identity = getPlayerIdentity(player);

        if (
            identities.has(identity) ||
            ids.has(player.id)
        ) {

            duplicates.push(player);

        }

        identities.add(identity);

        ids.add(player.id);

    }

    return duplicates;

}


function updateDuplicateCount() {

    const duplicates = findDuplicatePlayers(players);

    document.getElementById(
        "databaseDuplicateCount"
    ).textContent = duplicates.length;

}


function scanDuplicatePlayers() {

    const duplicates = findDuplicatePlayers(players);

    const result = document.getElementById(
        "duplicateResult"
    );

    updateDuplicateCount();

    if (duplicates.length === 0) {

        result.innerHTML = `

            <div class="database-success">

                No duplicate players detected.

            </div>

        `;

        return;

    }

    result.innerHTML = `

        <div class="database-warning">

            ${duplicates.length}
            possible duplicate record(s) detected.

        </div>

        ${duplicates.map(player => `

            <div class="duplicate-player-row">

                <strong>
                    ${escapeHTML(player.name)}
                </strong>

                <span>ID: ${player.id}</span>

                <span>
                    ${escapeHTML(player.club)}
                </span>

            </div>

        `).join("")}

    `;

}


/* ==========================================
   5. VALIDATE IMPORTED PLAYER RECORDS
========================================== */

function validateImportedPlayer(player) {

    if (!player || typeof player !== "object") {
        return false;
    }

    if (
        !Number.isSafeInteger(player.id) ||
        player.id <= 0
    ) {
        return false;
    }

    const textFields = [
        "name",
        "club",
        "nationality",
        "position"
    ];

    for (const field of textFields) {

        if (
            typeof player[field] !== "string" ||
            player[field].trim() === "" ||
            player[field].length > 150 ||
            /[<>"'`&]/.test(player[field])
        ) {
            return false;
        }

    }

    const validPositions = [

        "GK", "CB", "LB", "RB",
        "CDM", "CM", "CAM",
        "LW", "RW", "ST"

    ];

    if (!validPositions.includes(player.position)) {
        return false;
    }

    const attributes = [

        "rating",
        "pace",
        "shooting",
        "passing",
        "dribbling",
        "defending",
        "physical"

    ];

    for (const attribute of attributes) {

        if (
            !Number.isFinite(player[attribute]) ||
            player[attribute] < 1 ||
            player[attribute] > 100
        ) {
            return false;
        }

    }

    if (
        !Number.isFinite(player.value) ||
        player.value < 0
    ) {
        return false;
    }

    for (const field of ["goals", "assists"]) {

        if (
            player[field] !== null &&
            (
                !Number.isSafeInteger(player[field]) ||
                player[field] < 0
            )
        ) {
            return false;
        }

    }

    if (
        player.image !== undefined &&
        player.image !== null &&
        player.image !== ""
    ) {

        if (
            typeof player.image !== "string" ||
            !/^js\/assets\/[a-zA-Z0-9_. -]+\.(jpeg|jpg|png|webp)$/i
                .test(player.image)
        ) {
            return false;
        }

    }

    return true;

}


/* ==========================================
   6. IMPORT PLAYER DATABASE
========================================== */

async function importPlayerDatabase(event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    try {

        if (file.size > 10 * 1024 * 1024) {

            throw new Error(
                "JSON file is larger than 10 MB."
            );

        }

        const content = await file.text();

        const importedData = JSON.parse(content);

        const importedPlayers = Array.isArray(importedData)

            ? importedData

            : importedData && importedData.players;

        if (!Array.isArray(importedPlayers)) {

            throw new Error(
                "Invalid ScoutPro database format."
            );

        }

        if (importedPlayers.length > 5000) {

            throw new Error(
                "Import supports up to 5,000 records."
            );

        }

        const existingIds = new Set(
            players.map(player => player.id)
        );

        const existingIdentities = new Set(
            players.map(player =>
                getPlayerIdentity(player)
            )
        );

        const acceptedPlayers = [];

        let duplicateCount = 0;

        let invalidCount = 0;

        let idConflictCount = 0;

        for (const player of importedPlayers) {

            if (!validateImportedPlayer(player)) {

                invalidCount++;

                continue;

            }

            const identity = getPlayerIdentity(player);

            if (existingIdentities.has(identity)) {

                duplicateCount++;

                continue;

            }

            if (existingIds.has(player.id)) {

                idConflictCount++;

                continue;

            }

            const cleanPlayer = {

                id: player.id,

                name: player.name.trim(),

                club: player.club.trim(),

                nationality: player.nationality.trim(),

                position: player.position,

                goals: player.goals,

                assists: player.assists,

                rating: player.rating,

                value: player.value,

                pace: player.pace,

                shooting: player.shooting,

                passing: player.passing,

                dribbling: player.dribbling,

                defending: player.defending,

                physical: player.physical,

                image: player.image || ""

            };

            acceptedPlayers.push(cleanPlayer);

            existingIds.add(cleanPlayer.id);

            existingIdentities.add(identity);

        }

        const summary =

            "Import Analysis\n\n" +

            "Records received: " +
            importedPlayers.length + "\n" +

            "New players: " +
            acceptedPlayers.length + "\n" +

            "Duplicate players: " +
            duplicateCount + "\n" +

            "Conflicting IDs: " +
            idConflictCount + "\n" +

            "Invalid records: " +
            invalidCount;

        if (acceptedPlayers.length === 0) {

            showDatabaseMessage(
                summary,
                "warning"
            );

            return;

        }

        const confirmed = confirm(

            summary +

            "\n\nImport the new players?"

        );

        if (!confirmed) {

            showDatabaseMessage(
                "Import cancelled.",
                "warning"
            );

            return;

        }

        const originalLength = players.length;

        players.push(...acceptedPlayers);

        try {

            savePlayerDatabase();

        } catch (error) {

            players.splice(originalLength);

            throw error;

        }

        alert(

            "Import completed successfully!\n\n" +

            acceptedPlayers.length +

            " new players added."

        );

        window.location.reload();

    } catch (error) {

        showDatabaseMessage(

            "Import failed: " + error.message,

            "error"

        );

    } finally {

        event.target.value = "";

    }

}


/* ==========================================
   7. PREVENT MANUAL DUPLICATE ENTRY
========================================== */

document.addEventListener("submit", function(event) {

    const form = event.target;

    const nameField = form.querySelector("#formName");

    const nationalityField = form.querySelector(
        "#formNationality"
    );

    const idField = form.querySelector("#formId");

    if (
        !nameField ||
        !nationalityField ||
        !idField
    ) {
        return;
    }

    const enteredPlayer = {

        name: nameField.value,

        nationality: nationalityField.value

    };

    const enteredId = Number(idField.value);

    const identity = getPlayerIdentity(enteredPlayer);

    const duplicate = players.some(player =>

        player.id !== enteredId &&

        getPlayerIdentity(player) === identity

    );

    if (duplicate) {

        event.preventDefault();

        event.stopImmediatePropagation();

        alert(

            "Possible duplicate player detected!\n\n" +

            "A player with the same name and " +

            "nationality already exists."

        );

    }

}, true);


/* ==========================================
   8. DATABASE MESSAGE
========================================== */

function showDatabaseMessage(message, type) {

    const element = document.getElementById(
        "databaseMessage"
    );

    element.textContent = message;

    element.className =

        "database-message database-" + type;

}


/* ==========================================
   9. HASHING BENCHMARK INTERFACE
========================================== */

function renderHashingBenchmark() {

    const page = document.getElementById("hashing");

    const panel = document.createElement("div");

    panel.className = "panel benchmark-panel";

    panel.innerHTML = `

        <div class="database-heading">

            <span>PERFORMANCE TESTING</span>

            <h2>Large Dataset Hashing Benchmark</h2>

            <p>

                Compare Linear Search and Hash Search
                using large synthetic player datasets.

            </p>

        </div>

        <div class="benchmark-controls">

            <div>

                <label>Dataset Size</label>

                <select id="benchmarkSize">

                    <option value="100">
                        100 Players
                    </option>

                    <option value="1000">
                        1,000 Players
                    </option>

                    <option value="10000">
                        10,000 Players
                    </option>

                    <option value="50000">
                        50,000 Players
                    </option>

                </select>

            </div>

            <div>

                <label>Dataset Distribution</label>

                <select id="benchmarkDistribution">

                    <option value="normal">
                        Collision-Free Example
                    </option>

                    <option value="collision">
                        Collision Example
                    </option>

                </select>

            </div>

            <button class="primary-btn"
                id="benchmarkRunButton"
                onclick="runHashingBenchmark()">

                Run Benchmark

            </button>

        </div>

        <div id="benchmarkStatus"
            class="database-message">

            Select a dataset size to begin.

        </div>

        <div id="benchmarkResults"></div>

    `;

    page.appendChild(panel);

}


/* ==========================================
   10. GENERATE SYNTHETIC PLAYER RECORDS
========================================== */

function generateBenchmarkPlayers(
    amount,
    capacity,
    distribution
) {

    const records = [];

    for (let i = 0; i < amount; i++) {

        let id = i + 1;

        if (
            distribution === "collision" &&
            i % 2 === 1
        ) {

            id = i + capacity;

        }

        records.push({

            id: id,

            name: "Benchmark Player " + (i + 1),

            club: "Test Football Club",

            rating: 60 + (i % 40)

        });

    }

    return records;

}


/* ==========================================
   11. RUN LARGE DATASET BENCHMARK
========================================== */

async function runHashingBenchmark() {

    const amount = Number(

        document.getElementById(
            "benchmarkSize"
        ).value

    );

    const distribution = document.getElementById(
        "benchmarkDistribution"
    ).value;

    const button = document.getElementById(
        "benchmarkRunButton"
    );

    const status = document.getElementById(
        "benchmarkStatus"
    );

    const result = document.getElementById(
        "benchmarkResults"
    );

    button.disabled = true;

    result.innerHTML = "";

    status.textContent =

        "Generating " +

        amount.toLocaleString() +

        " synthetic player records...";

    try {

        // Allow the browser to display the message.

        await new Promise(resolve =>

            setTimeout(resolve, 50)

        );

        // Create a temporary hash table.

        const capacity = amount * 2 + 1;

        const benchmarkHash = new PlayerHashTable(

            capacity,

            "linear"

        );

        const testPlayers = generateBenchmarkPlayers(

            amount,

            capacity,

            distribution

        );

        // Measure hash table construction.

        const buildStart = performance.now();

        for (const player of testPlayers) {

            const inserted = benchmarkHash.insert(player);

            if (!inserted.success) {

                throw new Error(
                    "Benchmark insertion failed."
                );

            }

        }

        const buildTime =

            performance.now() - buildStart;

        // Select evenly distributed search targets.

        const sampleCount = Math.min(amount, 200);

        const searchTargets = [];

        for (let i = 0; i < sampleCount; i++) {

            const index = Math.round(

                i * (amount - 1) /

                (sampleCount - 1)

            );

            searchTargets.push(

                testPlayers[index].id

            );

        }

        let linearOperations = 0;

        let hashOperations = 0;

        // Measure Linear Search.

        const linearStart = performance.now();

        for (const id of searchTargets) {

            const found = linearSearchPlayer(

                testPlayers,

                id

            );

            if (!found.player) {

                throw new Error(
                    "Linear Search failed."
                );

            }

            linearOperations += found.comparisons;

        }

        const linearTime =

            performance.now() - linearStart;

        // Measure Hash Search.

        const hashStart = performance.now();

        for (const id of searchTargets) {

            const found = benchmarkHash.search(id);

            if (!found.player) {

                throw new Error(
                    "Hash Search failed."
                );

            }

            hashOperations += found.probes;

        }

        const hashTime =

            performance.now() - hashStart;

        const averageLinear =

            linearOperations / sampleCount;

        const averageHash =

            hashOperations / sampleCount;

        const reduction =

            (1 - averageHash / averageLinear) * 100;

        displayBenchmarkResults({

            amount,

            capacity,

            sampleCount,

            averageLinear,

            averageHash,

            linearTime,

            hashTime,

            buildTime,

            reduction,

            collisions: benchmarkHash.collisions,

            loadFactor: benchmarkHash.getLoadFactor()

        });

        status.textContent =

            "Benchmark completed successfully.";

    } catch (error) {

        status.textContent =

            "Benchmark failed: " + error.message;

    } finally {

        button.disabled = false;

    }

}


/* ==========================================
   12. DISPLAY BENCHMARK RESULTS
========================================== */

function displayBenchmarkResults(data) {

    const result = document.getElementById(
        "benchmarkResults"
    );

    const hashWidth = Math.min(

        100,

        data.averageHash /

        data.averageLinear * 100

    );

    result.innerHTML = `

        <div class="benchmark-stat-grid">

            <div class="database-stat">

                <span>Dataset Size</span>

                <strong>
                    ${data.amount.toLocaleString()}
                </strong>

            </div>

            <div class="database-stat">

                <span>Hash Table Capacity</span>

                <strong>
                    ${data.capacity.toLocaleString()}
                </strong>

            </div>

            <div class="database-stat">

                <span>Collisions</span>

                <strong>
                    ${data.collisions.toLocaleString()}
                </strong>

            </div>

            <div class="database-stat">

                <span>Load Factor</span>

                <strong>
                    ${(data.loadFactor * 100).toFixed(1)}%
                </strong>

            </div>

        </div>

        <div class="benchmark-comparison">

            <h3>Average Search Operations</h3>

            <div class="benchmark-label">

                <span>Linear Search</span>

                <strong>

                    ${data.averageLinear.toLocaleString(
                        undefined,
                        { maximumFractionDigits: 2 }
                    )}

                    comparisons

                </strong>

            </div>

            <div class="benchmark-track">

                <div class="benchmark-linear"
                    style="width:100%">

                </div>

            </div>

            <div class="benchmark-label">

                <span>Hash Search</span>

                <strong>

                    ${data.averageHash.toFixed(2)}

                    probes

                </strong>

            </div>

            <div class="benchmark-track">

                <div class="benchmark-hash"
                    style="width:${hashWidth}%">

                </div>

            </div>

        </div>

        <div class="benchmark-highlight">

            <strong>

                ${data.reduction.toFixed(2)}%

            </strong>

            <p>

                Fewer lookup operations using Hash Search

            </p>

        </div>

        <div class="benchmark-table-wrapper">

            <table class="benchmark-table">

                <thead>

                    <tr>

                        <th>Measurement</th>

                        <th>Linear Search</th>

                        <th>Hash Search</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td>Average Operations</td>

                        <td>
                            ${data.averageLinear.toFixed(2)}
                        </td>

                        <td>
                            ${data.averageHash.toFixed(2)}
                        </td>

                    </tr>

                    <tr>

                        <td>Measured Search Time</td>

                        <td>
                            ${data.linearTime.toFixed(3)} ms
                        </td>

                        <td>
                            ${data.hashTime.toFixed(3)} ms
                        </td>

                    </tr>

                    <tr>

                        <td>Average Time Complexity</td>

                        <td>O(n)</td>

                        <td>O(1)*</td>

                    </tr>

                    <tr>

                        <td>Worst Case Complexity</td>

                        <td>O(n)</td>

                        <td>O(n)</td>

                    </tr>

                </tbody>

            </table>

        </div>

        <div class="benchmark-note">

            <p>

                Successful searches tested:

                ${data.sampleCount}

            </p>

            <p>

                Hash table construction time:

                ${data.buildTime.toFixed(3)} ms

            </p>

            <p>

                *Average O(1) assumes a suitable hash
                function and controlled load factor.

            </p>

            <p>

                Search times vary depending on browser,
                hardware and JavaScript execution.

                Operation counts provide a more stable
                algorithm comparison.

            </p>

        </div>

    `;

}


/* ==========================================
   INITIALISE DATABASE MODULE
========================================== */

renderDatabaseManagement();

renderHashingBenchmark();
