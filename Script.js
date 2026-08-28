document.addEventListener("DOMContentLoaded", function () {
    const bookButtons = document.querySelectorAll(".tour-card button, .search-bar button, .about-buttons button");

    bookButtons.forEach(button => {
        button.addEventListener("click", function () {
            alert("Thank you for your interest! We'll be in touch soon.");
        });
    });
});