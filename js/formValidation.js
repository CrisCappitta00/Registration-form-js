import {validateCodiceFiscale} from "./codiceFiscale.js";

export const state = {
    formSubmitted: false
}; // per controllare se mostrare gli errori in live


// Funzione GENERICA per validare input testuali
export function setValidity(input, isValid, message = "") {
    const errorEl = input.nextElementSibling;

    if (isValid) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        errorEl.textContent = "";
    } else {
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");
        errorEl.textContent = message;
    }
}

// - regex: controllo formato
// - minLength / maxLength: controllo lunghezza
export function validateField(input, regex = null, minLength = null, maxLength = null, customRegexMessage = null, forceShow = false) {
    const value = input.value.trim();
    const label = input.previousElementSibling?.innerText || "Questo campo";

    if (value === "" && (!state.formSubmitted && !forceShow)) {
        // Non mostriamo errori se non c'è stato submit e forceShow=false
        input.classList.remove("is-invalid");
        input.classList.remove("is-valid");
        input.nextElementSibling.textContent = "";
        return false;
    }
    // Campo vuoto
    if (value === "") {
        setValidity(input, false, `${label} è obbligatorio.`);
        return false;
    }

    // Controllo regex
    if (regex && !regex.test(value)) {
        setValidity(input, false, customRegexMessage || `${label} non è valido.`);
        return false;
    }

    // Lunghezza minima
    if (minLength && value.length < minLength) {
        setValidity(input, false,
            `${label} deve avere almeno ${minLength} caratteri.`);
        return false;
    }

    // Lunghezza massima
    if (maxLength && value.length > maxLength) {
        setValidity(input, false,
            `${label} non può superare ${maxLength} caratteri.`);
        return false;
    }

    // Campo valido
    setValidity(input, true);
    return true;
}

// Validazione select obbligatori (nazione, sesso)
export function validateSelect(select) {
    if (!select.value) {
        setValidity(select, false, "Campo obbligatorio.");
        return false;
    }

    setValidity(select, true);
    return true;
}

// Funzione per validare la Data di Nascita (maggiore di 18 anni)
export function validateDateOfBirth() {
    const dateInput = document.getElementById("dataNascita");

    if (dateInput.value.trim() === "" && !state.formSubmitted) {
        dateInput.classList.remove("is-invalid");
        dateInput.classList.remove("is-valid");
        dateInput.nextElementSibling.textContent = "";
        return false;
    }
    if (dateInput.value.trim() === "") {
        setValidity(dateInput, false, "Data di nascita obbligatoria.");
        return false;
    }

    const birthDate = new Date(dateInput.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    if (age < 18) {
        setValidity(dateInput, false, "Errore maggiore età.");
        return false;
    }

    setValidity(dateInput, true);
    return true;
}

// Funzione per validare la conferma della password
export function validateConfirmPassword() {
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    if (confirmPassword.value.trim() === "" && !state.formSubmitted) {
        confirmPassword.classList.remove("is-invalid");
        confirmPassword.classList.remove("is-valid");
        confirmPassword.nextElementSibling.textContent = "";
        return false;
    }
    if (confirmPassword.value.trim() === "") {
        setValidity(confirmPassword, false, "Conferma password obbligatoria.");
        return false;
    }

    if (password.value !== confirmPassword.value) {
        setValidity(confirmPassword, false, "Le password non coincidono.");
        return false;
    }
    setValidity(confirmPassword, true);
    return true;

}

// Validazione Comune: regex + controllo datalist
export function validateComune() {
    // Prendo tutti i comuni dalla datalist
    const comuniValidi = [...document.querySelectorAll("#listaComuni option")]
        .map(opt => opt.value);

    const comune = document.getElementById("comuneNascita");
    const regex = /^[a-zA-ZàèìòùÀÈÌÒÙ ]{3,20}$/;

    if (!regex.test(comune.value) || !comuniValidi.includes(comune.value)) {
        setValidity(comune, false, "Seleziona un comune valido dalla lista.");
        return false;
    }

    setValidity(comune, true);
    return true;
}