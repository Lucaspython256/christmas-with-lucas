const photoInput = document.getElementById("photoInput");
const nameInput = document.getElementById("nameInput");
const mainPhoto = document.getElementById("mainPhoto");
const placeholder = document.getElementById("photoPlaceholder");
const displayName = document.getElementById("displayName");
const saveButton = document.getElementById("saveButton");
const saveMessage = document.getElementById("saveMessage");

let selectedPhoto = "";

photoInput.addEventListener("change", function () {
    const file = photoInput.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function () {
        selectedPhoto = reader.result;
        mainPhoto.src = selectedPhoto;
        mainPhoto.hidden = false;
        placeholder.hidden = true;
    };

    reader.readAsDataURL(file);
});

saveButton.addEventListener("click", function () {
    const name = nameInput.value.trim();

    if (name) {
        displayName.textContent = name + " ❤️";
        localStorage.setItem("christmasName", name);
    }

    if (selectedPhoto) {
        localStorage.setItem("christmasPhoto", selectedPhoto);
    }

    saveMessage.textContent = "Changes saved successfully! ❤️";
});

window.addEventListener("load", function () {
    const savedName = localStorage.getItem("christmasName");
    const savedPhoto = localStorage.getItem("christmasPhoto");

    if (savedName) {
        displayName.textContent = savedName + " ❤️";
        nameInput.value = savedName;
    }

    if (savedPhoto) {
        mainPhoto.src = savedPhoto;
        mainPhoto.hidden = false;
        placeholder.hidden = true;
    }
});

function createSnow() {
    const snow = document.createElement("div");
    snow.className = "snowflake";
    snow.innerHTML = "❄";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.animationDuration = (3 + Math.random() * 5) + "s";
    snow.style.opacity = Math.random();
    document.body.appendChild(snow);
    setTimeout(() => snow.remove(), 8000);
}

setInterval(createSnow, 200);

console.log("Merry Christmas from Linux AI Connect!");
