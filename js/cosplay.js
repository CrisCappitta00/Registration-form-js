export function initCosplay() {
    //Show more cosplay
    const showMoreBtn = document.getElementById("showMoreCosplay");

    if (showMoreBtn) {
        showMoreBtn.addEventListener("click", () => {
            document
                .querySelector(".cosplay-section")
                .classList.add("show-all");

            showMoreBtn.style.display = "none";
        });
    }
}