
// ========================================
// SCOUTPRO ADVANCED TACTICAL SQUAD BUILDER
// ========================================

const tacticalFormations = {

    "4-3-3": [

        ["LW", 18, 17],
        ["ST", 50, 12],
        ["RW", 82, 17],

        ["CM", 25, 40],
        ["CDM", 50, 49],
        ["CM", 75, 40],

        ["LB", 13, 70],
        ["CB", 38, 74],
        ["CB", 62, 74],
        ["RB", 87, 70],

        ["GK", 50, 91]

    ],

    "4-2-3-1": [

        ["ST", 50, 12],

        ["LW", 18, 32],
        ["CAM", 50, 32],
        ["RW", 82, 32],

        ["CDM", 32, 52],
        ["CDM", 68, 52],

        ["LB", 13, 73],
        ["CB", 38, 75],
        ["CB", 62, 75],
        ["RB", 87, 73],

        ["GK", 50, 91]

    ],

    "3-4-3": [

        ["LW", 18, 16],
        ["ST", 50, 12],
        ["RW", 82, 16],

        ["LM", 13, 43],
        ["CM", 38, 46],
        ["CM", 62, 46],
        ["RM", 87, 43],

        ["CB", 22, 73],
        ["CB", 50, 73],
        ["CB", 78, 73],

        ["GK", 50, 91]

    ],

    "4-4-2": [

        ["ST", 34, 15],
        ["ST", 66, 15],

        ["LM", 13, 43],
        ["CM", 38, 46],
        ["CM", 62, 46],
        ["RM", 87, 43],

        ["LB", 13, 73],
        ["CB", 38, 75],
        ["CB", 62, 75],
        ["RB", 87, 73],

        ["GK", 50, 91]

    ]

};


let currentTacticalFormation = "4-3-3";

let tacticalSquad = new Array(11).fill(null);

let selectedTacticalSlot = null;


// ========================================
// POSITION COMPATIBILITY
// ========================================

const compatiblePositions = {

    GK: ["GK"],

    CB: ["CB"],

    LB: ["LB"],

    RB: ["RB"],

    CDM: ["CDM", "CM"],

    CM: ["CM", "CDM", "CAM"],

    CAM: ["CAM", "CM"],

    LW: ["LW", "LM"],

    RW: ["RW", "RM"],

    LM: ["LM", "LW"],

    RM: ["RM", "RW"],

    ST: ["ST"]

};


function isPositionCompatible(player, position) {

    return compatiblePositions[position]
        .includes(player.position);

}


// ========================================
// RETRIEVE PLAYER USING HASHING
// ========================================

function getTacticalPlayer(id) {

    if (id === null) return null;

    const result =
        playerDatabaseHash.search(Number(id));

    return result.player || null;

}


// ========================================
// RENDER MAIN SQUAD BUILDER
// ========================================

function renderAdvancedSquad() {

    document.getElementById("squad")
        .innerHTML = `

        <div class="module-header">

            <div class="eyebrow">
                TACTICAL COMMAND CENTRE
            </div>

            <h2>Advanced Squad Builder</h2>

            <p>
                Build, analyse and manage your ultimate XI.
            </p>

        </div>

        <div class="tactical-stats">

            <div class="tactical-stat">

                <small>SQUAD RATING</small>

                <h2 id="tacticalRating">0.0</h2>

            </div>

            <div class="tactical-stat">

                <small>MARKET VALUE</small>

                <h2 id="tacticalValue">€0M</h2>

            </div>

            <div class="tactical-stat">

                <small>PLAYERS SELECTED</small>

                <h2 id="tacticalCount">0/11</h2>

            </div>

            <div class="tactical-stat">

                <small>POSITION FIT</small>

                <h2 id="tacticalFit">0%</h2>

            </div>

        </div>

        <div class="panel tactical-toolbar">

            <select class="field"
                    id="tacticalFormation"
                    onchange="changeTacticalFormation(this.value)">

                <option value="4-3-3">4-3-3 Attack</option>

                <option value="4-2-3-1">4-2-3-1 Balanced</option>

                <option value="3-4-3">3-4-3 Wide Attack</option>

                <option value="4-4-2">4-4-2 Classic</option>

            </select>

            <button class="primary-btn"
                    onclick="autoSelectBestXI()">

                Auto Best XI

            </button>

            <button class="secondary-btn"
                    onclick="saveTacticalSquad()">

                Save Squad

            </button>

            <button class="secondary-btn"
                    onclick="loadTacticalSquad()">

                Load Squad

            </button>

            <button class="danger-btn"
                    onclick="clearTacticalSquad()">

                Clear

            </button>

        </div>

        <div class="tactical-layout">

            <div class="tactical-pitch">

                <div class="pitch-boundary"></div>

                <div class="pitch-halfway"></div>

                <div class="pitch-circle"></div>

                <div class="pitch-centre-dot"></div>

                <div class="pitch-penalty top"></div>

                <div class="pitch-penalty bottom"></div>

                <div class="pitch-goal top"></div>

                <div class="pitch-goal bottom"></div>

                <div id="tacticalPlayers"></div>

            </div>

            <div class="tactical-sidebar">

                <div class="panel">

                    <h3>Tactical Analysis</h3>

                    <div id="tacticalAnalysis"></div>

                </div>

                <div class="panel">

                    <h3>Selection Log</h3>

                    <div id="tacticalLog"
                         class="tactical-log">

                        Select a formation or click
                        an empty position to begin.

                    </div>

                </div>

                <div class="panel">

                    <h3>Starting XI</h3>

                    <div id="tacticalLineup"></div>

                </div>

            </div>

        </div>

        <div id="tacticalModal"
             class="scout-modal">
        </div>

    `;

    drawTacticalPitch();

}


