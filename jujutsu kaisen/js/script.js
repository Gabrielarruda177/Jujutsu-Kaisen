
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

document.addEventListener("DOMContentLoaded", () => {

    const allSections = gsap.utils.toArray("section");
    allSections.forEach((section, i) => {
        ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "bottom top",
            snap: 10 / (allSections.length - 1), 
        });
    });

    const nextBtn = document.getElementById("nav-next");
    const prevBtn = document.getElementById("nav-prev");

    nextBtn.addEventListener("click", () => {
        gsap.to(window, {
            duration: 1.2,
            scrollTo: { y: "+=100%", autoKill: false },
            ease: "power2.inOut"
        });
    });

    prevBtn.addEventListener("click", () => {
        gsap.to(window, {
            duration: 1.2,
            scrollTo: { y: "-=100%", autoKill: false },
            ease: "power2.inOut"
        });
    });

    function updateNavButtons() {
        const currentIndex = Math.round(window.scrollY / window.innerHeight);
        if (prevBtn) prevBtn.style.display = currentIndex === 0 ? "none" : "flex";
        if (nextBtn) nextBtn.style.display = currentIndex === allSections.length - 1 ? "none" : "flex";
    }

    ScrollTrigger.create({ start: 0, end: "max", onUpdate: updateNavButtons });
    updateNavButtons();


   
    document.querySelectorAll(".info-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            btn.closest(".section-inner").classList.add("active-details");
        });
    });

    document.querySelectorAll(".back-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            btn.closest(".section-inner").classList.remove("active-details");
        });
    });

    
    document.querySelectorAll('.stat-trigger').forEach(trigger => {
        const infoBox = trigger.closest('.details-view').querySelector('.info-description-box');
        const header = infoBox.querySelector('.box-header');
        const textField = infoBox.querySelector('.dynamic-text');
        const originalHeader = "DETALHES";
        const originalText = textField.textContent;

        trigger.addEventListener('mouseenter', function() {
            const newText = this.getAttribute('data-info');
            const spanText = this.querySelector('span').textContent; 
            
            infoBox.classList.add('active');
            
            if (spanText === "CURIOSIDADE") {
                header.textContent = "CURIOSIDADE";
            } else {
                header.textContent = "HABILIDADE";
            }
            
            textField.textContent = newText;
            gsap.fromTo(textField, {opacity: 0, y: 5}, {opacity: 1, y: 0, duration: 0.3});
        });

        trigger.addEventListener('mouseleave', function() {
            header.textContent = originalHeader;
            textField.textContent = originalText;
        });
    });

    document.querySelectorAll('.parallax-bg').forEach(img => {
        const section = img.closest('.character-section');
        const curiosityBox = section.querySelector('.curiosity-box');
        const curiosityText = curiosityBox.querySelector('.curiosity-text');
        const curiosity = section.getAttribute('data-curiosity');

        img.addEventListener('mouseenter', function() {
            curiosityText.textContent = curiosity;
            curiosityBox.classList.add('active');
            gsap.fromTo(curiosityBox, {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: 0.3});
        });

        img.addEventListener('mouseleave', function() {
            curiosityBox.classList.remove('active');
        });
    });

    document.querySelectorAll('.character-full-body').forEach(img => {
        const section = img.closest('.character-section');
        const curiosityBox = section.querySelector('.curiosity-box');
        const curiosityText = curiosityBox.querySelector('.curiosity-text');
        const curiosity = section.getAttribute('data-curiosity');

        img.addEventListener('mouseenter', function() {
            curiosityText.textContent = curiosity;
            curiosityBox.classList.add('active');
            gsap.fromTo(curiosityBox, {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: 0.3});
        });

        img.addEventListener('mouseleave', function() {
            curiosityBox.classList.remove('active');
        });
    });

    gsap.timeline()
        .to('.hero-title', {opacity: 1, y: 0, duration: 1, ease: "power2.out"})
        .to('.hero-subtitle', {opacity: 1, y: 0, duration: 1, ease: "power2.out"}, "-=0.5")
        .to('.hero-tagline', {opacity: 0.7, y: 0, duration: 1, ease: "power2.out"}, "-=0.5")
        .to('.scroll-indicator', {opacity: 0.5, y: 0, duration: 1, ease: "power2.out"}, "-=0.5");
});