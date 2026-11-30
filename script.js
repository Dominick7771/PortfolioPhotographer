//selector variables
const menu = document.querySelector(".menu");
const close_menu = document.querySelector(".close_menu");
const createMenu = document.querySelector(".menu_nav");
const nav_menu = document.querySelector(".nav_menu");
const portfolioPhoto = document.querySelector(".portfolioPhoto");
const albumButtons = document.querySelector(".album-buttons");
const navList = document.querySelector(".language");

const storage = {
    get(key) {
        try {
            return localStorage.getItem(key);
        } catch (e) {
            return null;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            // storage unavailable (private mode, blocked cookies) - ignore
        }
    }
};

addImg("autumn");

function addImg(photos) {
    let photo = [
        "./assets/img/" + `${photos}` + "/1.jpg",
        "./assets/img/" + `${photos}` + "/2.jpg",
        "./assets/img/" + `${photos}` + "/3.jpg",
        "./assets/img/" + `${photos}` + "/4.jpg",
        "./assets/img/" + `${photos}` + "/5.jpg",
        "./assets/img/" + `${photos}` + "/6.jpg",
    ];
    for (let i = 0; i < 6; i++) {
        let img = document.createElement("img");
        img.src = photo[i];
        img.alt = "portfolio-img";
        portfolioPhoto.appendChild(img);
    }
}

applyTheme(currentTheme());
getTranslate(storage.get("lang") || "en");

themeToggle.addEventListener("click", function () {
    const next = currentTheme() === "light" ? "dark" : "light";
    applyTheme(next);
    storage.set("theme", next);
});

navList.addEventListener("click", function (event) {
    const link = event.target.closest("[data-lang]");
    if (!link) return;
    event.preventDefault();
    if (getTranslate(link.dataset.lang)) {
        storage.set("lang", link.dataset.lang);
    }
});

albumButtons.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) return;
    portfolioPhoto.innerHTML = "";
    const prev = albumButtons.querySelector(".active");
    if (prev) prev.classList.remove("active");
    addImg(btn.dataset.i18);
    btn.classList.add("active");
});

menu.addEventListener("click", function () {
    createMenu.classList.remove("hidden");
});

close_menu.addEventListener("click", function () {
    createMenu.classList.add("hidden");
});

nav_menu.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        createMenu.classList.add("hidden");
    }
});
