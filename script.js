document.addEventListener('DOMContentLoaded', () => {
    // Bubble Toggle Logic (Phone, Email, Major)
    const bubbleButtons = [
        { btnId: 'phone-btn', bubbleId: 'phone-bubble' },
        { btnId: 'email-btn', bubbleId: 'email-bubble' },
        { btnId: 'major-btn', bubbleId: 'major-bubble' }
    ];

    bubbleButtons.forEach(item => {
        const btn = document.getElementById(item.btnId);
        const bubble = document.getElementById(item.bubbleId);

        if (btn && bubble) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Close all other bubbles first
                bubbleButtons.forEach(other => {
                    if (other.bubbleId !== item.bubbleId) {
                        const otherBubble = document.getElementById(other.bubbleId);
                        if (otherBubble) otherBubble.classList.remove('show');
                    }
                });

                bubble.classList.toggle('show');
            });
        }
    });

    // Hide bubbles when clicking anywhere else
    document.addEventListener('click', (e) => {
        bubbleButtons.forEach(item => {
            const btn = document.getElementById(item.btnId);
            const bubble = document.getElementById(item.bubbleId);
            if (btn && bubble && !btn.contains(e.target) && !bubble.contains(e.target)) {
                bubble.classList.remove('show');
            }
        });
    });

    // Mobile Menu Logic (Fixing the reference from index.html)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Burger icon animation
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Education Cards Scroll Reveal
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.education-card');
    cards.forEach((card, index) => {
        // Set initial state via style if not in CSS
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1) ${index * 0.1}s`;
        
        observer.observe(card);
    });

    // Add a helper class to handle the revealed state
    const style = document.createElement('style');
    style.textContent = `
        .education-card.revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Wink Animation Logic
    const profileImg = document.querySelector('.profile-img');
    const actionButtons = document.querySelectorAll('.action-button');
    
    // Preload wink image for seamless transition
    const preloadedWink = new Image();
    preloadedWink.src = 'profile_wink.png';

    if (profileImg) {
        actionButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Change to wink image
                profileImg.src = 'profile_wink.png';
                
                // Return to original after 600ms
                setTimeout(() => {
                    profileImg.src = 'profile.png';
                }, 600);
            });
        });
    }
});
