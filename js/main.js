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

const copyButtons = document.querySelectorAll("[data-copy]");

copyButtons.forEach(button => {
    button.addEventListener("click", async () => {
        const value = button.dataset.copy;
        const copyText = button.querySelector(".copy-text");

        try {
            await navigator.clipboard.writeText(value);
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


