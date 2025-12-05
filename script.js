(function() {
    'use strict';

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        initMobileNav();
        initContactForm(); 
        initCurrentYear();
        initSmoothScroll();
    }

    // ======================
    // Mobile Navigation
    // ======================
    function initMobileNav() {
        const navToggle = document.querySelector('.nav__toggle');
        const navMenu = document.querySelector('.nav__menu');
        if (!navToggle || !navMenu) return;

        navToggle.addEventListener('click', function() {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('nav__menu--open');
        });

        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('nav__menu--open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ======================
    // Contact Form → Telegram
    // ======================
    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const phoneInput = document.getElementById('contact-phone');
        const messageInput = document.getElementById('contact-message');

        form.addEventListener('submit', function(event) {
            event.preventDefault();

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const phone = phoneInput.value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !message) {
                alert("Iltimos barcha kerakli maydonlarni to‘ldiring!");
                return;
            }

            sendTelegramMessage(name, email, phone, message);

            form.reset();
            alert("Xabaringiz yuborildi! Tez orada siz bilan bog‘lanaman 🤝");
        });
    }

    // ======================
    // Telegramga yuborish
    // ======================
    function sendTelegramMessage(name, email, phone, message) {

        // ❗ Bu yerga o'zingizni token va chatId yozing
        const botToken = "YOUR_BOT_TOKEN_HERE";
        const chatId = "YOUR_CHAT_ID_HERE";

        const telegramURL = `https://api.telegram.org/bot${botToken}/sendMessage`;

        const textMessage =
            `📩 SAYTDAN YANGI XABAR\n\n` +
            `👤 Ism: ${name}\n` +
            `📧 Email: ${email}\n` +
            `📱 Telefon: ${phone || "Kiritilmagan"}\n\n` +
            `✉️ Xabar:\n${message}`;

        fetch(telegramURL, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({
                chat_id: chatId,
                text: textMessage,
            }),
        });
    }

    // ======================
    // Current Year Auto-Set
    // ======================
    function initCurrentYear() {
        const yearSpan = document.getElementById('current-year');
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }
    }

    // ======================
    // Smooth Scroll
    // ======================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener("click", function(e) {
                if (this.getAttribute("href") !== "#") {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute("href"));
                    if (target) {
                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }
                }
            });
        });
    }

})();
