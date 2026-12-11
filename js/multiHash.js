/* ==========================================
   SCOUTPRO - MULTIPLE HASH INDEXES
========================================== */


/* ==========================================
   1. LINKED LIST NODE
========================================== */

class MultiHashNode {

    constructor(key, player) {

        this.key = key;
        this.player = player;
        this.next = null;

    }

}


/* ==========================================
   2. SECONDARY HASH TABLE
========================================== */

class SecondaryHashTable {

    constructor(size, attribute) {

        this.size = size;
        this.attribute = attribute;
        this.table = new Array(size).fill(null);

        this.count = 0;
        this.collisions = 0;
        this.sharedKeys = 0;

    }


    // Normalise numeric and string keys

    normalise(key) {

        if (
            this.attribute === "id" ||
            this.attribute === "rating"
        ) {

            return Number(key);

        }

        return String(key)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, " ");

    }


    // Hash function

    hash(key) {

        key = this.normalise(key);

        // Numeric hashing

        if (typeof key === "number") {

            return ((key % this.size) + this.size)
                % this.size;

        }

        // String hashing

        let hashValue = 0;

        for (let i = 0; i < key.length; i++) {

            hashValue = (

                hashValue * 31 +
                key.charCodeAt(i)

            ) % this.size;

        }

        return hashValue;

    }


    // Insert using separate chaining

    insert(player) {

        const key = this.normalise(
            player[this.attribute]
        );

        const index = this.hash(key);

        const newNode = new MultiHashNode(
            key,
            player
        );

        if (this.table[index] === null) {

            this.table[index] = newNode;

        } else {

            let current = this.table[index];

            let sameKey = false;
            let differentKey = false;

            while (current !== null) {

                if (current.key === key) {

                    sameKey = true;

                } else {

                    differentKey = true;

                }

                if (current.next === null) {

                    break;

                }

                current = current.next;

            }

            if (sameKey) {

                this.sharedKeys++;

            }

            if (differentKey) {

                this.collisions++;

            }

            current.next = newNode;

        }

        this.count++;

    }


    // Search for all matching players

    search(key) {

        key = this.normalise(key);

        const index = this.hash(key);

        const results = [];
        const steps = [];

        let comparisons = 0;

        let current = this.table[index];

        while (current !== null) {

            comparisons++;

            const matched = current.key === key;

            steps.push({

                index: index,

                nodeIndex: comparisons - 1,

                player: current.player,

                matched: matched

            });

            if (matched) {

                results.push(current.player);

            }

            current = current.next;

        }

        return {

            key: key,

            index: index,

            results: results,

            comparisons: comparisons,

            steps: steps

        };

    }


    // Count occupied buckets

    getOccupiedBuckets() {

        let occupied = 0;

        for (const bucket of this.table) {

            if (bucket !== null) {

                occupied++;

            }

        }

        return occupied;

    }


    // Calculate load factor

    getLoadFactor() {

        return this.count / this.size;

    }

}


/* ==========================================
   3. MULTIPLE HASH INDEXES
========================================== */

let scoutSecondaryIndexes = {};

let multiHashBusy = false;

let multiHashGeneration = 0;


function buildSecondaryIndexes(size = 11) {

    scoutSecondaryIndexes = {

        name: new SecondaryHashTable(
            size, "name"
        ),

        rating: new SecondaryHashTable(
            size, "rating"
        ),

        club: new SecondaryHashTable(
            size, "club"
        ),

        position: new SecondaryHashTable(
            size, "position"
        )

    };

    for (const player of players) {

        scoutSecondaryIndexes.name.insert(player);

        scoutSecondaryIndexes.rating.insert(player);

        scoutSecondaryIndexes.club.insert(player);

        scoutSecondaryIndexes.position.insert(player);

    }

}


/* ==========================================
   4. GET CURRENT HASH TABLE
========================================== */