// ========================================
// DRAW PLAYERS ON THE FOOTBALL PITCH
// ========================================

function drawTacticalPitch() {

    const formation =
        tacticalFormations[currentTacticalFormation];

    const container =
        document.getElementById("tacticalPlayers");

    container.innerHTML = formation.map(

        function (slot, index) {

            const position = slot[0];

            const x = slot[1];

            const y = slot[2];

            const player =
                getTacticalPlayer(tacticalSquad[index]);

            return `

                <button class="tactical-slot
                    ${player ? "occupied" : "empty"}"

                    style="
                        left:${x}%;
                        top:${y}%;
                        animation-delay:${index * 45}ms;
                    "

                    onclick="openTacticalPlayerPicker(${index})">

                    ${player ? `

                        <div class="tactical-avatar">

                            <span class="tactical-initial">

                                ${escapeHTML(
                                    player.name.charAt(0)
                                )}

                            </span>

                            <img src="${escapeHTML(
                                player.image || ''
                            )}"

                                 onerror="this.style.display='none'"

                                 alt="">

                            <span class="tactical-ovr">

                                ${player.rating}

                            </span>

                        </div>

                        <span class="tactical-name">

                            ${escapeHTML(
                                player.name.split(" ").pop()
                            )}

                        </span>

                    ` : `

                        <div class="tactical-avatar">

                            <span class="tactical-plus">+</span>

                        </div>

                        <span class="tactical-name">

                            Select Player

                        </span>

                    `}

                    <span class="tactical-position">

                        ${position}

                    </span>

                </button>

            `;

        }

    ).join("");

    updateTacticalStats();

}


// ========================================
// CHANGE FORMATION
// ========================================

function changeTacticalFormation(formation) {

    const previousPlayers =
        tacticalSquad.filter(id => id !== null);

    currentTacticalFormation = formation;

    tacticalSquad = new Array(11).fill(null);

    const slots = tacticalFormations[formation];

    // Preserve compatible players where possible.

    slots.forEach(function (slot, index) {

        const match = previousPlayers.find(id => {

            const player = getTacticalPlayer(id);

            return player &&

                isPositionCompatible(player, slot[0]) &&

                !tacticalSquad.includes(id);

        });

        if (match !== undefined) {

            tacticalSquad[index] = match;

        }

    });

    drawTacticalPitch();

    document.getElementById("tacticalLog")
        .textContent =

        "Formation changed to " + formation +

        ". Compatible players have been retained.";

}


// ========================================
// PLAYER SELECTION WINDOW
// ========================================

