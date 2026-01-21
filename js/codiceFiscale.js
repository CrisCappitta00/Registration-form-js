import { setValidity } from "./formValidation.js";

// Mappatura Comuni -> Codici Catastali
const codiciCatastali = {
    "Reggio Calabria": "H224",
    "Siracusa": "I754",
    "Noto": "F943",
    "Anoia": "A303",
    "Antonimina": "A314",
    "Ardore": "A385",
    "Monopoli": "F376",
    "Pisa": "G702",
    "Realmonte": "H205"
};
// Estrazione consonanti/vocali
export function estraiConsonanti(testo) {
    return testo.replace(/[^BCDFGHJKLMNPQRSTVWXYZ]/gi, "").toUpperCase();
}

export function estraiVocali(testo) {
    return testo.replace(/[^AEIOU]/gi, "").toUpperCase();
}

// codice cognome
export function codiceCognome(cognome) {
    let c = estraiConsonanti(cognome);
    let v = estraiVocali(cognome);
    return (c + v + "XXX").substring(0, 3);
}

export function codiceNome(nome) {
    let c = estraiConsonanti(nome);
    let v = estraiVocali(nome);

    if (c.length >= 4) {
        return (c[0] + c[2] + c[3]);
    }

    return (c + v + "XXX").substring(0, 3);
}

export function codiceDataSesso(data, sesso) {
    const mesi = "ABCDEHLMPRST";
    const d = new Date(data);

    let anno = d.getFullYear().toString().slice(-2);
    let mese = mesi[d.getMonth()];
    let giorno = d.getDate();

    if (sesso === "F") {
        giorno += 40;
    }

    return anno + mese + String(giorno).padStart(2, "0");
}

// Posizione dispari (1, 3, 5, ..., 15)
const valoriDispari = {
    '0': 1, '1': 0, '2': 5, '3': 7, '4': 9, '5': 13, '6': 15, '7': 17, '8': 19, '9': 21,
    'A': 1, 'B': 0, 'C': 5, 'D': 7, 'E': 9, 'F': 13, 'G': 15, 'H': 17, 'I': 19,
    'J': 21, 'K': 2, 'L': 4, 'M': 18, 'N': 20, 'O': 11, 'P': 3, 'Q': 6, 'R': 8,
    'S': 12, 'T': 14, 'U': 16, 'V': 10, 'W': 22, 'X': 25, 'Y': 24, 'Z': 23
};

// Posizione pari (2, 4, 6, ..., 14)
const valoriPari = {
    '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
    'A': 0, 'B': 1, 'C': 2, 'D': 3, 'E': 4, 'F': 5, 'G': 6, 'H': 7, 'I': 8,
    'J': 9, 'K': 10, 'L': 11, 'M': 12, 'N': 13, 'O': 14, 'P': 15, 'Q': 16, 'R': 17,
    'S': 18, 'T': 19, 'U': 20, 'V': 21, 'W': 22, 'X': 23, 'Y': 24, 'Z': 25
};


export function calcolaCarattereControllo(cfParziale) {
    let somma = 0;

    for (let i = 0; i < cfParziale.length; i++) {
        const c = cfParziale[i].toUpperCase();

        if ((i + 1) % 2 === 0) {
            somma += valoriPari[c];
        } else {
            somma += valoriDispari[c];
        }
    }

    const resto = somma % 26;
    return String.fromCharCode(65 + resto); // A–Z (J,K,W,X,Y compresi)
}

export function generaCodiceFiscale() {
    const cfInput = document.getElementById("codiceFiscale");
    // Prendo i valori
    const nome = document.getElementById("nome").value;
    const cognome = document.getElementById("cognome").value;
    const comune = document.getElementById("comuneNascita").value;
    const sesso = document.getElementById("sesso").value;
    const data = document.getElementById("dataNascita").value;

    // Calcolo parti CF
    const parteCognome = codiceCognome(cognome);
    const parteNome = codiceNome(nome);
    const parteData = codiceDataSesso(data, sesso);
    const codiceComune = codiciCatastali[comune];

    if (!codiceComune) {
        setValidity(cfInput, false, "Comune non valido o non presente nella lista.");
        return;
    }

    // CF PARZIALE (15 caratteri, senza carattere di controllo)
    const cfParziale = parteCognome + parteNome + parteData + codiceComune;
    const controllo = calcolaCarattereControllo(cfParziale);
    cfInput.value = cfParziale + controllo;

    setValidity(cfInput, true); // segnala CF valido

}
// Validazione Codice Fiscale (regex ufficiale)
export function validateCodiceFiscale() {
    const cf = document.getElementById("codiceFiscale");
    const regex = /^[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z]$/i;

    if (!regex.test(cf.value.trim())) {
        setValidity(cf, false, "Codice fiscale non valido.");
        return false;
    }

    setValidity(cf, true);
    return true;
}