function getSelectedMultiHashTable() {

    const attribute = document.getElementById(
        "multiHashAttribute"
    ).value;

    return scoutSecondaryIndexes[attribute];

}


/* ==========================================
   5. RENDER USER INTERFACE
========================================== */

function renderMultiHashLab() {

    const page = document.getElementById(
        "hashing"
    );

    const section = document.createElement("div");

    section.id = "multiHashLab";

    section.innerHTML = `

        <div class="multi-hash-heading">

            <span>ADVANCED DATA STRUCTURES</span>

            <h2>Multiple Hash Indexes</h2>

            <p>

                Retrieve football players using name,
                rating, club and position through
                separate chaining.

            </p>

        </div>

        <div class="panel">

            <div class="multi-hash-controls">

                <div>

                    <label>Hashing Key</label>

                    <select id="multiHashAttribute"
                        onchange="changeMultiHashAttribute()">

                        <option value="name">
                            Player Name
                        </option>

                        <option value="rating">
                            Overall Rating
                        </option>

                        <option value="club">
                            Club
                        </option>

                        <option value="position">
                            Position
                        </option>

                    </select>

                </div>

                <div>

                    <label>Hash Table Size</label>

                    <select id="multiHashSize"
                        onchange="rebuildMultiHashLab()">

                        <option value="7">7 Slots</option>

                        <option value="11" selected>
                            11 Slots
                        </option>

                        <option value="17">17 Slots</option>

                        <option value="23">23 Slots</option>

                        <option value="31">31 Slots</option>

                    </select>

                </div>

                <div>

                    <label>Search Value</label>

                    <input id="multiHashInput"
                        placeholder="Enter player name">

                </div>

                <button class="primary-btn"
                    id="multiHashSearchButton"
                    onclick="startMultiHashSearch()">

                    Hash Search

                </button>

                <button class="secondary-btn"
                    onclick="resetMultiHashSearch()">

                    Reset

                </button>

            </div>

            <div id="multiHashExamples"
                class="multi-hash-examples">

            </div>

        </div>

        <div class="multi-hash-stats">

            <div class="multi-hash-stat">

                <span>Stored Records</span>

                <strong id="mhRecords">0</strong>

            </div>

            <div class="multi-hash-stat">

                <span>Hash Collisions</span>

                <strong id="mhCollisions">0</strong>

            </div>

            <div class="multi-hash-stat">

                <span>Repeated Keys</span>

                <strong id="mhSharedKeys">0</strong>

            </div>

            <div class="multi-hash-stat">

                <span>Load Factor</span>

                <strong id="mhLoad">0</strong>

            </div>

        </div>

        <div class="panel">

            <h3>Hash Function Calculation</h3>

            <div id="multiHashFormula"
                class="multi-hash-formula">

                Select a hashing key and enter a value.

            </div>

        </div>

        <div class="panel">

            <h3>Separate Chaining Visualisation</h3>

            <p class="multi-hash-description">

                Each bucket contains a linked list
                of football player records.

            </p>

            <div class="multi-hash-legend">

                <span>□ Normal Node</span>

                <span>◇ Checking Node</span>

                <span>✓ Matching Player</span>

            </div>

            <div id="multiHashTable"
                class="multi-hash-table">

            </div>

        </div>

        <div class="panel">

            <h3>Search Operation Log</h3>

            <div id="multiHashLog"
                class="multi-hash-log">

                Waiting for search operation...

            </div>

        </div>

        <div class="panel">

            <h3>Search Results</h3>

            <div id="multiHashResults">

                No search performed.

            </div>

        </div>

        <div class="panel">

            <h3>Linear Search vs Hash Search</h3>

            <div id="multiHashComparison">

                Perform a search to compare algorithms.

            </div>

        </div>

    `;

    page.appendChild(section);

    buildSecondaryIndexes(11);

    changeMultiHashAttribute();

}


/* ==========================================
   6. CHANGE HASH ATTRIBUTE
========================================== */

