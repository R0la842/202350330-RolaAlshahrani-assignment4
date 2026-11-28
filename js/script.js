// Local Storage Helpers
function getStoredValue(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        console.warn("Unable to read local storage:", error);
        return null;
    }
}

function setStoredValue(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn("Unable to update local storage:", error);
    }
}

// Interactive Greeting
const hour = new Date().getHours();
const greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.textContent = "Good morning";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon";
} else {
    greeting.textContent = "Good evening";
}

// Section Navigation
const sectionButtons = document.querySelectorAll(".section-nav button");
const portfolioSections = document.querySelectorAll(".portfolio-section");

function showSection(sectionId) {
    portfolioSections.forEach((section) => {
        section.classList.toggle("active", section.id === sectionId);
    });

    sectionButtons.forEach((button) => {
        const isActive = button.dataset.section === sectionId;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

sectionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        showSection(button.dataset.section);
    });
});

showSection("about");

// Project Search and Sorting
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const sortProjects = document.getElementById("sortProjects");
const projectContainer = document.querySelector(".project-grid");
const noResults = document.getElementById("noResults");

const originalProjects = Array.from(
    projectContainer.querySelectorAll(".project")
);

const projectNames = new Map(
    originalProjects.map((project) => [
        project,
        project.querySelector("h3").textContent.trim()
    ])
);

function searchProjects() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let found = false;

    originalProjects.forEach((project) => {
        const projectName = projectNames.get(project).toLowerCase();
        const matches = projectName.includes(searchTerm);

        project.hidden = !matches;

        if (matches) {
            found = true;
        }
    });

    noResults.hidden = found;
}

searchButton.addEventListener("click", searchProjects);

searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        searchProjects();
    }
});

sortProjects.addEventListener("change", () => {
    const sortedProjects = [...originalProjects];
    const sortOrder = sortProjects.value;

    if (sortOrder === "az" || sortOrder === "za") {
        const direction = sortOrder === "az" ? 1 : -1;

        sortedProjects.sort((first, second) => {
            return direction * projectNames.get(first).localeCompare(
                projectNames.get(second)
            );
        });
    }

    const fragment = document.createDocumentFragment();

    sortedProjects.forEach((project) => {
        fragment.appendChild(project);
    });

    projectContainer.appendChild(fragment);
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

function showFormFeedback(message, isSuccess) {
    formFeedback.textContent = message;
    formFeedback.classList.toggle("success", isSuccess);
    formFeedback.classList.toggle("error", !isSuccess);
}

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.elements.namedItem("name").value.trim();
    const email = contactForm.elements.namedItem("email").value.trim();
    const message = contactForm.elements.namedItem("message").value.trim();

    const fields = {
        Name: name,
        Email: email,
        Message: message
    };

    const missingFields = Object.keys(fields).filter(
        (field) => !fields[field]
    );

    if (missingFields.length > 0) {
        showFormFeedback(
            `Please fill in the following required fields: ${missingFields.join(", ")}.`,
            false
        );
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showFormFeedback("Please enter a valid email address.", false);
        return;
    }

    showFormFeedback(
        `Thank you, ${name}! Your form has been validated successfully.`,
        true
    );

    contactForm.reset();
});

// External Quotes API
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteButton = document.getElementById("newQuoteButton");

const quoteApiUrl =
    "https://api.quotable.kurokeita.dev/api/quotes/random";

async function fetchQuote() {
    quoteText.textContent = "Loading quote...";
    quoteAuthor.textContent = "";
    newQuoteButton.disabled = true;

    try {
        const response = await fetch(quoteApiUrl);

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();
        const content = data.quote?.content;
        const author = data.quote?.author?.name;

        if (typeof content !== "string" || typeof author !== "string") {
            throw new Error("Invalid quote response");
        }

        quoteText.textContent = `"${content}"`;
        quoteAuthor.textContent = `- ${author}`;
    } catch (error) {
        quoteText.textContent = "Unable to load a quote. Please try again.";
        console.error("Quote API error:", error);
    } finally {
        newQuoteButton.disabled = false;
    }
}

newQuoteButton.addEventListener("click", fetchQuote);
fetchQuote();

// Visitor Timer
const visitTimer = document.getElementById("visitTimer");
const visitStartTime = Date.now();

function updateVisitTimer() {
    const secondsOnSite = Math.floor(
        (Date.now() - visitStartTime) / 1000
    );

    const minutes = Math.floor(secondsOnSite / 60);
    const seconds = secondsOnSite % 60;

    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    visitTimer.textContent =
        `Time on Site: ${formattedMinutes}:${formattedSeconds}`;
}

setInterval(updateVisitTimer, 1000);

// Personalized Level Messages
const levelMessage = document.getElementById("levelMessage");
const beginnerBtn = document.getElementById("beginnerBtn");
const advancedBtn = document.getElementById("advancedBtn");

beginnerBtn.addEventListener("click", () => {
    levelMessage.textContent =
        "Welcome, Beginner! Explore my projects and start your coding journey!";
});

advancedBtn.addEventListener("click", () => {
    levelMessage.textContent =
        "Welcome, Advanced Developer! Explore my projects and discover more complex ideas!";
});

// Light and Dark Mode
const themeToggle = document.getElementById("themeToggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.textContent = isDark
        ? "Light Mode"
        : "Dark Mode";
}

const savedTheme = getStoredValue("theme");

applyTheme(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");

    applyTheme(isDark);
    setStoredValue("theme", isDark ? "dark" : "light");
});

// Visitor Name Storage
const visitorName = document.getElementById("visitorName");
const saveNameBtn = document.getElementById("saveNameBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

const savedName = getStoredValue("visitorName");

if (savedName) {
    visitorName.value = savedName;
    welcomeMessage.textContent = `Welcome back, ${savedName}!`;
}

function saveVisitorName() {
    const name = visitorName.value.trim();

    if (!name) {
        welcomeMessage.textContent = "Please enter your name.";
        return;
    }

    setStoredValue("visitorName", name);
    welcomeMessage.textContent = `Welcome, ${name}!`;
}

saveNameBtn.addEventListener("click", saveVisitorName);

// Theme Color Customization
const colorButtons = document.querySelectorAll(".theme-colors button");

const availableColors = Array.from(
    colorButtons,
    (button) => button.dataset.color
);

const defaultColor = "#4a4e69";

function changeColor(color) {
    const selectedColor = availableColors.includes(color)
        ? color
        : defaultColor;

    document.documentElement.style.setProperty(
        "--theme-color",
        selectedColor
    );

    colorButtons.forEach((button) => {
        button.setAttribute(
            "aria-pressed",
            String(button.dataset.color === selectedColor)
        );
    });

    setStoredValue("themeColor", selectedColor);
}

colorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        changeColor(button.dataset.color);
    });
});

changeColor(getStoredValue("themeColor") || defaultColor);