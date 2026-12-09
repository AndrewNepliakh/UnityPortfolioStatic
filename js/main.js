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