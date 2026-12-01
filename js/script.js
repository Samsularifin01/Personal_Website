
/* =====================================================
   SA PORTFOLIO — FUTURE CREATIVE INTERACTIONS
   Samsul Arifin | Modern Developer Experience
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const body = document.body;
    const root = document.documentElement;

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-links");
    const header = document.querySelector(".site-header");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    /* =================================================
       01. FOOTER YEAR
    ================================================= */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* =================================================
       02. MOBILE NAVIGATION
    ================================================= */

    const closeMenu = () => {
        if (!menuToggle || !navMenu) return;

        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu");
    };

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("is-open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Tutup menu" : "Buka menu"
            );
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });
    }

    /* =================================================
       03. SCROLL PROGRESS
    ================================================= */

    let scrollScheduled = false;

    const updateScrollProgress = () => {
        const maxScroll =
            root.scrollHeight - window.innerHeight;

        const progress = maxScroll > 0
            ? (window.scrollY / maxScroll) * 100
            : 0;

        root.style.setProperty(
            "--scroll-progress",
            `${Math.min(progress, 100)}%`
        );

        scrollScheduled = false;
    };

    window.addEventListener("scroll", () => {
        if (!scrollScheduled) {
            requestAnimationFrame(updateScrollProgress);
            scrollScheduled = true;
        }
    }, { passive: true });

    updateScrollProgress();

    /* =================================================
       04. FUTURE SCROLL REVEAL
    ================================================= */

    const revealElements = document.querySelectorAll(`
        .about-grid,
        .section-heading-row,
        .skill-card,
        .experience-card,
        .project-card,
        .contact-box
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal-item");
    });

    // Animasi kartu secara berurutan
    document.querySelectorAll(
        ".skills-grid, .projects-grid"
    ).forEach(grid => {
        [...grid.children].forEach((card, index) => {
            card.style.setProperty(
                "--reveal-delay",
                `${index * 100}ms`
            );
        });
    });

    if ("IntersectionObserver" in window && !reduceMotion) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -45px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });
    }

    /* =================================================
       05. GLOBAL MOUSE SPOTLIGHT
    ================================================= */

    if (desktopPointer && !reduceMotion) {
        let spotlightFrame = false;

        document.addEventListener("pointermove", event => {
            if (spotlightFrame) return;

            spotlightFrame = true;

            requestAnimationFrame(() => {
                root.style.setProperty(
                    "--mouse-x",
                    `${event.clientX}px`
                );

                root.style.setProperty(
                    "--mouse-y",
                    `${event.clientY}px`
                );

                spotlightFrame = false;
            });
        }, { passive: true });
    }

    /* =================================================
       06. CUSTOM CURSOR
    ================================================= */

    if (desktopPointer && !reduceMotion) {
        const cursor = document.createElement("div");
        const cursorDot = document.createElement("div");

        cursor.className = "custom-cursor";
        cursorDot.className = "custom-cursor-dot";

        cursor.setAttribute("aria-hidden", "true");
        cursorDot.setAttribute("aria-hidden", "true");

        body.append(cursor, cursorDot);

        let cursorX = 0;
        let cursorY = 0;

        let targetX = 0;
        let targetY = 0;

        document.addEventListener("pointermove", event => {
            targetX = event.clientX;
            targetY = event.clientY;

            cursorDot.style.transform =
                `translate3d(${targetX}px, ${targetY}px, 0)`;
        }, { passive: true });

        const animateCursor = () => {
            cursorX += (targetX - cursorX) * 0.18;
            cursorY += (targetY - cursorY) * 0.18;

            cursor.style.transform =
                `translate3d(${cursorX}px, ${cursorY}px, 0)`;

            requestAnimationFrame(animateCursor);
        };

        animateCursor();

        document.querySelectorAll(
            "a, button, .skill-card, .project-card"
        ).forEach(element => {
            element.addEventListener("pointerenter", () => {
                cursor.classList.add("cursor-hover");
            });

            element.addEventListener("pointerleave", () => {
                cursor.classList.remove("cursor-hover");
            });
        });

        document.addEventListener("pointerdown", () => {
            cursor.classList.add("cursor-click");
        });

        document.addEventListener("pointerup", () => {
            cursor.classList.remove("cursor-click");
        });
    }

    /* =================================================
       07. ADVANCED 3D TILT
    ================================================= */

    if (desktopPointer && !reduceMotion) {
        const cards = document.querySelectorAll(
            ".project-card, .skill-card"
        );

        cards.forEach(card => {
            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                if (!centerX || !centerY) return;

                const rotateX = Math.max(
                    -5,
                    Math.min(5, ((centerY - y) / centerY) * 5)
                );

                const rotateY = Math.max(
                    -5,
                    Math.min(5, ((x - centerX) / centerX) * 5)
                );

                card.style.setProperty("--tilt-x", `${rotateX}deg`);
                card.style.setProperty("--tilt-y", `${rotateY}deg`);

                card.style.setProperty("--pointer-x", `${x}px`);
                card.style.setProperty("--pointer-y", `${y}px`);

                card.classList.add("is-tilting");
            });

            card.addEventListener("pointerleave", () => {
                card.classList.remove("is-tilting");

                card.style.setProperty("--tilt-x", "0deg");
                card.style.setProperty("--tilt-y", "0deg");
            });
        });
    }

    /* =================================================
       08. MAGNETIC BUTTON
    ================================================= */

    if (desktopPointer && !reduceMotion) {
        document.querySelectorAll(
            ".button, .nav-contact"
        ).forEach(button => {
            button.addEventListener("pointermove", event => {
                const rect = button.getBoundingClientRect();

                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;

                button.style.transform =
                    `translate(${x * 0.12}px, ${y * 0.12}px)`;
            });

            button.addEventListener("pointerleave", () => {
                button.style.transform = "";
            });
        });
    }

    /* =================================================
       09. INTERACTIVE BUTTON FEEDBACK
    ================================================= */

    document.querySelectorAll(".button").forEach(button => {
        button.addEventListener("pointerdown", () => {
            button.classList.add("is-pressed");
        });

        ["pointerup", "pointerleave", "pointercancel"].forEach(name => {
            button.addEventListener(name, () => {
                button.classList.remove("is-pressed");
            });
        });
    });

    /* =================================================
       10. ACTIVE NAVIGATION
    ================================================= */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    if ("IntersectionObserver" in window) {
        const activeObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;

                    const activeId = entry.target.id;

                    navigationLinks.forEach(link => {
                        const isActive =
                            link.getAttribute("href") === `#${activeId}`;

                        link.classList.toggle("active", isActive);
                    });
                });
            },
            {
                threshold: 0,
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        sections.forEach(section => {
            activeObserver.observe(section);
        });
    }

    /* =================================================
       11. HEADER SCROLL EFFECT
    ================================================= */

    const updateHeader = () => {
        if (!header) return;

        header.classList.toggle(
            "header-scrolled",
            window.scrollY > 20
        );
    };

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    /* =================================================
       12. COMMAND PALETTE — CTRL + K
    ================================================= */

    const commands = [
        {
            name: "Beranda",
            detail: "Kembali ke halaman utama",
            action: () => location.hash = "home"
        },
        {
            name: "Tentang Saya",
            detail: "Mengenal Samsul Arifin",
            action: () => location.hash = "about"
        },
        {
            name: "Keahlian",
            detail: "Lihat teknologi yang dipelajari",
            action: () => location.hash = "skills"
        },
        {
            name: "Pengalaman",
            detail: "Lihat pengalaman profesional",
            action: () => location.hash = "experience"
        },
        {
            name: "Proyek",
            detail: "Jelajahi project portfolio",
            action: () => location.hash = "projects"
        },
        {
            name: "Kontak",
            detail: "Hubungi saya",
            action: () => location.hash = "contact"
        },
        {
            name: "GitHub",
            detail: "Kunjungi repository GitHub",
            action: () => window.open(
                "https://github.com/samsularifin01",
                "_blank",
                "noopener,noreferrer"
            )
        },
        {
            name: "LinkedIn",
            detail: "Kunjungi profil LinkedIn",
            action: () => window.open(
                "https://www.linkedin.com/in/samsul-arifin-09733b421/",
                "_blank",
                "noopener,noreferrer"
            )
        }
    ];

    const palette = document.createElement("div");

    palette.className = "command-overlay";
    palette.setAttribute("aria-hidden", "true");

    palette.innerHTML = `
        <div class="command-panel"
             role="dialog"
             aria-modal="true"
             aria-label="Command palette">

            <div class="command-header">
                <span class="command-symbol">⌘</span>
                <input
                    type="text"
                    class="command-input"
                    placeholder="Ketik perintah..."
                    aria-label="Cari navigasi"
                    autocomplete="off"
                />
                <kbd>ESC</kbd>
            </div>

            <div class="command-results"></div>

            <div class="command-footer">
                <span>SA. PORTFOLIO</span>
                <span>POWERED BY CURIOSITY</span>
            </div>
        </div>
    `;

    body.appendChild(palette);

    const commandInput = palette.querySelector(".command-input");
    const commandResults = palette.querySelector(".command-results");

    const renderCommands = (query = "") => {
        const filtered = commands.filter(command =>
            command.name.toLowerCase().includes(query.toLowerCase()) ||
            command.detail.toLowerCase().includes(query.toLowerCase())
        );

        commandResults.innerHTML = "";

        if (!filtered.length) {
            commandResults.innerHTML =
                `<p class="command-empty">Tidak ada perintah ditemukan.</p>`;
            return;
        }

        filtered.forEach(command => {
            const button = document.createElement("button");

            button.className = "command-item";
            button.type = "button";

            const name = document.createElement("span");
            name.className = "command-name";
            name.textContent = command.name;

            const detail = document.createElement("span");
            detail.className = "command-detail";
            detail.textContent = command.detail;

            button.append(name, detail);

            button.addEventListener("click", () => {
                closePalette();
                command.action();
            });

            commandResults.appendChild(button);
        });
    };

    const openPalette = () => {
        palette.classList.add("is-active");
        palette.setAttribute("aria-hidden", "false");

        commandInput.value = "";
        renderCommands();

        setTimeout(() => commandInput.focus(), 50);
    };

    const closePalette = () => {
        palette.classList.remove("is-active");
        palette.setAttribute("aria-hidden", "true");
    };

    commandInput.addEventListener("input", () => {
        renderCommands(commandInput.value);
    });

    palette.addEventListener("click", event => {
        if (event.target === palette) {
            closePalette();
        }
    });

    document.addEventListener("keydown", event => {
        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {
            event.preventDefault();

            if (palette.classList.contains("is-active")) {
                closePalette();
            } else {
                openPalette();
            }
        }

        if (
            event.key === "Escape" &&
            palette.classList.contains("is-active")
        ) {
            closePalette();
        }
    });

    renderCommands();

    console.log(
        "%c SA. PORTFOLIO ",
        "background:#2563eb;color:#fff;padding:8px 14px;font-weight:bold;border-radius:5px;"
    );

    console.log(
        "%c Crafted with curiosity and code.",
        "color:#64748b;font-size:12px;"
    );
});