function openTacticalPlayerPicker(index) {

    selectedTacticalSlot = index;

    const position =

        tacticalFormations[
            currentTacticalFormation
        ][index][0];

    const available = players.filter(function (p) {

        return isPositionCompatible(p, position) &&

            (
                !tacticalSquad.includes(p.id) ||

                tacticalSquad[index] === p.id
            );

    });

    const ranked = bubbleSort(

        available,

        "rating",

        true

    );

    const modal =
        document.getElementById("tacticalModal");

    modal.innerHTML = `

        <div class="scout-modal-content">

            <div class="modal-heading">

                <h2>Select ${position}</h2>

                <button class="modal-close"
                        onclick="closeTacticalPicker()">

                    ×

                </button>

            </div>

            <p>
                Compatible players ranked using Bubble Sort.
            </p>

            <div class="tactical-picker-list">

                ${ranked.length ? ranked.map(p => `

                    <button class="tactical-picker-player"

                            onclick="assignTacticalPlayer(${p.id})">

                        <img src="${escapeHTML(p.image || '')}"

                             onerror="this.style.display='none'"

                             alt="">

                        <div class="tactical-picker-info">

                            <strong>

                                ${escapeHTML(p.name)}

                            </strong>

                            <small>

                                ${escapeHTML(p.club)}
                                |
                                ${p.position}

                            </small>

                        </div>

                        <strong class="picker-rating">

                            ${p.rating}

                        </strong>

                    </button>

                `).join("") : `

                    <p>
                        No compatible players available.
                        Add more players in Player Database.
                    </p>

                `}

            </div>

            <div class="arena-buttons">

                <button class="danger-btn"
                        onclick="removeTacticalPlayer()">

                    Remove Player

                </button>

                <button class="secondary-btn"
                        onclick="closeTacticalPicker()">

                    Cancel

                </button>

            </div>

        </div>

    `;

    modal.classList.add("active");

}


// ========================================
// ASSIGN PLAYER
// ========================================

function assignTacticalPlayer(id) {

    if (selectedTacticalSlot === null) return;

    const player = getTacticalPlayer(id);

    if (!player) return;

    const position = tacticalFormations[
        currentTacticalFormation
    ][selectedTacticalSlot][0];

    if (!isPositionCompatible(player, position)) {

        alert("Player is not compatible with this position.");

        return;

    }

    if (

        tacticalSquad.includes(id) &&

        tacticalSquad[selectedTacticalSlot] !== id

    ) {

        alert("This player is already in the squad.");

        return;

    }

    tacticalSquad[selectedTacticalSlot] = id;

    closeTacticalPicker();

    drawTacticalPitch();

    document.getElementById("tacticalLog")
        .textContent =

        player.name +

        " assigned to " + position +

        " using Hash Search.";

}


function removeTacticalPlayer() {

    if (selectedTacticalSlot === null) return;

    tacticalSquad[selectedTacticalSlot] = null;

    closeTacticalPicker();

    drawTacticalPitch();

}


function closeTacticalPicker() {

    document.getElementById("tacticalModal")
        .classList.remove("active");

    selectedTacticalSlot = null;

}


// ========================================
// AUTOMATIC BEST XI SELECTION
// ========================================

function autoSelectBestXI() {

    tacticalSquad = new Array(11).fill(null);

    // Rank all players using our own Bubble Sort.

    const rankedPlayers = bubbleSort(

        players,

        "rating",

        true

    );

    const slots =
        tacticalFormations[currentTacticalFormation];

    // Fill positions with fewer alternatives first.

    const orderedSlots = bubbleSort(

        slots.map(function (slot, index) {

            return {

                index: index,

                position: slot[0],

                candidates: players.filter(p =>

                    isPositionCompatible(p, slot[0])

                ).length

            };

        }),

        "candidates",

        false

    );

    let log = [];

    orderedSlots.forEach(function (slot) {

        const selected = rankedPlayers.find(function (p) {

            return isPositionCompatible(p, slot.position) &&

                !tacticalSquad.includes(p.id);

        });

        if (selected) {

            tacticalSquad[slot.index] = selected.id;

            log.push(

                "✓ " + slot.position +

                ": " + selected.name +

                " (" + selected.rating + ")"

            );

        } else {

            log.push(

                "— " + slot.position +

                ": No compatible player"

            );

        }

    });

    drawTacticalPitch();

    document.getElementById("tacticalLog")
        .innerHTML = log.map(line =>

            `<div>${escapeHTML(line)}</div>`

        ).join("");

}


// ========================================
// CALCULATE SQUAD STATISTICS
// ========================================

function updateTacticalStats() {

    const selectedPlayers = tacticalSquad

        .map(id => getTacticalPlayer(id))

        .filter(p => p !== null);

    const count = selectedPlayers.length;

    const rating = count

        ? selectedPlayers.reduce(

            (sum, p) => sum + p.rating, 0

        ) / count

        : 0;

    const value = selectedPlayers.reduce(

        (sum, p) => sum + p.value, 0

    );

    let correctPositions = 0;

    tacticalSquad.forEach(function (id, index) {

        const player = getTacticalPlayer(id);

        const position = tacticalFormations[
            currentTacticalFormation
        ][index][0];

        if (

            player &&

            isPositionCompatible(player, position)

        ) {

            correctPositions++;

        }

    });

    const positionFit = count

        ? correctPositions / count * 100

        : 0;

    document.getElementById("tacticalRating")
        .textContent = rating.toFixed(1);

    document.getElementById("tacticalValue")
        .textContent = "€" +

        Number(value.toFixed(1)) + "M";

    document.getElementById("tacticalCount")
        .textContent = count + "/11";

    document.getElementById("tacticalFit")
        .textContent = positionFit.toFixed(0) + "%";

    renderTacticalAnalysis(selectedPlayers);

    renderTacticalLineup();

}


