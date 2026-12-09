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
       00. PAGE INTRO CURTAIN
       ================================================= */

    const pageIntro = document.getElementById("page-intro");
    if (pageIntro) {
        const dismissIntro = () => pageIntro.classList.add("is-done");
        if (reduceMotion) {
            dismissIntro();
        } else {
            setTimeout(dismissIntro, 440);
        }
    }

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
            menuToggle.setAttribute("aria-expanded", String(isOpen));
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
       03. SCROLL PROGRESS, ABOUT HIGHLIGHT & TIMELINE
       ================================================= */

    const aboutCopy = document.querySelector(".about-copy");
    const aboutLineFill = document.getElementById("about-line-fill");
    const experienceTimeline = document.getElementById("experience-timeline");
    const timelineFill = document.getElementById("timeline-fill");

    const highlightWords = [];
    if (!reduceMotion) {
        document.querySelectorAll(".scroll-highlight-text").forEach(paragraph => {
            const words = paragraph.textContent.trim().split(/\s+/);
            paragraph.textContent = "";
            words.forEach((word, index) => {
                const span = document.createElement("span");
                span.className = "hl-word";
                span.textContent = index < words.length - 1 ? `${word} ` : word;
                paragraph.appendChild(span);
                highlightWords.push(span);
            });
        });
    }

    let scrollScheduled = false;

    const getSectionProgress = element => {
        if (!element) return 0;
        const rect = element.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const start = vh * 0.85;
        const end = vh * 0.25;
        const total = start - end + rect.height * 0.5;
        const passed = start - rect.top;
        return Math.min(Math.max(passed / Math.max(total, 1), 0), 1);
    };

    const updateScrollProgress = () => {
        const maxScroll = root.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0
            ? (window.scrollY / maxScroll) * 100
            : 0;

        root.style.setProperty(
            "--scroll-progress",
            `${Math.min(Math.max(progress, 0), 100)}%`
        );

        if (aboutCopy && aboutLineFill) {
            const aboutProgress = getSectionProgress(aboutCopy);
            aboutLineFill.style.setProperty(
                "--about-progress",
                `${(aboutProgress * 100).toFixed(1)}%`
            );

            if (highlightWords.length) {
                const litCount = Math.round(aboutProgress * highlightWords.length);
                highlightWords.forEach((wordEl, idx) => {
                    wordEl.classList.toggle("is-lit", idx < litCount);
                });
            }
        }

        if (experienceTimeline && timelineFill) {
            const expProgress = getSectionProgress(experienceTimeline);
            timelineFill.style.setProperty(
                "--timeline-progress",
                `${(expProgress * 100).toFixed(1)}%`
            );
        }

        scrollScheduled = false;
    };

    window.addEventListener(
        "scroll",
        () => {
            if (!scrollScheduled) {
                requestAnimationFrame(updateScrollProgress);
                scrollScheduled = true;
            }
        },
        { passive: true }
    );

    updateScrollProgress();

    /* =================================================
       04. SCROLL REVEAL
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

    document.querySelectorAll(".skills-grid, .projects-grid").forEach(grid => {
        [...grid.children].forEach((card, index) => {
            card.style.setProperty("--reveal-delay", `${index * 90}ms`);
        });
    });

    document.querySelectorAll(".skill-list").forEach(list => {
        [...list.querySelectorAll(".skill-item")].forEach((item, index) => {
            item.style.setProperty("--item-index", index);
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
                rootMargin: "0px 0px -40px 0px"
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

        document.addEventListener(
            "pointermove",
            event => {
                if (spotlightFrame) return;

                spotlightFrame = true;
                const { clientX, clientY } = event;

                requestAnimationFrame(() => {
                    root.style.setProperty("--mouse-x", `${clientX}px`);
                    root.style.setProperty("--mouse-y", `${clientY}px`);
                    spotlightFrame = false;
                });
            },
            { passive: true }
        );
    }

    /* =================================================
       06. CUSTOM CURSOR (NO (0,0) STUCK BUG)
       ================================================= */

    if (desktopPointer && !reduceMotion) {
        const cursor = document.createElement("div");
        const cursorDot = document.createElement("div");

        cursor.className = "custom-cursor";
        cursorDot.className = "custom-cursor-dot";

        cursor.setAttribute("aria-hidden", "true");
        cursorDot.setAttribute("aria-hidden", "true");

        body.append(cursor, cursorDot);

        let cursorX = -100;
        let cursorY = -100;
        let targetX = -100;
        let targetY = -100;
        let cursorFrame = null;
        let cursorInitialized = false;

        const animateCursor = () => {
            const dx = targetX - cursorX;
            const dy = targetY - cursorY;

            cursorX += dx * 0.2;
            cursorY += dy * 0.2;

            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;

            if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
                cursorFrame = requestAnimationFrame(animateCursor);
            } else {
                cursorX = targetX;
                cursorY = targetY;
                cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
                cursorFrame = null;
            }
        };

        document.addEventListener(
            "pointermove",
            event => {
                targetX = event.clientX;
                targetY = event.clientY;

                if (!cursorInitialized) {
                    cursorX = targetX;
                    cursorY = targetY;
                    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
                    cursorInitialized = true;
                }

                cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
                cursor.classList.add("is-active");
                cursorDot.classList.add("is-active");

                if (cursorFrame === null) {
                    cursorFrame = requestAnimationFrame(animateCursor);
                }
            },
            { passive: true }
        );

        const hideCursor = () => {
            cursor.classList.remove("is-active", "cursor-hover", "cursor-click");
            cursorDot.classList.remove("is-active");
        };

        document.documentElement.addEventListener("mouseleave", hideCursor);
        window.addEventListener("blur", hideCursor);

        const interactiveSelector =
            "a, button, .skill-card, .project-card, .experience-card";

        document.addEventListener("pointerover", event => {
            if (event.target.closest(interactiveSelector)) {
                cursor.classList.add("cursor-hover");
            }
        });

        document.addEventListener("pointerout", event => {
            const current = event.target.closest(interactiveSelector);
            const next = event.relatedTarget
                ? event.relatedTarget.closest(interactiveSelector)
                : null;
            if (current && current !== next) {
                cursor.classList.remove("cursor-hover");
            }
        });

        document.addEventListener("pointerdown", () => {
            cursor.classList.add("cursor-click");
        });

        document.addEventListener("pointerup", () => {
            cursor.classList.remove("cursor-click");
        });
    }

    /* =================================================
       07. SMOOTH 3D CARD TILT
       ================================================= */

    if (desktopPointer && !reduceMotion) {
        const cards = document.querySelectorAll(
            ".project-card, .skill-card, .about-stat"
        );

        cards.forEach(card => {
            let rafId = null;
            let latestEvent = null;

            const applyTilt = () => {
                rafId = null;
                if (!latestEvent) return;

                const rect = card.getBoundingClientRect();
                if (!rect.width || !rect.height) return;

                const x = latestEvent.clientX - rect.left;
                const y = latestEvent.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const normX = Math.max(-1, Math.min(1, (x - centerX) / centerX));
                const normY = Math.max(-1, Math.min(1, (y - centerY) / centerY));

                const maxTilt = card.classList.contains("about-stat") ? 7 : 6;
                const rotateX = -normY * maxTilt;
                const rotateY = normX * maxTilt;

                card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
                card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
                card.style.setProperty("--tilt-px", normX.toFixed(3));
                card.style.setProperty("--tilt-py", normY.toFixed(3));
                card.style.setProperty("--pointer-x", `${x.toFixed(1)}px`);
                card.style.setProperty("--pointer-y", `${y.toFixed(1)}px`);
                card.classList.add("is-tilting");
            };

            card.addEventListener(
                "pointermove",
                event => {
                    latestEvent = event;
                    if (rafId === null) {
                        rafId = requestAnimationFrame(applyTilt);
                    }
                },
                { passive: true }
            );

            const resetTilt = () => {
                if (rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
                latestEvent = null;
                card.classList.remove("is-tilting");
                card.style.setProperty("--tilt-x", "0deg");
                card.style.setProperty("--tilt-y", "0deg");
                card.style.setProperty("--tilt-px", "0");
                card.style.setProperty("--tilt-py", "0");
            };

            card.addEventListener("pointerleave", resetTilt);
            card.addEventListener("pointercancel", resetTilt);
        });
    }

    /* =================================================
       08. MAGNETIC BUTTON (CSS VAR BASED — NO SNAP)
       ================================================= */

    if (desktopPointer && !reduceMotion) {
        document.querySelectorAll(".button, .nav-contact").forEach(button => {
            button.addEventListener(
                "pointermove",
                event => {
                    const rect = button.getBoundingClientRect();
                    const x = (event.clientX - rect.left - rect.width / 2) * 0.14;
                    const y = (event.clientY - rect.top - rect.height / 2) * 0.14;

                    button.style.setProperty("--mag-x", `${x.toFixed(1)}px`);
                    button.style.setProperty("--mag-y", `${y.toFixed(1)}px`);
                },
                { passive: true }
            );

            button.addEventListener("pointerleave", () => {
                button.style.setProperty("--mag-x", "0px");
                button.style.setProperty("--mag-y", "0px");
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

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    const navIndicator = document.getElementById("nav-indicator");

    const syncNavIndicator = () => {
        if (!navIndicator || !navMenu || window.innerWidth <= 900) {
            navIndicator?.classList.remove("is-visible");
            return;
        }
        const activeLink = navMenu.querySelector("a.active:not(.nav-contact)");
        if (!activeLink) {
            navIndicator.classList.remove("is-visible");
            return;
        }
        navIndicator.style.setProperty("--nav-x", `${activeLink.offsetLeft}px`);
        navIndicator.style.setProperty("--nav-w", `${activeLink.offsetWidth}px`);
        navIndicator.classList.add("is-visible");
    };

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

                    syncNavIndicator();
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

    window.addEventListener("resize", syncNavIndicator, { passive: true });
    setTimeout(syncNavIndicator, 100);

    /* =================================================
       11. HEADER SCROLL EFFECT
       ================================================= */

    const updateHeader = () => {
        if (!header) return;
        header.classList.toggle("header-scrolled", window.scrollY > 20);
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    /* =================================================
       12. HERO ROLE ROTATOR
       ================================================= */

    const roleTextEl = document.getElementById("hero-role-text");
    if (roleTextEl && !reduceMotion) {
        const roles = [
            "Web & Mobile Developer",
            "Flutter & Laravel Builder",
            "UI-Focused Developer"
        ];
        let roleIndex = 0;

        setInterval(() => {
            roleTextEl.classList.add("is-switching");
            setTimeout(() => {
                roleIndex = (roleIndex + 1) % roles.length;
                roleTextEl.textContent = roles[roleIndex];
                roleTextEl.classList.remove("is-switching");
            }, 320);
        }, 3600);
    }

    /* =================================================
       13. PROJECT CATEGORY FILTER & SLIDING INDICATOR
       ================================================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const filterIndicator = document.getElementById("filter-indicator");
    const projectCards = document.querySelectorAll(".project-card[data-category]");

    const syncFilterIndicator = activeButton => {
        if (!filterIndicator || !activeButton) return;
        filterIndicator.style.setProperty(
            "--filter-x",
            `${activeButton.offsetLeft}px`
        );
        filterIndicator.style.setProperty(
            "--filter-w",
            `${activeButton.offsetWidth}px`
        );
    };

    if (filterButtons.length && projectCards.length) {
        const initialActive =
            document.querySelector(".filter-btn.is-active") || filterButtons[0];
        syncFilterIndicator(initialActive);
        window.addEventListener(
            "resize",
            () => {
                const current = document.querySelector(".filter-btn.is-active");
                syncFilterIndicator(current);
            },
            { passive: true }
        );

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;

                filterButtons.forEach(btn => {
                    const active = btn === button;
                    btn.classList.toggle("is-active", active);
                    btn.setAttribute("aria-selected", String(active));
                });

                syncFilterIndicator(button);

                let visibleIndex = 0;
                projectCards.forEach(card => {
                    const matches =
                        filter === "all" || card.dataset.category === filter;

                    card.classList.remove("is-entering");

                    if (matches) {
                        card.classList.remove("is-hidden");
                        card.classList.add("is-visible");
                        card.style.animationDelay = `${visibleIndex * 70}ms`;
                        void card.offsetWidth;
                        card.classList.add("is-entering");
                        visibleIndex += 1;
                    } else {
                        card.classList.add("is-hidden");
                    }
                });
            });
        });
    }

    /* =================================================
       13B. PROJECT QUICK-VIEW MODAL
       ================================================= */

    const projectModal = document.getElementById("project-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalBadge = document.getElementById("modal-project-badge");
    const modalImage = document.getElementById("modal-project-image");
    const modalCategory = document.getElementById("modal-project-category");
    const modalTitle = document.getElementById("modal-project-title");
    const modalDesc = document.getElementById("modal-project-desc");
    const modalLink = document.getElementById("modal-project-link");
    let lastModalTrigger = null;

    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove("is-active");
        projectModal.setAttribute("aria-hidden", "true");
        if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
            lastModalTrigger.focus();
            lastModalTrigger = null;
        }
    };

    const openProjectModal = card => {
        if (!projectModal) return;
        const label = card.querySelector(".project-label")?.textContent?.trim() || "";
        const img = card.querySelector(".project-image");
        const category = card.querySelector(".project-category")?.textContent?.trim() || "";
        const title = card.querySelector(".project-info h3")?.textContent?.trim() || "";
        const desc = card.querySelector(".project-info > p:not(.project-category)")?.textContent?.trim() || "";
        const link = card.querySelector(".text-link")?.getAttribute("href") || "#";

        if (modalBadge) modalBadge.textContent = label;
        if (modalImage && img) {
            modalImage.src = img.getAttribute("src") || "";
            modalImage.alt = img.getAttribute("alt") || title;
        }
        if (modalCategory) modalCategory.textContent = category;
        if (modalTitle) modalTitle.textContent = title;
        if (modalDesc) modalDesc.textContent = desc;
        if (modalLink) modalLink.setAttribute("href", link);

        lastModalTrigger = document.activeElement;
        projectModal.classList.add("is-active");
        projectModal.setAttribute("aria-hidden", "false");
        setTimeout(() => modalCloseBtn?.focus(), 60);
    };

    if (projectModal && projectCards.length) {
        projectCards.forEach(card => {
            card.addEventListener("click", event => {
                if (event.target.closest("a")) return;
                openProjectModal(card);
            });
        });

        modalCloseBtn?.addEventListener("click", closeProjectModal);
        projectModal.addEventListener("click", event => {
            if (event.target === projectModal) closeProjectModal();
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && projectModal.classList.contains("is-active")) {
                closeProjectModal();
            }
        });
    }

    /* =================================================
       14. TOAST & COPY EMAIL
       ================================================= */

    const toast = document.createElement("div");
    toast.className = "toast-notification";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span class="toast-message"></span>`;
    body.appendChild(toast);

    const toastMessage = toast.querySelector(".toast-message");
    let toastTimer = null;

    const showToast = message => {
        if (!toastMessage) return;
        toastMessage.textContent = message;
        toast.classList.add("is-visible");

        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("is-visible");
        }, 2600);
    };

    const copyEmailAddress = async email => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
            return;
        }
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        tempInput.remove();
    };

    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", async () => {
            const email = copyEmailBtn.dataset.email || "smsularifin07@gmail.com";
            try {
                await copyEmailAddress(email);
                copyEmailBtn.textContent = "Tersalin ✓";
                copyEmailBtn.classList.add("is-copied");
                showToast("Email disalin ke clipboard!");
                setTimeout(() => {
                    copyEmailBtn.textContent = "Salin";
                    copyEmailBtn.classList.remove("is-copied");
                }, 2200);
            } catch {
                showToast("Gagal menyalin email.");
            }
        });
    }

    /* =================================================
       15. COMMAND PALETTE — CTRL + K
       ================================================= */

    const commands = [
        {
            name: "Beranda",
            detail: "Kembali ke halaman utama",
            action: () => (location.hash = "home")
        },
        {
            name: "Tentang Saya",
            detail: "Mengenal Samsul Arifin",
            action: () => (location.hash = "about")
        },
        {
            name: "Keahlian",
            detail: "Lihat teknologi yang dipelajari",
            action: () => (location.hash = "skills")
        },
        {
            name: "Pengalaman",
            detail: "Lihat pengalaman profesional",
            action: () => (location.hash = "experience")
        },
        {
            name: "Proyek",
            detail: "Jelajahi project portfolio",
            action: () => (location.hash = "projects")
        },
        {
            name: "Kontak",
            detail: "Hubungi saya",
            action: () => (location.hash = "contact")
        },
        {
            name: "Salin Email",
            detail: "smsularifin07@gmail.com",
            action: () => {
                copyEmailAddress("smsularifin07@gmail.com")
                    .then(() => showToast("Email disalin ke clipboard!"))
                    .catch(() => showToast("Gagal menyalin email."));
            }
        },
        {
            name: "GitHub",
            detail: "Kunjungi repository GitHub",
            action: () =>
                window.open(
                    "https://github.com/samsularifin01",
                    "_blank",
                    "noopener,noreferrer"
                )
        },
        {
            name: "LinkedIn",
            detail: "Kunjungi profil LinkedIn",
            action: () =>
                window.open(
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
                <span>TEKAN ENTER UNTUK MEMBUKA</span>
            </div>
        </div>
    `;

    body.appendChild(palette);

    const commandInput = palette.querySelector(".command-input");
    const commandResults = palette.querySelector(".command-results");
    const cmdTrigger = document.getElementById("cmd-trigger");
    let currentFiltered = commands;
    let selectedIndex = 0;
    let lastFocused = null;

    const highlightCommandItem = () => {
        const items = commandResults.querySelectorAll(".command-item");
        items.forEach((item, index) => {
            item.classList.toggle("is-selected", index === selectedIndex);
        });
        if (items[selectedIndex]) {
            items[selectedIndex].scrollIntoView({ block: "nearest" });
        }
    };

    const renderCommands = (query = "") => {
        const q = query.trim().toLowerCase();
        currentFiltered = commands.filter(
            command =>
                command.name.toLowerCase().includes(q) ||
                command.detail.toLowerCase().includes(q)
        );

        selectedIndex = 0;
        commandResults.innerHTML = "";

        if (!currentFiltered.length) {
            commandResults.innerHTML =
                `<p class="command-empty">Tidak ada perintah ditemukan.</p>`;
            return;
        }

        currentFiltered.forEach((command, index) => {
            const button = document.createElement("button");
            button.className = "command-item";
            if (index === 0) button.classList.add("is-selected");
            button.type = "button";

            const name = document.createElement("span");
            name.className = "command-name";
            name.textContent = command.name;

            const detail = document.createElement("span");
            detail.className = "command-detail";
            detail.textContent = command.detail;

            button.append(name, detail);

            button.addEventListener("mouseenter", () => {
                selectedIndex = index;
                highlightCommandItem();
            });

            button.addEventListener("click", () => {
                closePalette();
                command.action();
            });

            commandResults.appendChild(button);
        });
    };

    const openPalette = () => {
        lastFocused = document.activeElement;
        palette.classList.add("is-active");
        palette.setAttribute("aria-hidden", "false");

        commandInput.value = "";
        renderCommands();

        setTimeout(() => commandInput.focus(), 50);
    };

    const closePalette = () => {
        palette.classList.remove("is-active");
        palette.setAttribute("aria-hidden", "true");
        if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
            lastFocused = null;
        }
    };

    commandInput.addEventListener("input", () => {
        renderCommands(commandInput.value);
    });

    commandInput.addEventListener("keydown", event => {
        if (event.key === "ArrowDown" && currentFiltered.length) {
            event.preventDefault();
            selectedIndex = (selectedIndex + 1) % currentFiltered.length;
            highlightCommandItem();
            return;
        }

        if (event.key === "ArrowUp" && currentFiltered.length) {
            event.preventDefault();
            selectedIndex =
                (selectedIndex - 1 + currentFiltered.length) %
                currentFiltered.length;
            highlightCommandItem();
            return;
        }

        if (event.key === "Enter" && currentFiltered.length) {
            event.preventDefault();
            const chosen = currentFiltered[selectedIndex] || currentFiltered[0];
            closePalette();
            chosen.action();
        }
    });

    if (cmdTrigger) {
        cmdTrigger.addEventListener("click", openPalette);
    }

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
});
