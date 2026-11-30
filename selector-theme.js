const themeToggle = document.querySelector(".theme-toggle");

function applyTheme(theme) {
    const isLight = theme === "light";
    document.documentElement.classList.toggle("light", isLight);
    themeToggle
        .querySelector("use")
        .setAttribute("href", `./assets/svg/sprite.svg#${isLight ? "Vector" : "carbon_sun"}`);
}

function currentTheme() {
    return document.documentElement.classList.contains("light") ? "light" : "dark";
}
