# Registration-form-js
# Form di Registrazione con Generatore di Codice Fiscale

Questo progetto è un form di registrazione interattivo realizzato con **HTML, CSS e JavaScript puro**, che include:

- Validazione live dei campi del form (nome, cognome, data di nascita, sesso, comune, email, username e password)
- Generatore automatico del **Codice Fiscale italiano**
- Controlli avanzati: conferma password, selezione valida del comune, maggiore età obbligatoria
- Pulsante WhatsApp dinamico nella navbar
- Sezioni extra visualizzabili (es. cosplay) con pulsante “Mostra tutto”
- Footer dinamico che si adatta alle diverse risoluzioni dello schermo

---

## Tecnologie utilizzate

- HTML5 / CSS3 (con media queries responsive)
- JavaScript ES6+ (moduli, DOM manipulation, event handling)
- Bootstrap 5 (per layout e componenti base)
- Font Awesome (icone social e WhatsApp)

---

## Funzionalità principali

1. **Validazione dei campi del form**  
   - Campo obbligatorio, lunghezza minima e massima  
   - Controllo formato tramite regex  
   - Feedback visivo (`is-valid` / `is-invalid`)  

2. **Generatore di Codice Fiscale**  
   - Calcolo automatico in base a: nome, cognome, sesso, data di nascita e comune  
   - Controllo correttezza tramite carattere di controllo  

3. **Gestione dinamica UI**  
   - Navbar con pulsante WhatsApp  
   - Sezione cosplay “show more”  
   - Footer adattivo per dispositivi medi (Bootstrap md)  

---

## Come usare il progetto

1. Clona il repository:
```bash
git clone https://github.com/CrisCappitta00/Registration-form-js.git


Struttura del progetto:

Registration-form-js/
│
├─ Esercizio2.html
├─ Esercizio2.css
├─ js/
│  ├─ formValidation.js
│  ├─ codiceFiscale.js
│  ├─ whatsapp.js
│  ├─ newsletter.js
│  ├─ cosplay.js
│  ├─ footer.js
│  └─ main.js
└─ images/


