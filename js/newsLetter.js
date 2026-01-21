export function initNewsLetter() {
    const newsletterInput = document.getElementById("newsletterEmail");
    const newsletterButton = document.getElementById("newsletterButton");
    const newsletterFeedback = document.getElementById("newsletterFeedback");

    if (!newsletterInput || !newsletterButton || !newsletterFeedback) return;

    newsletterButton.addEventListener("click", (event) => {
        event.preventDefault();

        const email = newsletterInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        newsletterInput.classList.remove("is-invalid", "is-valid");
        newsletterFeedback.textContent = "";

        if (email === "") {
            newsletterInput.classList.add("is-invalid");
            newsletterFeedback.textContent = "Inserisci un'email valida ❌";
        } else if (!emailRegex.test(email)) {
            newsletterInput.classList.add("is-invalid");
            newsletterFeedback.textContent = "Formato email non valido ❌";
        } else {
            newsletterInput.classList.add("is-valid");
            newsletterFeedback.textContent = "Iscrizione alla newsletter effettuata ✅";
            newsletterInput.value = "";
        }
    });
}
