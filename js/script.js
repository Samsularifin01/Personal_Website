// ========================================
// PORTFOLIO - JAVASCRIPT
// File: js/script.js
// ========================================

// Ambil elemen menu dari HTML.
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Buka dan tutup menu pada tampilan mobile.
menuToggle.addEventListener("click", function () {
    const menuIsOpen = navLinks.classList.toggle("is-open");

    // Perbarui status aksesibilitas tombol.
    menuToggle.setAttribute("aria-expanded", menuIsOpen);
});

// Tutup menu setelah salah satu tautan dipilih.
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Tampilkan tahun saat ini secara otomatis pada footer.
const currentYear = document.getElementById("current-year");
currentYear.textContent = new Date().getFullYear();
