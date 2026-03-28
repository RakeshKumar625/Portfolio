document.addEventListener('DOMContentLoaded', () => {
    initNeuralNet();
    initParticlePipeline();
    init3DParallax();
    spawnDriftingObjects();
    animateAnalytics();
    revealAnimations();
    initProjectFilters();
    initScrollObserver();
    initLabObserver();
    initCustomCursor();
});

// 1. Neural Network Visualization
function initNeuralNet() {
    const canvas = document.getElementById('neural-net-viz');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let nodes = [];
    const count = 12;

    function resize() {
        if (!canvas.parentElement) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4
        }));
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(0, 210, 255, 0.1)';
        ctx.fillStyle = 'rgba(0, 210, 255, 0.8)';

        nodes.forEach((n, i) => {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
            if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

            ctx.beginPath();
            ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < nodes.length; j++) {
                const dist = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
                if (dist < 50) {
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.lineWidth = 1 - dist / 50;
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(animate);
    }

    resize();
    animate();
    window.addEventListener('resize', resize);
}

// 2. Particle Pipeline (Background Data Flow)
function initParticlePipeline() {
    const canvas = document.getElementById('particle-pipeline');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 10;
            this.speed = Math.random() * 1 + 0.5;
            this.opacity = Math.random() * 0.5;
            this.size = Math.random() * 2;
        }
        update() {
            this.y -= this.speed;
            if (this.y < -10) this.reset();
        }
        draw() {
            ctx.fillStyle = `rgba(0, 210, 255, ${this.opacity})`;
            ctx.fillRect(this.x, this.y, this.size, this.size);
        }
    }

    particles = Array.from({ length: 100 }, () => new Particle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    resize();
    animate();
    window.addEventListener('resize', resize);
}

// 3. 3D Parallax Interaction
function init3DParallax() {
    const scene = document.querySelector('.scene-3d');
    if (!scene) return;
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX - window.innerWidth / 2) / 50;
        const y = (e.clientY - window.innerHeight / 2) / 50;
        scene.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });
}

// 4. Drifting Objects (Shards/Droplets)
function spawnDriftingObjects() {
    const container = document.getElementById('drift-container');
    if (!container) return;
    const count = 15;

    for (let i = 0; i < count; i++) {
        const isShard = Math.random() > 0.5;
        const el = document.createElement('div');
        el.className = isShard ? 'shard' : 'droplet';

        const size = Math.random() * 15 + 5;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;

        el.style.setProperty('--sx', `${Math.random() * 100 - 50}vw`);
        el.style.setProperty('--sy', `${Math.random() * 100 - 50}vh`);
        el.style.setProperty('--ex', `${Math.random() * 100 - 50}vw`);
        el.style.setProperty('--ey', `${Math.random() * 100 - 50}vh`);
        el.style.setProperty('--speed', `${Math.random() * 20 + 20}s`);

        container.appendChild(el);
    }
}

// 5. Analytics Animation
function animateAnalytics() {
    const bars = document.querySelectorAll('.bar');
    setInterval(() => {
        bars.forEach(bar => {
            const h = Math.random() * 60 + 20;
            bar.style.height = `${h}%`;
            bar.style.transition = 'height 1.5s ease-in-out';
        });
    }, 2000);
}

// 6. Reveal Animations
function revealAnimations() {
    const els = [
        '.logo', 'nav', '.badge', '.hero-title', '.hero-subtitle', '.hero-actions', '.workstation-main', '.system-core'
    ];

    els.forEach((selector, i) => {
        const el = document.querySelector(selector);
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = selector === '.workstation-main' ? 'scale(0.9) translateZ(-100px)' : 'translateY(30px)';
        el.style.transition = 'all 1.5s cubic-bezier(0.16, 1, 0.3, 1)';

        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = selector === '.workstation-main' ? 'scale(1) translateZ(0)' : 'translateY(0)';
        }, 300 + i * 150);
    });
}

// 7. Project Filtering Logic
function initProjectFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            cards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 600);
                }
            });
        });
    });
}

// 8. Scroll Observer for Project Cards
function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project-card').forEach(card => {
        observer.observe(card);
    });
}

// 9. Scroll Observer for Technical Lab (Skills)
function initLabObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.skill-item').forEach(item => {
        observer.observe(item);
    });
}

// 10. Custom Magnetic Cursor
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    setInterval(() => {
        posX += (mouseX - posX) / 6;
        posY += (mouseY - posY) / 6;
        cursor.style.left = `${posX - 10}px`;
        cursor.style.top = `${posY - 10}px`;
    }, 10);

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const interactives = document.querySelectorAll('a, button, .project-card, .filter-btn');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}
