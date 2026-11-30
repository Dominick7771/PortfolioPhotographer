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

const PHOTOS_PER_ALBUM = 6;

function photoAlt(season, index) {
    const dict = i18Obj[document.documentElement.lang] || i18Obj.en;
    return `${dict[season]} — ${dict.photo} ${index}`;
}

function addImg(season) {
    for (let i = 1; i <= PHOTOS_PER_ALBUM; i++) {
        const img = document.createElement("img");
        img.src = `./assets/img/${season}/${i}.jpg`;
        img.alt = photoAlt(season, i);
        img.width = 450;
        img.height = 560;
        img.loading = "lazy";
        img.dataset.season = season;
        img.dataset.index = i;
        portfolioPhoto.appendChild(img);
    }
}

function setLanguage(lang) {
    if (!getTranslate(lang)) return false;
    portfolioPhoto.querySelectorAll("img").forEach(img => {
        img.alt = photoAlt(img.dataset.season, img.dataset.index);
    });
    return true;
}

addImg("autumn");
applyTheme(currentTheme());
setLanguage(storage.get("lang") || "en");

themeToggle.addEventListener("click", function () {
    const next = currentTheme() === "light" ? "dark" : "light";
    applyTheme(next);
    storage.set("theme", next);
});

navList.addEventListener("click", function (event) {
    const link = event.target.closest("[data-lang]");
    if (!link) return;
    event.preventDefault();
    if (setLanguage(link.dataset.lang)) {
        storage.set("lang", link.dataset.lang);
    }
});

albumButtons.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) return;
    portfolioPhoto.innerHTML = "";
    albumButtons.querySelectorAll("button").forEach(button => {
        const isCurrent = button === btn;
        button.classList.toggle("active", isCurrent);
        button.setAttribute("aria-pressed", String(isCurrent));
    });
    addImg(btn.dataset.i18);
});

function openMenu() {
    createMenu.classList.remove("hidden");
    menu.setAttribute("aria-expanded", "true");
    close_menu.focus();
}

function closeMenu() {
    if (createMenu.classList.contains("hidden")) return;
    createMenu.classList.add("hidden");
    menu.setAttribute("aria-expanded", "false");
    menu.focus();
}

menu.addEventListener("click", openMenu);
close_menu.addEventListener("click", closeMenu);

nav_menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
});