function changeMultiHashAttribute() {

    const attribute = document.getElementById(
        "multiHashAttribute"
    ).value;

    const input = document.getElementById(
        "multiHashInput"
    );

    const examples = {

        name: "Florian Wirtz",

        rating: "89",

        club: "Liverpool",

        position: "CAM"

    };

    input.type = attribute === "rating"
        ? "number"
        : "text";

    input.placeholder = "Example: " +
        examples[attribute];

    input.value = "";

    document.getElementById(
        "multiHashExamples"
    ).innerHTML = `

        <span>Quick Search:</span>

        <button class="secondary-btn"
            onclick="useMultiHashExample()">

            ${examples[attribute]}

        </button>

    `;

    resetMultiHashSearch();

    updateMultiHashStats();

}


function useMultiHashExample() {

    const attribute = document.getElementById(
        "multiHashAttribute"
    ).value;

    const examples = {

        name: "Florian Wirtz",

        rating: "89",

        club: "Liverpool",

        position: "CAM"

    };

    document.getElementById(
        "multiHashInput"
    ).value = examples[attribute];

    startMultiHashSearch();

}


/* ==========================================
   7. REBUILD HASH TABLE
========================================== */

function rebuildMultiHashLab() {

    const size = Number(

        document.getElementById(
            "multiHashSize"
        ).value

    );

    resetMultiHashSearch();

    buildSecondaryIndexes(size);

    updateMultiHashStats();

    drawMultiHashTable();

}


/* ==========================================
   8. UPDATE STATISTICS
========================================== */

function updateMultiHashStats() {

    const table = getSelectedMultiHashTable();

    document.getElementById(
        "mhRecords"
    ).textContent = table.count;

    document.getElementById(
        "mhCollisions"
    ).textContent = table.collisions;

    document.getElementById(
        "mhSharedKeys"
    ).textContent = table.sharedKeys;

    document.getElementById(
        "mhLoad"
    ).textContent = table.getLoadFactor().toFixed(2);

}


/* ==========================================
   9. DRAW LINKED LIST HASH TABLE
========================================== */

function drawMultiHashTable() {

    const table = getSelectedMultiHashTable();

    let html = "";

    for (let i = 0; i < table.size; i++) {

        html += `

            <div class="multi-hash-row"
                id="mhBucket${i}">

                <div class="multi-hash-index">

                    <small>Slot</small>

                    <strong>${i}</strong>

                </div>

                <div class="multi-hash-chain">

        `;

        let current = table.table[i];

        let nodeIndex = 0;

        if (current === null) {

            html += `

                <span class="multi-hash-empty">

                    NULL

                </span>

            `;

        }

        while (current !== null) {

            const player = current.player;

            html += `

                <span class="multi-hash-arrow">

                    →

                </span>

                <div class="multi-hash-node"
                    id="mhNode${i}_${nodeIndex}">

                    <strong>

                        ${escapeHTML(player.name)}

                    </strong>

                    <small>

                        Key:
                        ${escapeHTML(String(current.key))}

                    </small>

                    <span>

                        ID: ${player.id}

                    </span>

                </div>

            `;

            current = current.next;

            nodeIndex++;

            if (current === null) {

                html += `

                    <span class="multi-hash-arrow">

                        →

                    </span>

                    <span class="multi-hash-empty">

                        NULL

                    </span>

                `;

            }

        }

        html += `

                </div>

            </div>

        `;

    }

    document.getElementById(
        "multiHashTable"
    ).innerHTML = html;

}


/* ==========================================
   10. HASH FUNCTION CALCULATION
========================================== */

