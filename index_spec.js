const overlay = document.getElementById("lang-overlay");

function openLanguages() {
    overlay.classList.add("active");
}

function closeLanguages() {
    overlay.classList.remove("active");
}

document.getElementById("language-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const selectedLang = document.querySelector('input[name="languages"]:checked').value;

    window.location.href = selectedLang + "/index.html";
});