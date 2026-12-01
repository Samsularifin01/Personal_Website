
/* ========================================
   PORTFOLIO — MODERN CREATIVE INTERACTIONS
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-links");
    const yearElement = document.getElementById("current-year");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    /* 1. FOOTER YEAR */
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* 2. MOBILE NAVIGATION */
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("is-open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Tutup menu" : "Buka menu"
            );
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu");
            });
        });

        document.addEventListener("click", event => {
            const clickedInsideMenu =
                navMenu.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideMenu) {
                navMenu.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu");
            }
        });
    }

    /* 3. SCROLL PROGRESS */
    let scrollScheduled = false;

    const updateScrollProgress = () => {
        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        body.style.setProperty(
            "--scroll-progress",
            `${Math.min(progress, 100)}%`
        );

        scrollScheduled = false;
    };

    window.addEventListener("scroll", () => {
        if (!scrollScheduled) {
            window.requestAnimationFrame(updateScrollProgress);
            scrollScheduled = true;
        }
    }, { passive: true });

    updateScrollProgress();

    /* 4. SCROLL REVEAL */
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

    // Atur jeda animasi kartu agar muncul bergantian.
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

    /* 5. 3D TILT + CURSOR SPOTLIGHT */
    if (desktopPointer && !reduceMotion) {
        const interactiveCards = document.querySelectorAll(
            ".project-card, .skill-card"
        );

        interactiveCards.forEach(card => {
            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((centerY - y) / centerY) * 3;
                const rotateY = ((x - centerX) / centerX) * 3;

                card.style.setProperty(
                    "--tilt-x",
                    `${rotateX}deg`
                );

                card.style.setProperty(
                    "--tilt-y",
                    `${rotateY}deg`
                );

                card.style.setProperty(
                    "--pointer-x",
                    `${x}px`
                );

                card.style.setProperty(
                    "--pointer-y",
                    `${y}px`
                );

                card.classList.add("is-tilting");
            });

            card.addEventListener("pointerleave", () => {
                card.classList.remove("is-tilting");

                card.style.setProperty("--tilt-x", "0deg");
                card.style.setProperty("--tilt-y", "0deg");
            });
        });
    }

    /* 6. ACTIVE NAVIGATION */
    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    if ("IntersectionObserver" in window) {
        const activeObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const activeId = entry.target.id;

                        navigationLinks.forEach(link => {
                            const isActive =
                                link.getAttribute("href") === `#${activeId}`;

                            link.classList.toggle("active", isActive);
                        });
                    }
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

    /* 7. SMOOTH BUTTON FEEDBACK */
    document.querySelectorAll(".button").forEach(button => {
        button.addEventListener("pointerdown", () => {
            button.classList.add("is-pressed");
        });

        ["pointerup", "pointerleave", "pointercancel"].forEach(eventName => {
            button.addEventListener(eventName, () => {
                button.classList.remove("is-pressed");
            });
        });
    });

    /* 8. HEADER SHADOW ON SCROLL */
    const header = document.querySelector(".site-header");

    const updateHeader = () => {
        if (!header) return;

        header.style.boxShadow = window.scrollY > 20
            ? "0 8px 25px rgba(15, 23, 42, .06)"
            : "none";
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
});
