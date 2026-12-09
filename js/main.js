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