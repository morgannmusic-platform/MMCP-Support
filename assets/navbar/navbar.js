document.addEventListener("DOMContentLoaded", () => {
    const navbarContainer = document.getElementById("navbar");

    if (!navbarContainer) {
        console.warn("Element #navbar introuvable dans le DOM.");
        return;
    }

    const navbarPath = "/assets/navbar/navbar.html";

    fetch(navbarPath)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Erreur ${response.status}: Impossible de charger le fichier ${navbarPath}`);
            }
            return response.text();
        })
        .then((data) => {
            navbarContainer.innerHTML = data;

            const desktopNavLinks = navbarContainer.querySelector("#desktop-nav-links");
            const mobileMenuOverlay = navbarContainer.querySelector("#mobile-menu-overlay");
            const mobileMenu = navbarContainer.querySelector("#mobile-menu");
            const menuToggle = navbarContainer.querySelector("#menu-toggle");
            const logo = navbarContainer.querySelector(".nav-logo");

            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const canAnimate = typeof gsap !== "undefined" && !reducedMotion;

            const mobileNavLinksContainer = document.createElement("div");
            mobileNavLinksContainer.className = "mobile-nav-links";
            if (desktopNavLinks) {
                mobileNavLinksContainer.innerHTML = desktopNavLinks.innerHTML;
            }
            mobileMenu.appendChild(mobileNavLinksContainer);

            const closeMobileMenu = () => {
                if (!mobileMenuOverlay || !mobileMenu) return;

                if (!canAnimate) {
                    mobileMenuOverlay.style.display = "none";
                    mobileMenuOverlay.style.opacity = "0";
                    mobileMenu.style.transform = "translateX(100%)";
                } else {
                    gsap.to(mobileMenu, { x: "100%", duration: 0.35, ease: "power2.in" });
                    gsap.to(mobileMenuOverlay, {
                        opacity: 0,
                        duration: 0.25,
                        onComplete: () => gsap.set(mobileMenuOverlay, { display: "none" })
                    });
                }

                menuToggle?.classList.remove("is-active");
                menuToggle?.setAttribute("aria-expanded", "false");
            };

            const openMobileMenu = () => {
                if (!mobileMenuOverlay || !mobileMenu) return;

                if (!canAnimate) {
                    mobileMenuOverlay.style.display = "block";
                    mobileMenuOverlay.style.opacity = "1";
                    mobileMenu.style.transform = "translateX(0)";
                } else {
                    gsap.set(mobileMenuOverlay, { display: "block" });
                    gsap.to(mobileMenuOverlay, { opacity: 1, duration: 0.25 });
                    gsap.fromTo(
                        mobileMenu,
                        { x: "100%" },
                        { x: "0%", duration: 0.35, ease: "power2.out" }
                    );

                    gsap.fromTo(
                        mobileMenu.querySelectorAll("a"),
                        { opacity: 0, x: 20 },
                        { opacity: 1, x: 0, duration: 0.25, stagger: 0.05, delay: 0.08 }
                    );
                }

                menuToggle?.classList.add("is-active");
                menuToggle?.setAttribute("aria-expanded", "true");
            };

            mobileMenu.querySelectorAll("a").forEach((link) => {
                link.addEventListener("click", () => closeMobileMenu());
            });

            menuToggle?.addEventListener("click", () => {
                const isOpen = menuToggle.classList.contains("is-active");
                if (isOpen) closeMobileMenu();
                else openMobileMenu();
            });

            mobileMenuOverlay?.addEventListener("click", (e) => {
                if (e.target === mobileMenuOverlay) closeMobileMenu();
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && menuToggle?.classList.contains("is-active")) {
                    closeMobileMenu();
                }
            });

            if (canAnimate) {
                const tl = gsap.timeline();
                tl.fromTo(
                    ".navbar",
                    { y: -20, opacity: 0 },
                    { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
                )
                    .to(".nav-logo", { opacity: 1, duration: 0.35, ease: "power1.out" }, "-=0.2")
                    .fromTo(
                        ".nav-item",
                        { y: -5, opacity: 0 },
                        { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: "power1.out" },
                        "-=0.2"
                    );

                if (logo) {
                    logo.addEventListener("mouseenter", () => {
                        gsap.to(logo, { scale: 1.05, duration: 0.25, ease: "power2.out" });
                    });
                    logo.addEventListener("mouseleave", () => {
                        gsap.to(logo, { scale: 1, duration: 0.25, ease: "power2.inOut" });
                    });
                }
            } else {
                const bar = navbarContainer.querySelector(".navbar");
                if (bar) bar.style.opacity = "1";
                navbarContainer.querySelectorAll(".nav-logo, .nav-item").forEach((el) => {
                    el.style.opacity = "1";
                });
            }
        })
        .catch((error) => console.error("Erreur Navbar:", error));
});