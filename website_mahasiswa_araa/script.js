// Efek navbar saat scroll
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#08306b";
        header.style.boxShadow = "0 4px 15px rgba(0,0,0,.3)";
    } else {
        header.style.background = "#0d47a1";
        header.style.boxShadow = "none";
    }
});

// Form kontak
const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault();

    alert("Terima kasih! Pesan Anda telah berhasil dikirim.");

    form.reset();
});

// Animasi sederhana saat halaman dimuat
window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 1s ease";

    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
});