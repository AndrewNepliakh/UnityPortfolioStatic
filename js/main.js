const navigationItems = document.querySelectorAll(".navigation-item");
const sections = document.querySelectorAll("#content > section");

function updateNavigation() {
    const currentHash = window.location.hash || "#about";

    navigationItems.forEach(item => {
        item.classList.toggle(
            "active",
            item.getAttribute("href") === currentHash
        );
    });

    sections.forEach(section => {
        section.hidden = "#" + section.id !== currentHash;
    });
}

window.addEventListener("hashchange", updateNavigation);

updateNavigation();


function renderDescription(description) {
    const container = document.querySelector("#about-description");

    container.replaceChildren();

    let currentList = null;

    description.split("\n").forEach(line => {
        const text = line.trim();

        if (!text) {
            currentList = null;
            return;
        }

        if (text.startsWith("## ")) {
            currentList = null;

            const heading = document.createElement("h3");
            heading.textContent = text.substring(3);
            container.appendChild(heading);
        }
        else if (text.startsWith("- ")) {
            if (!currentList) {
                currentList = document.createElement("ul");
                container.appendChild(currentList);
            }

            const item = document.createElement("li");
            item.textContent = text.substring(2);
            currentList.appendChild(item);
        }
        else {
            currentList = null;

            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            container.appendChild(paragraph);
        }
    });
}


const apiUrl = "https://unityportfoliobackend.onrender.com";

const avatar = document.querySelector(".avatar");
const cachedAvatarUrl = localStorage.getItem("avatarUrl");

if (cachedAvatarUrl) {
    avatar.src = cachedAvatarUrl;
}

async function loadAbout() {
    const response = await fetch(`${apiUrl}/api/about`);
    const about = await response.json();

    document.querySelector(".profile-header-full-name").textContent = about.fullName;
    document.querySelector(".profile-header-job-title").textContent = about.position;
    renderDescription(about.description);

    if (about.avatarUrl !== cachedAvatarUrl) {
        localStorage.setItem("avatarUrl", about.avatarUrl);
        avatar.src = about.avatarUrl;
    }
}

loadAbout();


async function loadContacts() {
    const response = await fetch(`${apiUrl}/api/contacts`);
    const contacts = await response.json();

    const container = document.querySelector("#contacts-container");

    container.replaceChildren();

    contacts.forEach(contact => {

        const cardContainer = document.createElement("div");
        cardContainer.className = "contact-card-container";
        
        const card = document.createElement(
            contact.action === 0 ? "button" : "a"
        );

        card.className = "contact-card plask";

        if (contact.action === 0) {
            card.type = "button";
            card.dataset.copy = contact.value;
        } else {
            card.href = contact.url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";
        }

        const icon = document.createElement("img");
        icon.className = "contact-icon";
        icon.src = contact.iconUrl;
        icon.alt = contact.name;

        const info = document.createElement("div");
        info.className = "contact-card-info";

        const title = document.createElement("span");
        title.className = "content-card-title";
        title.textContent = contact.name;

        const value = document.createElement("span");
        value.className = "content-card-value";
        value.textContent = contact.value;

        const action = document.createElement("span");
        action.className = contact.action === 0
            ? "copy-text"
            : "link-icon";

        action.textContent = contact.action === 0 ? "COPY" : "";

        info.append(title, value);
        card.append(icon, info, action);

        cardContainer.appendChild(card);
        container.appendChild(cardContainer);
    });

    container.querySelectorAll("[data-copy]").forEach(button => {
        button.addEventListener("click", async () => {
            const copyText = button.querySelector(".copy-text");

            try {
                await navigator.clipboard.writeText(button.dataset.copy);
                copyText.textContent = "COPIED";
            } catch (error) {
                copyText.textContent = "FAILED";
                console.error(error);
            }

            clearTimeout(button.copyTimeout);

            button.copyTimeout = setTimeout(() => {
                copyText.textContent = "COPY";
            }, 1500);
        });
    });
}

loadContacts();