function displayMultiHashFormula(key, table) {

    const normalised = table.normalise(key);

    const index = table.hash(key);

    if (typeof normalised === "number") {

        document.getElementById(
            "multiHashFormula"
        ).textContent =

            "h(" + normalised + ") = " +

            normalised + " % " +

            table.size + " = " + index;

    } else {

        let calculation = "";

        let hashValue = 0;

        for (
            let i = 0;
            i < normalised.length;
            i++
        ) {

            const character = normalised[i];

            const code = normalised.charCodeAt(i);

            const previous = hashValue;

            hashValue = (

                hashValue * 31 + code

            ) % table.size;

            calculation +=

                "'" + character + "' (" + code + "): " +

                "(" + previous + " × 31 + " +

                code + ") % " + table.size +

                " = " + hashValue + "\n";

        }

        document.getElementById(
            "multiHashFormula"
        ).textContent =

            "String Key: " + normalised + "\n\n" +

            calculation +

            "\nFinal Hash Index = " + index;

    }

}


/* ==========================================
   11. SEARCH ANIMATION DELAY
========================================== */

function multiHashDelay(milliseconds) {

    return new Promise(resolve => {

        setTimeout(resolve, milliseconds);

    });

}


/* ==========================================
   12. ANIMATED HASH SEARCH
========================================== */

async function startMultiHashSearch() {

    if (multiHashBusy) {

        return;

    }

    const key = document.getElementById(
        "multiHashInput"
    ).value.trim();

    const table = getSelectedMultiHashTable();

    if (key === "") {

        alert("Please enter a search value.");

        return;

    }

    if (
        table.attribute === "rating" &&
        (
            !Number.isInteger(Number(key)) ||
            Number(key) < 1 ||
            Number(key) > 100
        )
    ) {

        alert("Enter a rating from 1 to 100.");

        return;

    }

    resetMultiHashSearch();

    const generation = multiHashGeneration;

    multiHashBusy = true;

    document.getElementById(
        "multiHashSearchButton"
    ).disabled = true;

    try {

        const result = table.search(key);

        displayMultiHashFormula(key, table);

        const log = document.getElementById(
            "multiHashLog"
        );

        log.textContent =

            "Searching for: " + key + "\n" +

            "Calculated bucket: " + result.index +

            "\n\n";

        const bucket = document.getElementById(

            "mhBucket" + result.index

        );

        bucket.classList.add("mh-active-bucket");

        await multiHashDelay(700);

        if (generation !== multiHashGeneration) {

            return;

        }

        for (const step of result.steps) {

            const node = document.getElementById(

                "mhNode" + step.index +

                "_" + step.nodeIndex

            );

            node.classList.add("mh-checking");

            log.textContent +=

                "Checking " + step.player.name +

                "...\n";

            await multiHashDelay(650);

            if (generation !== multiHashGeneration) {

                return;

            }

            node.classList.remove("mh-checking");

            if (step.matched) {

                node.classList.add("mh-found");

                log.textContent +=

                    "MATCH FOUND!\n\n";

            } else {

                node.classList.add("mh-visited");

                log.textContent +=

                    "Different key. Check next node.\n\n";

            }

        }

        log.textContent +=

            "Search completed.\n" +

            "Matching players: " +

            result.results.length +

            "\nNode comparisons: " +

            result.comparisons;

        displayMultiHashResults(result);

        compareMultiHashSearch(key, result, table);

    } finally {

        if (generation === multiHashGeneration) {

            multiHashBusy = false;

            document.getElementById(
                "multiHashSearchButton"
            ).disabled = false;

        }

    }

}


/* ==========================================
   13. DISPLAY SEARCH RESULTS
========================================== */

