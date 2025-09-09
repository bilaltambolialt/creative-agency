// Menu toggle with X button
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
let menuOpen = false;

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    menuOpen = !menuOpen;
    menuBtn.textContent = menuOpen ? "✖" : "☰";
});

// Scroll to Top
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// GSAP Animations
if (typeof gsap !== "undefined") {
    gsap.from(".sticky-note", { y: 100, opacity: 0, duration: 1 });

    gsap.utils.toArray("section").forEach((sec) => {
        const targets = sec.querySelectorAll("h2, p, img, .cards, .team-grid, .client-logos, .contact-form");
        gsap.from(targets, {
            scrollTrigger: { 
                trigger: sec, 
                start: "top 80%" 
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2
        });
    });

    // Floating doodles movement
    gsap.to(".doodle", {
        y: 20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3
    });

    // Doodles spin on scroll
    gsap.utils.toArray(".doodle").forEach((doodle) => {
        gsap.to(doodle, {
            scrollTrigger: {
                trigger: doodle,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            },
            rotation: 360,
            ease: "none"
        });
    });
}

// Fun scribble canvas
const canvas = document.getElementById("scribbleCanvas");

if (canvas) {
    const ctx = canvas.getContext("2d");
    let drawing = false;
    
    // Set canvas size correctly for high DPI displays
    const setCanvasSize = () => {
        const ratio = window.devicePixelRatio || 1;
        canvas.width = canvas.offsetWidth * ratio;
        canvas.height = canvas.offsetHeight * ratio;
        ctx.scale(ratio, ratio);
    };
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    
    canvas.addEventListener("mousedown", (e) => {
        drawing = true;
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY);
    });
    
    canvas.addEventListener("mouseup", () => {
        drawing = false;
        ctx.beginPath();
    });
    
    canvas.addEventListener("mouseleave", () => {
        drawing = false;
    });
    
    canvas.addEventListener("mousemove", (e) => {
        if (!drawing) return;
        
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.strokeStyle = "#000";
        
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    });
    
    // Add touch support for mobile devices
    canvas.addEventListener("touchstart", (e) => {
        e.preventDefault();
        drawing = true;
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
    });
    
    canvas.addEventListener("touchmove", (e) => {
        e.preventDefault();
        if (!drawing) return;
        
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.strokeStyle = "#000";
        
        ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
        ctx.stroke();
    });
    
    canvas.addEventListener("touchend", (e) => {
        e.preventDefault();
        drawing = false;
    });
}