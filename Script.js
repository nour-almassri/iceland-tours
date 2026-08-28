document.addEventListener("DOMContentLoaded", function () {
    const searchBarButton = document.querySelector(".search-bar button");

    if (searchBarButton) {
        searchBarButton.addEventListener("click", function () {
            alert("Thank you for your interest! We'll be in touch soon.");
        });
    }
});