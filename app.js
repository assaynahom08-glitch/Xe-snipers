/* ==========================================
   XE SNIPER - INTERACTIVE 3D & APP ENGINE
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize WebGL 3D Canvas Background
    init3DBackground();

    // Initialize SPA Router & Page Navigation
    initRouter();

    // Initialize 3D Card Tilt Effect (Safeguarded for iframe clicks)
    init3DTilt();

    // Initialize Full Course Search & Filters
    initCourseFilters();

    // Initialize FAQ Accordions
    initAccordion();

    // Initialize Lot Size Risk Calculator Tool
    initCalculator();

    // Initialize Contact Form Handling
    initContactForm();

    // Initialize Mobile Menu
    initMobileMenu();
});

/* ==========================================
   1. THREE.JS 3D CYBER BACKGROUND ENGINE
   ========================================== */
function init3DBackground() {
    const canvas = document.getElementById('bg-3d-canvas');
    if (!canvas || (typeof Three === 'undefined' && typeof THREE === 'undefined')) return;

    const ThreeLib = window.THREE || Three;
    const scene = new ThreeLib.Scene();
    const camera = new ThreeLib.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new ThreeLib.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle Cyber Grid & Candlesticks Node System
    const particleCount = 220;
    const geometry = new ThreeLib.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const goldColor = new ThreeLib.Color('#C89B63');
    const greenColor = new ThreeLib.Color('#2ECC71');
    const borderGold = new ThreeLib.Color('#4A392A');

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 40;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

        const mixedColor = Math.random() > 0.7 ? greenColor : (Math.random() > 0.3 ? goldColor : borderGold);
        colors[i * 3] = mixedColor.r;
        colors[i * 3 + 1] = mixedColor.g;
        colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new ThreeLib.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new ThreeLib.BufferAttribute(colors, 3));

    const material = new ThreeLib.PointsMaterial({
        size: 0.28,
        vertexColors: true,
        transparent: true,
        opacity: 0.75
    });

    const particles = new ThreeLib.Points(geometry, material);
    scene.add(particles);

    // Floating 3D Geometric Financial Nodes (Cube Wireframes)
    const cubes = [];
    const cubeGeo = new ThreeLib.BoxGeometry(1.2, 2.8, 1.2);

    for (let i = 0; i < 15; i++) {
        const wireMaterial = new ThreeLib.MeshBasicMaterial({
            color: i % 2 === 0 ? 0xC89B63 : 0x2ECC71,
            wireframe: true,
            transparent: true,
            opacity: 0.25
        });
        const cube = new ThreeLib.Mesh(cubeGeo, wireMaterial);
        cube.position.set(
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 20 - 5
        );
        cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        cubes.push(cube);
        scene.add(cube);
    }

    camera.position.z = 22;

    // Mouse Movement Parallax Reaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) * 0.0005;
        mouseY = (e.clientY - window.innerHeight / 2) * 0.0005;
    });

    // Render Loop
    function animate() {
        requestAnimationFrame(animate);

        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        particles.rotation.y += 0.001;
        particles.rotation.x += 0.0005;

        particles.position.x = targetX * 10;
        particles.position.y = -targetY * 10;

        cubes.forEach((cube, idx) => {
            cube.rotation.x += 0.004 * (idx % 2 === 0 ? 1 : -1);
            cube.rotation.y += 0.006;
        });

        renderer.render(scene, camera);
    }
    animate();

    // Window Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

/* ==========================================
   2. SPA ROUTER & NAVIGATION SYSTEM
   ========================================== */
function initRouter() {
    const navLinks = document.querySelectorAll('.nav-link, .nav-item, .mobile-nav-item');
    const pageViews = document.querySelectorAll('.page-view');

    function switchPage(pageId) {
        if (!pageId) pageId = 'home';
        pageId = pageId.replace('#', '');

        const targetView = document.getElementById(`page-${pageId}`);
        if (!targetView) return;

        // Hide all views
        pageViews.forEach(view => view.classList.remove('active'));

        // Show target view
        targetView.classList.add('active');

        // Update Nav Item Active States
        document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(item => {
            if (item.getAttribute('data-page') === pageId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Scroll to top smooth
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Trigger Icon Reload
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    // Hashchange listener
    window.addEventListener('hashchange', () => {
        switchPage(window.location.hash);
    });

    // Initial page load check
    if (window.location.hash) {
        switchPage(window.location.hash);
    } else {
        switchPage('home');
    }

    // Click handler for links
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (link) {
            const hash = link.getAttribute('href');
            if (hash && hash.startsWith('#')) {
                e.preventDefault();
                window.location.hash = hash;
                switchPage(hash);

                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu) mobileMenu.classList.remove('active');
            }
        }
    });
}

/* ==========================================
   3. 3D CARD TILT MICRO-INTERACTION (IFRAME SAFE)
   ========================================== */
function init3DTilt() {
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            // Disable 3D transform if mouse is hovering over an iframe container
            if (e.target.tagName === 'IFRAME' || e.target.closest('iframe')) {
                card.style.transform = 'none';
                return;
            }

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6; // subtle tilt
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        });
    });
}