// ========================================
// TACTICAL ATTRIBUTE ANALYSIS
// ========================================

function renderTacticalAnalysis(squadPlayers) {

    const outfieldPlayers = squadPlayers.filter(

        p => p.position !== "GK"

    );

    const attributes = [

        ["Pace", "pace"],

        ["Attack", "shooting"],

        ["Creativity", "passing"],

        ["Dribbling", "dribbling"],

        ["Defence", "defending"],

        ["Physical", "physical"]

    ];

    document.getElementById("tacticalAnalysis")
        .innerHTML = attributes.map(function (a) {

            const average = outfieldPlayers.length

                ? outfieldPlayers.reduce(

                    (sum, p) => sum + p[a[1]], 0

                ) / outfieldPlayers.length

                : 0;

            return `

                <div class="tactical-analysis-row">

                    <div>

                        <span>${a[0]}</span>

                        <strong>${average.toFixed(0)}</strong>

                    </div>

                    <div class="tactical-analysis-track">

                        <div style="width:${average}%"></div>

                    </div>

                </div>

            `;

        }).join("");

}


// ========================================
// STARTING XI LIST
// ========================================

function renderTacticalLineup() {

    const slots =
        tacticalFormations[currentTacticalFormation];

    document.getElementById("tacticalLineup")
        .innerHTML = slots.map(function (slot, index) {

            const p =
                getTacticalPlayer(tacticalSquad[index]);

            return `

                <div class="tactical-lineup-row">

                    <span>${slot[0]}</span>

                    ${p ? `

                        <button onclick="showTacticalReport(${p.id})">

                            ${escapeHTML(p.name)}

                        </button>

                        <strong>${p.rating}</strong>

                    ` : `

                        <small>Empty</small>

                    `}

                </div>

            `;

        }).join("");

}


// ========================================
// OPEN EXISTING SCOUTING REPORT
// ========================================

function showTacticalReport(id) {

    showPage("players");

    openScoutingReport(id);

}


// ========================================
// SAVE SQUAD
// ========================================

function saveTacticalSquad() {

    const data = {

        formation: currentTacticalFormation,

        players: tacticalSquad

    };

    try {

        localStorage.setItem(

            "scoutproTacticalSquad",

            JSON.stringify(data)

        );

        alert("Squad saved successfully.");

    } catch (error) {

        alert("Unable to save the squad.");

    }

}


// ========================================
// LOAD SAVED SQUAD
// ========================================

function loadTacticalSquad(silent = false) {

    try {

        const saved =
            localStorage.getItem("scoutproTacticalSquad");

        if (!saved) {

            if (!silent) alert("No saved squad found.");

            return;

        }

        const data = JSON.parse(saved);

        if (

            !Object.keys(tacticalFormations)
                .includes(data.formation) ||

            !Array.isArray(data.players)

        ) {

            return;

        }

        currentTacticalFormation = data.formation;

        tacticalSquad = new Array(11).fill(null);

        data.players.slice(0, 11).forEach(function (id, index) {

            const player = getTacticalPlayer(id);

            const position = tacticalFormations[
                currentTacticalFormation
            ][index][0];

            if (

                player &&

                isPositionCompatible(player, position) &&

                !tacticalSquad.includes(player.id)

            ) {

                tacticalSquad[index] = player.id;

            }

        });

        document.getElementById("tacticalFormation")
            .value = currentTacticalFormation;

        drawTacticalPitch();

        document.getElementById("tacticalLog")
            .textContent = "Saved squad loaded.";

    } catch (error) {

        if (!silent) alert("Unable to load saved squad.");

    }

}


// ========================================
// CLEAR SQUAD
// ========================================

function clearTacticalSquad() {

    tacticalSquad = new Array(11).fill(null);

    drawTacticalPitch();

    document.getElementById("tacticalLog")
        .textContent = "Squad cleared.";

}


// ========================================
// INITIALISE ADVANCED SQUAD BUILDER
// ========================================

renderAdvancedSquad();

loadTacticalSquad(true);
