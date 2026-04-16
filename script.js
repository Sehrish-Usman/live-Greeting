const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const greeting = document.getElementById("greeting");
const ageStatus = document.getElementById("ageStatus");

// Live Greeting
nameInput.addEventListener("input", () => {
    let name = nameInput.value.trim();

    if (name === "") {
        greeting.textContent = "Assalam-o-Alaikum!";
    } else {
        greeting.textContent = `Assalam-o-Alaikum, ${name}!`;
    }
});

// Age Check
ageInput.addEventListener("input", () => {
    let age = ageInput.value;

    if (age === "") {
        ageStatus.textContent = "";
    } else if (age >= 18) {
        ageStatus.textContent = "Adult";
    } else {
        ageStatus.textContent = "Minor";
    }
});

// Clear Button
function clearAll() {
    nameInput.value = "";
    ageInput.value = "";
    document.getElementById("messageInput").value = "";

    greeting.textContent = "Assalam-o-Alaikum!";
    ageStatus.textContent = "";
}