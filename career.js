// VYORA - MEMBER 3: SKILL ASSESSMENT MODULE

const dashboardContent = document.getElementById("dashboardContent");
const pageTitle = document.getElementById("dashboardPageTitle");

let recommendedCareer = "";
let assessmentCompleted = false;

// MEMBER 4 CAREER OPTIONS
const careers = [
  {
    name: "AI Engineer",
    description: "Develop intelligent applications and AI-powered solutions.",
    skills: ["Python", "Machine Learning", "Problem Solving"]
  },
  {
    name: "Machine Learning Engineer",
    description: "Build and improve machine learning models.",
    skills: ["Python", "Machine Learning", "Mathematics"]
  },
  {
    name: "Data Scientist",
    description: "Analyze complex data and create useful predictions.",
    skills: ["Python", "Data Analysis", "Mathematics"]
  },
  {
    name: "Data Analyst",
    description: "Study data and communicate meaningful insights.",
    skills: ["SQL", "Data Analysis", "Communication"]
  },
  {
    name: "Web Developer",
    description: "Create and maintain websites and web applications.",
    skills: ["HTML & CSS", "JavaScript", "Creativity"]
  },
  {
    name: "Full Stack Developer",
    description: "Work on both frontend and backend development.",
    skills: ["HTML & CSS", "JavaScript", "Problem Solving"]
  },
  {
    name: "Software Developer",
    description: "Design, develop and maintain software applications.",
    skills: ["Programming", "Problem Solving", "Communication"]
  },
  {
    name: "Cybersecurity Analyst",
    description: "Help protect computer systems, networks and information.",
    skills: ["Networking", "Problem Solving", "Analytical Thinking"]
  },
  {
    name: "Cloud Engineer",
    description: "Work with cloud platforms and computing infrastructure.",
    skills: ["Cloud Computing", "Networking", "Problem Solving"]
  },
  {
    name: "UI/UX Designer",
    description: "Design user-friendly and attractive digital experiences.",
    skills: ["Creativity", "Designing", "Communication"]
  }
];

// ASSESSMENT DATA
const interestOptions = [
  "Artificial Intelligence",
  "Data and Analytics",
  "Websites and Applications",
  "Cybersecurity",
  "Cloud Technology",
  "Design and Creativity",
  "Software Development",
  "Problem Solving"
];

const technicalOptions = [
  "Python",
  "C",
  "Java",
  "C++",
  "HTML & CSS",
  "JavaScript",
  "SQL",
  "Machine Learning",
  "Data Analysis",
  "Networking",
  "Cloud Computing",
  "Designing"
];

const nonTechnicalOptions = [
  "Communication",
  "Teamwork",
  "Creativity",
  "Leadership",
  "Critical Thinking",
  "Time Management",
  "Adaptability",
  "Problem Solving"
];

// COMMON PAGE HEADING
function showPageHeading(title, description) {
  pageTitle.textContent = title;

  return `
    <div class="page-intro">
      <h2>${title}</h2>
      <p>${description}</p>
    </div>
  `;
}

// CREATE CHECKBOX OPTIONS
function createCheckboxOptions(items, name) {
  return items.map(item => `
    <label>
      <input type="checkbox" name="${name}" value="${item}">
      <span>${item}</span>
    </label>
  `).join("");
}

// CREATE RADIO OPTIONS
function createRadioOptions(items, name) {
  return items.map(item => `
    <label>
      <input type="radio" name="${name}" value="${item}">
      <span>${item}</span>
    </label>
  `).join("");
}

