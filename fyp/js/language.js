
function setLanguage(language) {
    localStorage.setItem("websiteLanguage", language);

    document.documentElement.lang =
        language === "bm" ? "ms" : "en";

    document.querySelectorAll("[data-en][data-bm]")
        .forEach(function (element) {
            element.textContent =
                element.getAttribute("data-" + language);
        });

    document.querySelectorAll("[data-language]")
        .forEach(function (button) {
            const isActive =
                button.getAttribute("data-language") === language;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive);
        });
}

document.addEventListener("DOMContentLoaded", function () {
    const savedLanguage =
        localStorage.getItem("websiteLanguage") || "en";

    setLanguage(savedLanguage);

    document.querySelectorAll("[data-language]")
        .forEach(function (button) {
            button.addEventListener("click", function () {
                setLanguage(
                    button.getAttribute("data-language")
                );
            });
        });
});
