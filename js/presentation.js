
/* =====================================
   SCOUTPRO - PRESENTATION MODE
===================================== */

let presentationIndex = 0;

const presentationSlides = [

    {
        title: "Welcome to ScoutPro",
        category: "Introduction",
        description:
            "An interactive football scouting and transfer intelligence system using Sorting and Hashing.",
        points: [
            "Manage football player records",
            "Analyse player performance",
            "Demonstrate data structure algorithms",
            "Support football scouting decisions"
        ],
        page: "dashboard"
    },

    {
        title: "Player Database Management",
        category: "CRUD Operations",
        description:
            "ScoutPro manages player records using JavaScript objects, arrays and LocalStorage.",
        points: [
            "Create new player records",
            "Retrieve player information",
            "Update player attributes",
            "Delete player records",
            "Preserve data using LocalStorage"
        ],
        page: "players"
    },

    {
        title: "Sorting Algorithms",
        category: "Data Structures",
        description:
            "Sorting helps scouts rank football players based on selected performance attributes.",
        points: [
            "Bubble Sort",
            "Selection Sort",
            "Insertion Sort",
            "Sort by rating, goals, assists and value",
            "Visualise comparisons and swaps"
        ],
        page: "sorting"
    },

    {
        title: "Hashing Algorithms",
        category: "Data Structures",
        description:
            "Hashing enables efficient retrieval of player records using unique player IDs.",
        points: [
            "Division Method: key % table size",
            "Linear Probing",
            "Quadratic Probing",
            "Separate Chaining",
            "Load factor and rehashing"
        ],
        page: "hashing"
    },

    {
        title: "Player Comparison",
        category: "Scouting Intelligence",
        description:
            "Compare football players using their technical and physical attributes.",
        points: [
            "Retrieve players using hashing",
            "Compare six player attributes",
            "Interactive radar chart",
            "Identify strengths and weaknesses"
        ],
        page: "comparison"
    },

    {
        title: "Moneyball Transfer Analysis",
        category: "Transfer Intelligence",
        description:
            "Identify suitable transfer targets based on budget, position and player rating.",
        points: [
            "Filter players according to budget",
            "Calculate rating-to-value score",
            "Rank suitable transfer targets",
            "Interactive scatter chart"
        ],
        page: "transfer"
    },

    {
        title: "Tactical Squad Builder",
        category: "Team Management",
        description:
            "Build a football starting XI using player rankings and position compatibility.",
        points: [
            "Four tactical formations",
            "Automatic player selection",
            "Bubble Sort player ranking",
            "Hash-based player retrieval",
            "Save and load custom squads"
        ],
        page: "squad"
    },

    {
        title: "Conclusion",
        category: "Project Summary",
        description:
            "ScoutPro demonstrates how data structures can support football scouting applications.",
        points: [
            "Sorting supports player ranking",
            "Hashing supports efficient retrieval",
            "LocalStorage preserves player records",
            "Animations demonstrate algorithm operations"
        ],
        page: "dashboard"
    }

];


/* =====================================
   CREATE PRESENTATION BUTTON
===================================== */

function createPresentationButton() {

    const button = document.createElement("button");

    button.id = "presentationLaunch";

    button.className = "presentation-launch";

    button.textContent = "▶ Presentation Mode";

    button.onclick = openPresentation;

    document.body.appendChild(button);

}


/* =====================================
   CREATE PRESENTATION OVERLAY
===================================== */

