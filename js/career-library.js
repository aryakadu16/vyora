/* =====================================
   VYORA - CAREER LIBRARY MODULE
===================================== */

let clTemplate = "";

/* ===== Load HTML ===== */

async function loadCareerLibrary() {

    try {

        const response = await fetch("pages/career-library.html");

        if (!response.ok) {
            throw new Error("Career Library failed to load");
        }

        clTemplate = await response.text();

        /* Refresh if library is already open */

        if (VYORA_STATE.activeModule === "library") {
            setActiveModule("library");
        }

    } catch (error) {

        console.error(error);

        clTemplate = `
            <div class="card">
                <p>Unable to load Career Library.</p>
            </div>
        `;

        if (VYORA_STATE.activeModule === "library") {
            setActiveModule("library");
        }

    }

}

/* ===== Register Library Renderer ===== */

VYORA_MODULES.library = function () {

    return clTemplate || `
        <div class="card">
            <p>Loading Career Library...</p>
        </div>
    `;

};

/* ===== Career Categories ===== */

const CL_CATEGORIES = [
    "All",
    "Technology",
    "Design",
    "Data & AI",
    "Business",
    "Research"
];

/* ===== Escape HTML ===== */

function clEscape(value) {

    return String(value).replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );

}

/* ===== Render Categories ===== */

function clRenderCategories() {

    const list = document.getElementById("cl-filter-list");

    if (!list) return;

    list.innerHTML = CL_CATEGORIES.map(category => `

        <button type="button" class="cl-filter-btn
            ${VYORA_STATE.libraryFilter === category
                ? "active" : ""}"
            data-cl-category="${clEscape(category)}"
            aria-pressed="${VYORA_STATE.libraryFilter === category}">

            ${clEscape(category)}
        </button>

    `).join("");

}

/* ===== Render Career Cards ===== */

function clRenderCareers() {

    const grid = document.getElementById("cl-grid");

    const count = document.getElementById("cl-result-count");

    if (!grid || !count) return;

    const search = VYORA_STATE.librarySearch
        .trim()
        .toLowerCase();

    const category = VYORA_STATE.libraryFilter;

    /* Filter career data */

    const careers = VYORA_STATE.careers.filter(career => {

        const matchesCategory = 
            category === "All" || career.category === category;

        const searchableText = [career.title, career.category, career.desc, ...career.skills].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        return matchesCategory && matchesSearch;

    });

    /* Update result count */

    count.textContent = `${careers.length} Careers`;

    /* No matching careers */

    if (careers.length === 0) {

        grid.innerHTML = `

            <div class="cl-empty">
                <h3>No careers found</h3>
                <p>
                    Try another search or select
                    a different category.
                </p>
            </div>

        `;

        return;

    }

    /* Generate career cards */

    grid.innerHTML = careers.map(career => {

        const saved = VYORA_STATE.savedCareerIds.includes(career.id);

        return `

            <article class="cl-card">

                <div class="cl-card-top">

                    <span class="cl-category">${clEscape(career.category)}</span>

                    <span class="cl-match">${career.match}% Match</span>

                </div>

                <h3>${clEscape(career.title)}</h3>

                <p>${clEscape(career.desc)}</p>

                <div class="cl-skills">

                    ${career.skills.map(skill => `

                        <span class="cl-skill">${clEscape(skill)}</span>

                    `).join("")}

                </div>

                <div class="cl-actions">

                    <button type="button" class="cl-details-btn" data-cl-details="${clEscape(career.id)}">
                        View Details
                    </button>

                    <button type="button" class="cl-save-btn ${saved ? "saved" : ""}" data-cl-save="${clEscape(career.id)}" aria-pressed="${saved}">

                        ${saved ? "Saved" : "Save"}

                    </button>

                </div>

            </article>

        `;

    }).join("");

}

/* ===== Initialize Career Library ===== */

function clInitialize() {

    const page = document.querySelector(".cl-page");

    if (!page) return;

    const search = document.getElementById("cl-search");

    search.value = VYORA_STATE.librarySearch;

    clRenderCategories();

    clRenderCareers();

}

/* ===== Search Careers ===== */

document.addEventListener("input", function (event) {

    if (event.target.id !== "cl-search") return;

    VYORA_STATE.librarySearch = event.target.value;

    clRenderCareers();

});

/* ===== Category Filter ===== */

document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-cl-category]");

    if (!button) return;

    VYORA_STATE.libraryFilter = button.dataset.clCategory;

    document.querySelectorAll(".cl-filter-btn").forEach(btn => {

            const active = btn === button;

            btn.classList.toggle("active", active);

            btn.setAttribute("aria-pressed", String(active));

        });

    clRenderCareers();

});

/* ===== Horizontal Category Scroll ===== */

document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-cl-scroll]");

    if (!button) return;

    const list = document.getElementById("cl-filter-list");

    if (!list) return;

    const direction = button.dataset.clScroll;

    list.scrollBy({

        left: direction === "left" ? -250 : 250,

        behavior: "smooth"

    });

});

/* ===== View Career Details ===== */

document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-cl-details]");

    if (!button) return;

    const careerId = button.dataset.clDetails;

    openCareerModal(careerId);

});

/* ===== Save Career ===== */

document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-cl-save]");

    if (!button) return;

    const careerId = button.dataset.clSave;

    toggleSaveCareer(careerId);

});

/* ===== Observe Dashboard Content ===== */

const clDashboardContent = document.getElementById("dash-content");

if (clDashboardContent) {

    const clObserver = new MutationObserver(function () {

        if (clDashboardContent.querySelector(".cl-page")) {

            clInitialize();

        }

    });

    clObserver.observe(clDashboardContent, {

        childList: true

    });

}

/* ===== Load Career Library ===== */

loadCareerLibrary();