// SKILL ASSESSMENT PAGE
function showAssessment() {
  pageTitle.textContent = "Skill Assessment";

  dashboardContent.innerHTML = `
    ${showPageHeading(
      "Skill & Interest Assessment",
      "Answer the questions below to explore your interests, technical abilities and non-technical skills."
    )}

    <form id="assessmentForm">

      <div class="assessment-section">
        <div class="assessment-box">
          <h3>1. Career Interest</h3>
          <p class="question-description">
            Select the areas that interest you. You can select more than one.
          </p>
          <div class="option-list">
            ${createCheckboxOptions(interestOptions, "interests")}
          </div>
        </div>

        <div class="assessment-box">
          <h3>2. Technical Skills</h3>
          <p class="question-description">
            Select the technical skills you have learned or are interested in developing.
          </p>
          <div class="option-list">
            ${createCheckboxOptions(technicalOptions, "technical")}
          </div>
        </div>

        <div class="assessment-box">
          <h3>3. Non-Technical Skills</h3>
          <p class="question-description">
            Select the personal and professional skills that describe you.
          </p>
          <div class="option-list">
            ${createCheckboxOptions(nonTechnicalOptions, "nontechnical")}
          </div>
        </div>

        <div class="assessment-box">
          <h3>4. Preferred Career</h3>
          <p class="question-description">
            Which career would you like to explore?
          </p>
          <div class="option-list">
            ${createRadioOptions(careers.map(c => c.name), "career")}
          </div>
        </div>

        <div class="assessment-box">
          <h3>5. Preferred Work Style</h3>
          <p class="question-description">
            What type of work would you enjoy?
          </p>
          <div class="option-list">
            ${createRadioOptions([
              "Building websites and applications",
              "Working with data and numbers",
              "Developing AI systems",
              "Protecting systems and networks",
              "Designing creative experiences",
              "Working with cloud technology"
            ], "work")}
          </div>
        </div>

        <div class="assessment-box">
          <h3>6. Learning Preference</h3>
          <p class="question-description">
            How do you prefer to learn new skills?
          </p>
          <div class="option-list">
            ${createRadioOptions([
              "Practical projects",
              "Videos and tutorials",
              "Reading and theory",
              "Practice and problem solving"
            ], "learning")}
          </div>
        </div>
      </div>

      <p id="formMessage" class="form-message"></p>
      <button type="submit" class="submit-btn">Submit Assessment</button>

    </form>

    <div id="assessmentResults"></div>
  `;

  document.getElementById("assessmentForm").addEventListener("submit", submitAssessment);
}

// GET SELECTED CHECKBOX VALUES
function getCheckedValues(form, name) {
  return Array.from(
    form.querySelectorAll(`input[name="${name}"]:checked`)
  ).map(input => input.value);
}

// GET SELECTED RADIO VALUE
function getRadioValue(form, name) {
  const selected = form.querySelector(`input[name="${name}"]:checked`);
  return selected ? selected.value : "";
}

// RECOMMENDATION LOGIC
function findRecommendedCareer(data) {
  const preferred = data.career;
  const interests = data.interests;
  const technical = data.technical;
  const nontechnical = data.nontechnical;
  const work = data.work;

  // Give priority to the career selected by the student.
  if (preferred) {
    return careers.find(career => career.name === preferred);
  }

  // Otherwise recommend from interests and selected skills.
  let bestCareer = careers[0];
  let highestScore = -1;

  careers.forEach(career => {
    let score = 0;

    career.skills.forEach(skill => {
      if (technical.includes(skill)) score += 3;
      if (nontechnical.includes(skill)) score += 2;
    });

    if (career.name === "AI Engineer" &&
        interests.includes("Artificial Intelligence")) score += 4;

    if (career.name === "Machine Learning Engineer" &&
        interests.includes("Artificial Intelligence")) score += 4;

    if (career.name === "Data Scientist" &&
        interests.includes("Data and Analytics")) score += 4;

    if (career.name === "Data Analyst" &&
        interests.includes("Data and Analytics")) score += 4;

    if ((career.name === "Web Developer" ||
         career.name === "Full Stack Developer") &&
        interests.includes("Websites and Applications")) score += 4;

    if (career.name === "Cybersecurity Analyst" &&
        interests.includes("Cybersecurity")) score += 4;

    if (career.name === "Cloud Engineer" &&
        interests.includes("Cloud Technology")) score += 4;

    if (career.name === "UI/UX Designer" &&
        interests.includes("Design and Creativity")) score += 4;

    if (work === "Developing AI systems" &&
        career.name.includes("AI")) score += 3;

    if (score > highestScore) {
      highestScore = score;
      bestCareer = career;
    }
  });

  return bestCareer;
}

// MAKE POLL RESULT ROW
function createPollRow(label, count, total) {
  const percentage = total > 0
    ? Math.round((count / total) * 100)
    : 0;

  return `
    <div class="poll-row">
      <div class="poll-label">
        <span>${label}</span>
        <strong>${percentage}%</strong>
      </div>
      <div class="poll-track">
        <div class="poll-fill" style="width:${percentage}%"></div>
      </div>
    </div>
  `;
}