function createPresentationOverlay() {

    const overlay = document.createElement("div");

    overlay.id = "presentationOverlay";

    overlay.className = "presentation-overlay";

    overlay.innerHTML = `
        <div class="presentation-window">

            <div class="presentation-top">

                <div>
                    <h2>ScoutPro</h2>
                    <p>CSC508 | Data Structures</p>
                </div>

                <div class="presentation-actions">

                    <button onclick="togglePresentationFullscreen()">
                        Fullscreen
                    </button>

                    <button onclick="closePresentation()">
                        Exit
                    </button>

                </div>

            </div>

            <div class="presentation-progress">

                <div id="presentationProgressBar"></div>

            </div>

            <div id="presentationContent"></div>

            <div class="presentation-footer">

                <button id="presentationPrevious"
                    onclick="previousPresentationSlide()">
                    ← Previous
                </button>

                <span id="presentationPageNumber"></span>

                <button id="presentationNext"
                    onclick="nextPresentationSlide()">
                    Next →
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(overlay);

}


/* =====================================
   OPEN PRESENTATION
===================================== */

function openPresentation() {

    presentationIndex = 0;

    document.getElementById(
        "presentationOverlay"
    ).classList.add("active");

    renderPresentationSlide();

}


/* =====================================
   CLOSE PRESENTATION
===================================== */

function closePresentation() {

    document.getElementById(
        "presentationOverlay"
    ).classList.remove("active");

    if (document.fullscreenElement) {

        document.exitFullscreen().catch(console.error);

    }

}


/* =====================================
   DISPLAY CURRENT SLIDE
===================================== */

function renderPresentationSlide() {

    const slide = presentationSlides[presentationIndex];

    const content = document.getElementById(
        "presentationContent"
    );

    content.innerHTML = `

        <div class="presentation-slide">

            <span class="presentation-category">
                ${slide.category}
            </span>

            <h1>${slide.title}</h1>

            <p class="presentation-description">
                ${slide.description}
            </p>

            <div class="presentation-statistics">

                <div>
                    <strong>${players.length}</strong>
                    <span>Player Records</span>
                </div>

                <div>
                    <strong>3</strong>
                    <span>Sorting Algorithms</span>
                </div>

                <div>
                    <strong>3</strong>
                    <span>Hashing Methods</span>
                </div>

            </div>

            <div class="presentation-points">

                ${slide.points.map(point => `
                    <div class="presentation-point">
                        <span>✓</span>
                        ${point}
                    </div>
                `).join("")}

            </div>

            <button class="presentation-demo"
                onclick="openPresentationDemo('${slide.page}')">

                ▶ Open Live Demonstration

            </button>

        </div>

    `;

    document.getElementById(
        "presentationPageNumber"
    ).textContent =
        (presentationIndex + 1) +
        " / " +
        presentationSlides.length;

    document.getElementById(
        "presentationProgressBar"
    ).style.width =
        ((presentationIndex + 1) /
        presentationSlides.length * 100) + "%";

    document.getElementById(
        "presentationPrevious"
    ).disabled = presentationIndex === 0;

    document.getElementById(
        "presentationNext"
    ).textContent =
        presentationIndex === presentationSlides.length - 1
        ? "Finish"
        : "Next →";

}


/* =====================================
   NAVIGATION
===================================== */

function nextPresentationSlide() {

    if (presentationIndex <
        presentationSlides.length - 1) {

        presentationIndex++;

        renderPresentationSlide();

    } else {

        closePresentation();

    }

}


function previousPresentationSlide() {

    if (presentationIndex > 0) {

        presentationIndex--;

        renderPresentationSlide();

    }

}


/* =====================================
   LIVE MODULE DEMONSTRATION
===================================== */

function openPresentationDemo(page) {

    closePresentation();

    showPage(page);

    const button = document.getElementById(
        "presentationLaunch"
    );

    button.textContent = "↩ Resume Presentation";

    button.onclick = resumePresentation;

}


function resumePresentation() {

    document.getElementById(
        "presentationOverlay"
    ).classList.add("active");

    renderPresentationSlide();

}


/* =====================================
   FULLSCREEN MODE
===================================== */

function togglePresentationFullscreen() {

    if (!document.fullscreenElement) {

        document.documentElement
            .requestFullscreen()
            .catch(console.error);

    } else {

        document.exitFullscreen()
            .catch(console.error);

    }

}


/* =====================================
   KEYBOARD CONTROLS
===================================== */

document.addEventListener("keydown", function(event) {

    const overlay = document.getElementById(
        "presentationOverlay"
    );

    if (!overlay.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {

        event.preventDefault();

        nextPresentationSlide();

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        previousPresentationSlide();

    }

    if (event.key === "Escape") {

        closePresentation();

    }

});


/* =====================================
   INITIALISE PRESENTATION MODE
===================================== */

createPresentationButton();

createPresentationOverlay();
