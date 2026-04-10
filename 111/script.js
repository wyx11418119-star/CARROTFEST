document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once animation is triggered
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // 3. Form Submission Handling (Mock)
    const registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = registerForm.querySelector('input[type="email"]').value;
            
            // Show a nice feedback without page reload
            const card = registerForm.parentElement;
            const originalContent = card.innerHTML;
            
            card.style.opacity = '0';
            setTimeout(() => {
                card.innerHTML = `
                    <div class="success-message">
                        <div style="font-size: 4rem; margin-bottom: 20px;">🎉</div>
                        <h2>註冊成功！</h2>
                        <p>報名確認信已寄送至：<strong>${email}</strong></p>
                        <p>期待在節慶現場與您見面！</p>
                        <button class="btn btn-primary" style="margin-top: 20px;" onclick="location.reload()">回首頁</button>
                    </div>
                `;
                card.style.opacity = '1';
                card.style.transition = 'opacity 0.5s ease';
            }, 500);
        });
    }

    // 4. Mobile Menu Toggle (Simplified)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    // For a real premium feel, we could add a mobile overlay
    // But keeping it vanilla and clean for now
});