/* ==========================================
   4. FULL COURSE CATEGORY FILTERS
   ========================================== */
function initCourseFilters() {
    const filterChips = document.querySelectorAll('.chip');
    const courseCards = document.querySelectorAll('.course-card');

    let currentFilter = 'all';

    function filterCards() {
        courseCards.forEach(card => {
            const category = card.getAttribute('data-category');

            const matchesCategory = (currentFilter === 'all' || category === currentFilter || category === 'all');

            if (matchesCategory) {
                card.style.display = 'flex';
                setTimeout(() => card.style.opacity = '1', 50);
            } else {
                card.style.opacity = '0';
                card.style.display = 'none';
            }
        });
    }

    // Filter chip click
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-filter');
            filterCards();
        });
    });
}

/* ==========================================
   5. INTERACTIVE FAQ ACCORDION
   ========================================== */
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');

            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

            // If not active, open clicked
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/* ==========================================
   6. LOT SIZE & RISK CALCULATOR TOOL
   ========================================== */
function initCalculator() {
    const modal = document.getElementById('calc-modal');
    const openBtn = document.getElementById('open-calc-btn');
    const footerCalcLink = document.getElementById('footer-calc-link');
    const closeBtn = document.getElementById('close-calc-btn');

    const inputBalance = document.getElementById('calc-balance');
    const inputRisk = document.getElementById('calc-risk');
    const inputStop = document.getElementById('calc-stop');

    const resRiskAmt = document.getElementById('res-risk-amt');
    const resLotSize = document.getElementById('res-lot-size');

    function calculateRisk() {
        if (!inputBalance || !inputRisk || !inputStop) return;

        const balance = parseFloat(inputBalance.value) || 0;
        const riskPct = parseFloat(inputRisk.value) || 0;
        const stopPips = parseFloat(inputStop.value) || 1;

        const maxRiskAmount = balance * (riskPct / 100);
        const lotSize = maxRiskAmount / (stopPips * 10);

        if (resRiskAmt) resRiskAmt.textContent = `$${maxRiskAmount.toFixed(2)}`;
        if (resLotSize) resLotSize.textContent = `${lotSize.toFixed(2)} Lots`;
    }

    if (inputBalance && inputRisk && inputStop) {
        [inputBalance, inputRisk, inputStop].forEach(inp => inp.addEventListener('input', calculateRisk));
        calculateRisk();
    }

    function openModal(e) {
        if (e) e.preventDefault();
        if (modal) modal.classList.add('active');
    }

    function closeModal() {
        if (modal) modal.classList.remove('active');
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (footerCalcLink) footerCalcLink.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
}

/* ==========================================
   7. CONTACT FORM & TOAST NOTIFICATIONS
   ========================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value;

            showToast(`Thank you, ${name || 'Trader'}! Your inquiry has been dispatched to XE Sniper Admin.`, 'success');
            form.reset();
        });
    }
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i data-lucide="check-circle-2" class="emerald-text"></i> <span>${message}</span>`;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}

/* ==========================================
   8. LIVE MARKET TICKER SIMULATOR
   ========================================== */
function initTickerUpdates() {
    const tickerContent = document.getElementById('ticker-content');
    if (!tickerContent) return;

    setInterval(() => {
        const prices = tickerContent.querySelectorAll('.price');
        prices.forEach(priceEl => {
            if (Math.random() > 0.6) {
                let currentVal = parseFloat(priceEl.textContent.replace(/[^0-9.]/g, ''));
                if (!isNaN(currentVal)) {
                    const delta = (Math.random() - 0.48) * (currentVal * 0.0008);
                    const newVal = currentVal + delta;
                    priceEl.textContent = priceEl.textContent.startsWith('$') ? `$${newVal.toFixed(2)}` : newVal.toFixed(4);

                    priceEl.style.color = delta >= 0 ? '#2ECC71' : '#E74C3C';
                    setTimeout(() => priceEl.style.color = '', 800);
                }
            }
        });
    }, 2500);
}

/* ==========================================
   9. MOBILE MENU TOGGLE
   ========================================== */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-toggle-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (toggleBtn && mobileMenu) {
        toggleBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
    }
}