function displayMultiHashResults(result) {

    const container = document.getElementById(
        "multiHashResults"
    );

    if (result.results.length === 0) {

        container.innerHTML = `

            <div class="multi-hash-not-found">

                No matching players found.

            </div>

        `;

        return;

    }

    const rankedPlayers = bubbleSort(

        result.results,

        "rating",

        true

    );

    container.innerHTML = `

        <div class="multi-hash-result-summary">

            <h2>

                ${result.results.length} Player(s) Found

            </h2>

            <p>

                Hash Bucket: ${result.index}

                | Comparisons: ${result.comparisons}

            </p>

        </div>

        <div class="multi-hash-result-grid">

            ${rankedPlayers.map(player => `

                <div class="multi-hash-player-card">

                    <div class="multi-hash-player-photo">

                        <span>

                            ${escapeHTML(
                                player.name.charAt(0)
                            )}

                        </span>

                        ${player.image ? `

                            <img
                                src="${escapeHTML(player.image)}"
                                alt="${escapeHTML(player.name)}"
                                onerror="this.style.display='none'">

                        ` : ""}

                    </div>

                    <strong class="multi-hash-rating">

                        ${player.rating} OVR

                    </strong>

                    <h3>

                        ${escapeHTML(player.name)}

                    </h3>

                    <p>

                        ${escapeHTML(player.club)}

                    </p>

                    <p>

                        ${escapeHTML(player.position)}

                        | ID: ${player.id}

                    </p>

                    <button class="secondary-btn"
                        onclick="openMultiHashReport(${player.id})">

                        Scouting Report

                    </button>

                </div>

            `).join("")}

        </div>

    `;

}


function openMultiHashReport(id) {

    showPage("players");

    openScoutingReport(id);

}


/* ==========================================
   14. COMPARE SEARCH ALGORITHMS
========================================== */

function compareMultiHashSearch(key, result, table) {

    let linearComparisons = 0;

    let linearMatches = 0;

    const target = table.normalise(key);

    for (const player of players) {

        linearComparisons++;

        const playerKey = table.normalise(

            player[table.attribute]

        );

        if (playerKey === target) {

            linearMatches++;

        }

    }

    const hashComparisons = result.comparisons;

    const maximum = Math.max(

        linearComparisons,

        hashComparisons,

        1

    );

    const reduction = linearComparisons > 0

        ? (

            1 - hashComparisons / linearComparisons

        ) * 100

        : 0;

    document.getElementById(
        "multiHashComparison"
    ).innerHTML = `

        <div class="multi-hash-performance">

            <div class="multi-hash-performance-label">

                <span>Linear Search</span>

                <strong>

                    ${linearComparisons} comparisons

                </strong>

            </div>

            <div class="multi-hash-track">

                <div class="multi-hash-linear"
                    style="width:${linearComparisons / maximum * 100}%">

                </div>

            </div>

            <div class="multi-hash-performance-label">

                <span>Hash Search</span>

                <strong>

                    ${hashComparisons} comparisons

                </strong>

            </div>

            <div class="multi-hash-track">

                <div class="multi-hash-fast"
                    style="width:${hashComparisons / maximum * 100}%">

                </div>

            </div>

            <div class="multi-hash-result-summary">

                <h2>

                    ${reduction.toFixed(1)}%

                </h2>

                <p>

                    Fewer key comparisons using hashing

                </p>

                <p>

                    Linear matches: ${linearMatches}

                    | Hash matches: ${result.results.length}

                </p>

            </div>

            <p class="multi-hash-description">

                Both algorithms retrieve all matching
                players. The comparison counts key
                comparisons, not execution time.

            </p>

        </div>

    `;

}


/* ==========================================
   15. RESET SEARCH
========================================== */

function resetMultiHashSearch() {

    multiHashGeneration++;

    multiHashBusy = false;

    document.getElementById(
        "multiHashSearchButton"
    ).disabled = false;

    document.getElementById(
        "multiHashFormula"
    ).textContent = "Waiting for search input...";

    document.getElementById(
        "multiHashLog"
    ).textContent = "Waiting for search operation...";

    document.getElementById(
        "multiHashResults"
    ).textContent = "No search performed.";

    document.getElementById(
        "multiHashComparison"
    ).textContent =

        "Perform a search to compare algorithms.";

    drawMultiHashTable();

}


/* ==========================================
   INITIALISE MULTIPLE HASH INDEXES
========================================== */

renderMultiHashLab();