// SHOW POLL RESULTS
function createPollResults(data) {
  const totalInterests = data.interests.length;
  const totalTechnical = data.technical.length;
  const totalNonTechnical = data.nontechnical.length;

  const totalSelected =
    totalInterests + totalTechnical + totalNonTechnical;

  const categories = [
    {
      name: "Career Interests",
      count: totalInterests
    },
    {
      name: "Technical Skills",
      count: totalTechnical
    },
    {
      name: "Non-Technical Skills",
      count: totalNonTechnical
    }
  ];

  const pollRows = categories.map(item =>
    createPollRow(item.name, item.count, totalSelected)
  ).join("");

  const allSelected = [
    ...data.interests,
    ...data.technical,
    ...data.nontechnical
  ];

  const selectedList = allSelected.length
    ? allSelected.map(item => `<span>${item}</span>`).join("")
    : "<span>No skills selected</span>";

  return `
    <section class="results-area" id="assessmentPollResults">

      <!-- POLL RESULTS FIRST -->
      <div class="result-card">
        <h3>Assessment Poll Results</h3>
        <p class="muted">
          Your selected interests and skills are shown below as a visual poll.
        </p>

        ${pollRows}

        <p class="poll-note">
          These percentages represent the distribution of your own selected
          interests and skills. They are not votes from other students.
        </p>
      </div>

      <div class="result-card">
        <h3>Your Selected Skills & Interests</h3>
        <p class="muted">
          These are the options you selected in the assessment.
        </p>
        <div class="selected-skills">
          ${selectedList}
        </div>
      </div>

      <!-- CAREER RECOMMENDATION BELOW POLL RESULTS -->
      <div class="recommendation-card">
        <span class="recommendation-tag">YOUR CAREER MATCH</span>
        <h3>Recommended Career Path</h3>

        <h2 id="recommendedCareerName">
          ${recommendedCareer}
        </h2>

        <p id="recommendedCareerDescription"></p>

        <button type="button" class="explore-btn" id="exploreLibraryBtn">
          Explore Career Library →
        </button>
      </div>

    </section>
  `;
}

// SUBMIT ASSESSMENT
function submitAssessment(event) {
  event.preventDefault();

  const form = event.target;
  const message = document.getElementById("formMessage");

  const data = {
    interests: getCheckedValues(form, "interests"),
    technical: getCheckedValues(form, "technical"),
    nontechnical: getCheckedValues(form, "nontechnical"),
    career: getRadioValue(form, "career"),
    work: getRadioValue(form, "work"),
    learning: getRadioValue(form, "learning")
  };

  if (
    data.interests.length === 0 ||
    data.technical.length === 0 ||
    data.nontechnical.length === 0 ||
    !data.career ||
    !data.work ||
    !data.learning
  ) {
    message.textContent =
      "Please answer all questions and select at least one option in each skill section.";
    return;
  }

  const recommendation = findRecommendedCareer(data);

  recommendedCareer = recommendation.name;
  assessmentCompleted = true;

  const results = document.getElementById("assessmentResults");

  results.innerHTML = createPollResults(data);

  document.getElementById("recommendedCareerName").textContent =
    recommendation.name;

  document.getElementById("recommendedCareerDescription").textContent =
    recommendation.description;

  document.getElementById("exploreLibraryBtn").addEventListener(
    "click",
    showCareerLibrary
  );

  results.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// CAREER LIBRARY PAGE
function showCareerLibrary() {
  pageTitle.textContent = "Career Library";

  dashboardContent.innerHTML = `
    ${showPageHeading(
      "Explore Career Library",
      "Explore these ten career paths and understand the skills used in each field."
    )}

    <div class="library-grid">
      ${careers.map(career => `
        <div class="library-card ${
          career.name === recommendedCareer ? "recommended" : ""
        }">
          <h3>${career.name}</h3>
          <p>${career.description}</p>
          <p><strong>Related skills:</strong> ${career.skills.join(", ")}</p>

          ${
            career.name === recommendedCareer
              ? "<small>★ Your Recommended Career</small>"
              : ""
          }
        </div>
      `).join("")}
    </div>
  `;
}

// OVERVIEW PAGE
function showOverview() {
  pageTitle.textContent = "Overview";

  dashboardContent.innerHTML = `
    <section class="welcome-section">
      <p class="eyebrow">WELCOME TO VYORA</p>
      <h2>Discover your career direction.</h2>
      <p>
        Explore your interests, understand your skills and find career paths
        that match your goals.
      </p>
      <button class="primary-btn" data-go="skill-assessment">
        Take Skill Assessment
      </button>
    </section>

    <div class="overview-grid">
      <div class="overview-card">
        <span class="card-icon">◎</span>
        <h3>Skill Assessment</h3>
        <p>Understand your technical and non-technical skills.</p>
        <button class="text-btn" data-go="skill-assessment">
          Start Assessment →
        </button>
      </div>

      <div class="overview-card">
        <span class="card-icon">⌘</span>
        <h3>Career Library</h3>
        <p>Explore ten different career opportunities.</p>
        <button class="text-btn" data-go="career-library">
          Explore Careers →
        </button>
      </div>

      <div class="overview-card">
        <span class="card-icon">↗</span>
        <h3>My Tasks</h3>
        <p>Add and manage your career preparation tasks.</p>
        <button class="text-btn" data-go="career-planner">
          View My Tasks →
        </button>
      </div>
    </div>
  `;
}

