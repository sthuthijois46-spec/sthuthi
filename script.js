
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===

// Personal details
const MY_NAME = "Your Name";
const MY_BRANCH = "1st Year Engineering Student";
const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

// Website colors
const THEME_COLOR = "#14b8a6";
const BACKGROUND_COLOR = "#090d16";
const CARD_COLOR = "#111827";

// Skills
const SKILLS = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Git & GitHub",
    "VS Code",
    "REST APIs"
];

// Hobbies
const HOBBIES = [
    "🏏 Cricket",
    "♟️ Chess",
    "🎨 Poster Design",
    "🤖 Robotics & Tinkering",
    "🎵 Music"
];

// Projects
const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// Social links
const GITHUB_URL = "https://github.com/your-username";
const LINKEDIN_URL = "https://www.linkedin.com/in/your-username";


// === DO NOT EDIT BELOW THIS LINE ===


// Apply website colors
document.documentElement.style.setProperty("--accent", THEME_COLOR);
document.documentElement.style.setProperty("--background", BACKGROUND_COLOR);
document.documentElement.style.setProperty("--card", CARD_COLOR);


// Personal information
document.title = MY_NAME + " | Portfolio";

document.getElementById("nameHighlight").textContent = MY_NAME;
document.getElementById("branchBadge").textContent = MY_BRANCH;
document.getElementById("bioText").textContent = MY_BIO;
document.getElementById("footerName").textContent = MY_NAME;

document.getElementById("year").textContent =
    new Date().getFullYear();


// Display skills
const skillsGrid = document.getElementById("skillsGrid");

SKILLS.forEach(function(skill) {

    const skillItem = document.createElement("div");

    skillItem.className = "skill-pill";
    skillItem.textContent = skill;

    skillsGrid.appendChild(skillItem);

});


// Display projects
const projectsGrid = document.getElementById("projectsGrid");

PROJECTS.forEach(function(project, index) {

    const parts = project.split("|");

    const title = parts[0].trim();
    const description = parts.slice(1).join("|").trim();

    const projectCard = document.createElement("article");

    projectCard.className = "project-card";

    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = "PROJECT 0" + (index + 1);

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    projectCard.append(number, heading, paragraph);

    projectsGrid.appendChild(projectCard);

});


// Display hobbies
const hobbiesGrid = document.getElementById("hobbiesGrid");

function addHobbyCard(hobby) {

    const hobbyCard = document.createElement("div");
    hobbyCard.className = "hobby-card";

    const hobbyIcon = document.createElement("span");
    hobbyIcon.className = "hobby-icon";

    const hobbyLabel = document.createElement("span");

    const trimmedHobby = hobby.trim();
    const firstSpace = trimmedHobby.indexOf(" ");

    if (
        firstSpace > 0 &&
        /\p{Extended_Pictographic}/u.test(
            trimmedHobby.slice(0, firstSpace)
        )
    ) {

        hobbyIcon.textContent =
            trimmedHobby.slice(0, firstSpace);

        hobbyLabel.textContent =
            trimmedHobby.slice(firstSpace + 1);

    } else {

        hobbyIcon.textContent = "✦";
        hobbyLabel.textContent = trimmedHobby;

    }

    hobbyCard.append(hobbyIcon, hobbyLabel);

    hobbiesGrid.appendChild(hobbyCard);

}

HOBBIES.forEach(addHobbyCard);


// Add a new hobby
const hobbyInput = document.getElementById("hobbyInput");

const addHobbyButton =
    document.getElementById("addHobbyButton");

const hobbyMessage =
    document.getElementById("hobbyMessage");


function addTypedHobby() {

    const newHobby = hobbyInput.value.trim();

    if (newHobby === "") {

        hobbyMessage.textContent =
            "Please type a hobby first.";

        hobbyInput.focus();
        return;

    }

    addHobbyCard(newHobby);

    hobbyInput.value = "";

    hobbyMessage.textContent =
        "Added! Your new hobby is now displayed.";

    hobbyInput.focus();

}


addHobbyButton.addEventListener(
    "click",
    addTypedHobby
);


hobbyInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTypedHobby();
    }

});


// GitHub and LinkedIn links
document.getElementById("githubLink").href = GITHUB_URL;

document.getElementById("linkedinLink").href = LINKEDIN_URL;


// Mobile navigation
const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});
