import {initFooter} from "./footer.js";
import {initWhatsapp} from "./whatsapp.js";
import {initCosplay} from "./cosplay.js";
import {generaCodiceFiscale, validateCodiceFiscale} from "./codiceFiscale.js";
import { state, setValidity, validateField, validateComune, validateSelect, validateDateOfBirth, validateConfirmPassword
} from "./formValidation.js"; // gli import sono read-only, gli oggetti invece sono mutabili

// state.formSubmitted = true;

import { initNewsLetter } from "./newsLetter.js";
document.addEventListener('DOMContentLoaded', function () {
    //Inizializzazioni Globali
    initFooter();
    initWhatsapp();
    initCosplay();
    initNewsLetter();
    // form-modal
    const form = document.getElementById("registrationForm");
    const generaCFBtn = document.getElementById("generaCF");

    const validators = {
        nome: (forceShow = false) => validateField(
            document.getElementById("nome"),
            /^[a-zA-ZàèìòùÀÈÌÒÙ ]+$/,
            3,
            20,
            null,
            forceShow
        ),

        cognome: (forceShow = false) => validateField(
            document.getElementById("cognome"),
            /^[a-zA-ZàèìòùÀÈÌÒÙ ]+$/,
            3,
            20,
            null,
            forceShow
        ),

        codiceFiscale: (forceShow = false) => validateCodiceFiscale(forceShow),
        comuneNascita: (forceShow = false) => validateComune(forceShow),
        nazione: (forceShow = false) => validateSelect(document.getElementById("nazione"), forceShow),
        sesso: (forceShow = false) => validateSelect(document.getElementById("sesso"), forceShow),
        dataNascita: (forceShow = false) => validateDateOfBirth(forceShow),
        username: (forceShow = false) => validateField(
            document.getElementById("username"),
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d.*\d)(?=.*[?@_-]).{8,10}$/,
            null,
            null,
            "L'username deve avere tra 8 e 10 caratteri, almeno 1 minuscola, 1 maiuscola, 2 numeri e 2 caratteri speciali tra ? @ _ -",
            forceShow
        ),
        password: (forceShow = false) => validateField(
            document.getElementById("password"),
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d.*\d)(?=.*[?#_!]).{8,10}$/,
            null,
            null,
            "La password deve avere tra 8 e 10 caratteri, almeno 1 minuscola, 1 maiuscola, 2 numeri e 2 caratteri speciali tra ? # _ !",
            forceShow
        ),
        confirmPassword: (forceShow = false) => validateConfirmPassword(forceShow),
        email: (forceShow = false) => validateField(
            document.getElementById("email"),
            /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
            null,
            null,
            "Email non valida.",
            forceShow
        )
    };

    // Funzione per la validazione al submit del form
    // Validazione FINALE al click su "Registrati"
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        state.formSubmitted = true; // attivo validazioni live dopo il primo submit
        let valid = true;
        Object.values(validators).forEach(fn => {
            if (!fn(true)) valid = false; // true = forza mostrare errori anche se vuoti
        });
        if (valid) {
            alert("Registrazione completata correttamente ✅");
            // form.submit();
        }
    });
    form.querySelectorAll("input, select").forEach(input => {
        const validator = validators[input.id];
        if (!validator) return;

        input.addEventListener("input", () => {
            if (state.formSubmitted) validator(); // validazione live solo se submit fallito
        });
    });
    // forzo la lista a comparire quando clicco nell'input
    const comuneInput = document.getElementById("comuneNascita");

    comuneInput.addEventListener("focus", () => {
        comuneInput.setAttribute("list", "listaComuni");
    });
    if (generaCFBtn) {
        generaCFBtn.addEventListener("click", () => {
            const campiObbligatori = ["nome", "cognome", "comuneNascita", "sesso", "dataNascita"];
            let tuttiValidi = true;

            campiObbligatori.forEach(id => {
                if (!validators[id](true)) {
                    tuttiValidi = false;
                }
            });

            if (!tuttiValidi) {
                const cfInput = document.getElementById("codiceFiscale");
                setValidity(cfInput, false, "Compila prima i campi obbligatori.");
                return;
            }

            generaCodiceFiscale();
        });
    }

});