// SIMPLE DASHBOARD MODULES
function showSimplePage(title, description) {
  pageTitle.textContent = title;

  dashboardContent.innerHTML = `
    ${showPageHeading(title, description)}
    <div class="simple-card">
      <h3>${title}</h3>
      <p class="muted">
        This section is part of the VYORA dashboard. Its detailed features
        can be connected as the other project modules are completed.
      </p>
    </div>
  `;
}

// CAREER PLANNER / MY TASKS
let tasks = [];

function showTasks() {
  pageTitle.textContent = "Career Planner";

  dashboardContent.innerHTML = `
    ${showPageHeading(
      "My Tasks",
      "Create and manage tasks for your career preparation."
    )}

    <div class="simple-card">
      <div class="task-input-row">
        <input type="text" id="taskInput" placeholder="Enter a new task">
        <button id="addTaskBtn">Add Task</button>
      </div>

      <div id="taskList"></div>
    </div>
  `;

  document.getElementById("addTaskBtn").addEventListener("click", addTask);
  renderTasks();
}

function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();

  if (!value) {
    alert("Please enter a task.");
    return;
  }

  tasks.push({
    text: value,
    done: false
  });

  input.value = "";
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");

  if (!taskList) return;

  taskList.innerHTML = tasks.length
    ? tasks.map((task, index) => `
      <div class="task-item ${task.done ? "done" : ""}">
        <input
          type="checkbox"
          ${task.done ? "checked" : ""}
          onchange="toggleTask(${index})"
        >
        <span>${escapeHTML(task.text)}</span>
        <button class="delete-task" onclick="deleteTask(${index})">
          Delete
        </button>
      </div>
    `).join("")
    : '<p class="muted">No tasks added yet.</p>';
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// MODULE NAVIGATION
function openModule(moduleName) {
  closeSidebar();

  switch (moduleName) {
    case "overview":
      showOverview();
      break;

    case "skill-assessment":
      showAssessment();
      break;

    case "career-library":
      showCareerLibrary();
      break;

    case "career-planner":
      showTasks();
      break;

    case "career-intelligence":
      showSimplePage(
        "Career Intelligence",
        "Explore information about different career opportunities."
      );
      break;

    case "skill-mastery":
      showSimplePage(
        "Skill Mastery",
        "Explore skills that can support your career development."
      );
      break;

    case "my-progress":
      showSimplePage(
        "My Progress",
        "Your career exploration progress will appear here."
      );
      break;

    case "career-reports":
      showSimplePage(
        "Career Reports",
        "View your career assessment reports."
      );
      break;

    case "skill-studio":
      showSimplePage(
        "Skill Studio",
        "Explore and practice useful skills."
      );
      break;

    case "student-community":
      showSimplePage(
        "Student Community",
        "Connect with the student learning community."
      );
      break;

    case "saved-resources":
      showSimplePage(
        "Saved Resources",
        "Your saved learning resources will appear here."
      );
      break;

    case "my-profile":
      showSimplePage(
        "My Profile",
        "Manage your student profile."
      );
      break;

    case "notifications":
      showSimplePage(
        "Notifications",
        "Your notifications will appear here."
      );
      break;

    case "settings":
      showSimplePage(
        "Settings",
        "Manage your dashboard settings."
      );
      break;

    case "help-support":
      showSimplePage(
        "Help & Support",
        "Find help with using the VYORA dashboard."
      );
      break;

    default:
      showOverview();
  }

  document.querySelectorAll(".sidebar__item").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.module === moduleName
    );
  });
}

// SIDEBAR EVENTS
document.querySelectorAll(".sidebar__item").forEach(item => {
  item.addEventListener("click", () => {
    openModule(item.dataset.module);
  });
});

// BUTTONS THAT OPEN DASHBOARD MODULES
document.addEventListener("click", event => {
  const button = event.target.closest("[data-go]");

  if (button) {
    openModule(button.dataset.go);
  }
});

// MOBILE SIDEBAR
const sidebar = document.getElementById("dashboardSidebar");
const backdrop = document.getElementById("sidebarBackdrop");

function closeSidebar() {
  sidebar.classList.remove("open");
  backdrop.classList.remove("show");
}

document.getElementById("dashboardMenuBtn").addEventListener("click", () => {
  sidebar.classList.add("open");
  backdrop.classList.add("show");
});

document.getElementById("sidebarCloseBtn").addEventListener(
  "click",
  closeSidebar
);

backdrop.addEventListener("click", closeSidebar);

// LOGOUT BUTTON
document.getElementById("logoutBtn").addEventListener("click", () => {
  const confirmLogout = confirm("Do you want to leave the dashboard?");

  if (confirmLogout) {
    showOverview();
  }
});

// START DASHBOARD
showOverview();