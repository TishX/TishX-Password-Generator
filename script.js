
const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const strengthText = document.getElementById("strength");
const strengthFill = document.getElementById("strengthFill");

const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function getRandomNumber(max) {
    const range = 4294967296;
    const limit = Math.floor(range / max) * max;
    const randomValue = new Uint32Array(1);

    do {
        crypto.getRandomValues(randomValue);
    } while (randomValue[0] >= limit);

    return randomValue[0] % max;
}

function getSelectedCharacters() {
    const characterGroups = [];

    if (uppercaseCheckbox.checked) {
        characterGroups.push(uppercaseLetters);
    }

    if (lowercaseCheckbox.checked) {
        characterGroups.push(lowercaseLetters);
    }

    if (numbersCheckbox.checked) {
        characterGroups.push(numbers);
    }

    if (symbolsCheckbox.checked) {
        characterGroups.push(symbols);
    }

    return characterGroups;
}

function generatePassword() {
    const passwordLength = Number(lengthInput.value);
    const characterGroups = getSelectedCharacters();

    if (characterGroups.length === 0) {
        alert("Please select at least one character option!");
        return;
    }

    const allCharacters = characterGroups.join("");
    const passwordArray = [];

    for (let group of characterGroups) {
        const randomIndex = getRandomNumber(group.length);
        passwordArray.push(group[randomIndex]);
    }

    while (passwordArray.length < passwordLength) {
        const randomIndex = getRandomNumber(allCharacters.length);
        passwordArray.push(allCharacters[randomIndex]);
    }

    for (let i = passwordArray.length - 1; i > 0; i--) {
        const randomIndex = getRandomNumber(i + 1);

        const temp = passwordArray[i];
        passwordArray[i] = passwordArray[randomIndex];
        passwordArray[randomIndex] = temp;
    }

    const password = passwordArray.join("");

    passwordInput.value = password;

    calculateStrength(passwordLength, characterGroups.length);
}

function calculateStrength(length, characterTypes) {
    let score = 0;

    if (length >= 16) {
        score += 2;
    } else if (length >= 12) {
        score += 1;
    }

    if (characterTypes >= 3) {
        score += 2;
    } else if (characterTypes === 2) {
        score += 1;
    }

    if (score <= 1) {
        strengthText.textContent = "Weak";
        strengthFill.style.width = "25%";
        strengthFill.style.backgroundColor = "#ef4444";
    } else if (score <= 3) {
        strengthText.textContent = "Medium";
        strengthFill.style.width = "60%";
        strengthFill.style.backgroundColor = "#f59e0b";
    } else {
        strengthText.textContent = "Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.backgroundColor = "#22c55e";
    }
}

lengthInput.addEventListener("input", function() {
    lengthValue.textContent = lengthInput.value;
});

generateBtn.addEventListener("click", function() {
    generatePassword();
});

copyBtn.addEventListener("click", async function() {
    const password = passwordInput.value;

    if (password === "") {
        alert("Please generate a password first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(password);

        copyBtn.textContent = "Copied!";

        setTimeout(function() {
            copyBtn.textContent = "Copy";
        }, 1500);

    } catch (error) {
        passwordInput.select();

        const copied = document.execCommand("copy");

        if (copied) {
            copyBtn.textContent = "Copied!";

            setTimeout(function() {
                copyBtn.textContent = "Copy";
            }, 1500);
        } else {
            alert("Unable to copy password. Please copy it manually.");
        }
    }
});

lengthValue.textContent = lengthInput.value;

console.log("TishX Password Generator Loaded!");
