export function initFooter(){
    // Footer Dinamico solo Medium
    const footer = document.getElementById("mainFooter");
    if (footer) {
        // Salvo l'HTML originale per poterlo ripristinare
        const originalFooterHTML = footer.innerHTML;
        // Creo una MediaQuery per rilevare la risoluzione "Medium" (Bootstrap md: 768px-991.98px)
        const mediumQuery = window.matchMedia(
            "(min-width: 768px) and (max-width: 991.98px)"
        );

        // Funzione che gestisce la modifica del footer in base alla risoluzione
        function handleFooterChange(e) {
            if (e.matches) {
                // === Se siamo in risoluzione Medium ===
                // Sostituiamo completamente il contenuto del footer
                footer.innerHTML = `
                    <div class="container">
                        <div class="row text-center g-4">

                            <div class="col-12">
                                <iframe
                                    src="https://www.google.com/maps?q=Roma&output=embed"
                                    width="100%"
                                    height="250"
                                    style="border:0;"
                                    loading="lazy">
                                </iframe>
                            </div>

                            <div class="col-12">
                                <div class="d-flex justify-content-center gap-4">
                                    <a href="#"><i class="fab fa-facebook fa-2x"></i></a>
                                    <a href="#"><i class="fab fa-instagram fa-2x"></i></a>
                                    <a href="#"><i class="fab fa-twitter fa-2x"></i></a>
                                    <a href="#"><i class="fab fa-youtube fa-2x"></i></a>
                                </div>
                            </div>

                            <div class="col-12">
                                <h6>Contatti Utili</h6>
                                <p class="mb-1">
                                    <i class="fas fa-envelope"></i> info@email.com
                                </p>
                                <p class="mb-1">
                                    <i class="fas fa-phone"></i> +39 123 456 789
                                </p>
                                <p class="mb-0">
                                    <i class="fab fa-whatsapp"></i> WhatsApp
                                </p>
                            </div>

                        </div>
                    </div>
                `;
            } else {
                // === Se non siamo più in risoluzione Medium ===
                // Ripristiniamo l'HTML originale del footer
                footer.innerHTML = originalFooterHTML;
            }
        }

        // controllo immediato all'avvio della pagina
        // Verifica subito se siamo in risoluzione Medium e aggiorna il footer
        handleFooterChange(mediumQuery);
        // Ascolta i cambiamenti della media query (ad esempio resize o cambio dimensioni DevTools)
        mediumQuery.addEventListener("change", handleFooterChange);
    }
}