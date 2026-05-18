// Animasi saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".header, .card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";

        setTimeout(() => {
            card.style.transition = "all 0.8s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 300);
    });
});

// Hover animasi tambahan
const allCards = document.querySelectorAll(".card");

allCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
        card.style.boxShadow = "0 12px 25px rgba(255, 105, 180, 0.25)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
        card.style.boxShadow = "0 8px 20px rgba(255, 182, 193, 0.15)";
    });
});

// Animasi judul berkedip halus
const title = document.querySelector(".header h1");

setInterval(() => {
    title.style.opacity = "0.7";

    setTimeout(() => {
        title.style.opacity = "1";
    }, 500);

}, 2000);