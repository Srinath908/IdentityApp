// Logout Animation Handler

function showLogoutAnimation() {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'logout-overlay show';

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'logout-modal';

    // Create SVG checkmark
    const checkmarkSvg = `
        <div class="logout-checkmark">
            <svg viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="25" fill="none" stroke="#28a745" stroke-width="2"/>
                <polyline points="13 26 21 34 39 16" fill="none" stroke="#28a745" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
    `;

    // Create text
    const text = document.createElement('p');
    text.className = 'logout-text';
    text.style.fontSize = '18px';
    text.style.marginBottom = '0';
    text.style.color = '#333';
    text.style.fontWeight = '500';
    text.textContent = 'Logging out...';

    modal.innerHTML = checkmarkSvg;
    modal.appendChild(text);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Show logout message after animation
    setTimeout(() => {
        text.textContent = 'You have been logged out';
        text.style.color = '#28a745';
    }, 1200);

    // Show toast notification
    setTimeout(() => {
        showLogoutToast();
    }, 2000);

    // Redirect after animation
    setTimeout(() => {
        // Fade out animation
        overlay.style.animation = 'fadeOut 0.5s ease-out forwards';
        modal.style.animation = 'slideOut 0.5s ease-out forwards';

        setTimeout(() => {
            // Find and submit the logout form
            const logoutForm = document.getElementById('logoutForm');
            if (logoutForm) {
                // Prevent default to allow animation to complete
                logoutForm.submit();
            } else {
                // Fallback: redirect directly
                window.location.href = '/';
            }
        }, 500);
    }, 2800);
}

function showLogoutToast() {
    const toast = document.createElement('div');
    toast.className = 'logout-toast';
    toast.textContent = '✓ Logout successful! Redirecting...';
    document.body.appendChild(toast);

    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// Alternative logout animation (Fade out)
function showLogoutAnimationFade() {
    const body = document.body;
    const content = document.querySelector('main') || document.querySelector('.container');

    if (content) {
        content.style.animation = 'fadeOut 0.6s ease-out forwards';
    }

    // Show logout message
    const overlay = document.createElement('div');
    overlay.className = 'logout-overlay show';
    overlay.style.background = 'rgba(0, 0, 0, 0.8)';

    const modal = document.createElement('div');
    modal.className = 'logout-modal';
    modal.innerHTML = `
        <h3 style="color: #28a745; margin-bottom: 15px;">
            <i class="fas fa-check-circle"></i> Logging out
        </h3>
        <p style="color: #666; margin: 0;">See you soon!</p>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    setTimeout(() => {
        const logoutForm = document.getElementById('logoutForm');
        if (logoutForm) {
            logoutForm.submit();
        } else {
            window.location.href = '/';
        }
    }, 1500);
}

// Alternative logout animation (Spinner)
function showLogoutAnimationSpinner() {
    const overlay = document.createElement('div');
    overlay.className = 'logout-overlay show';

    const modal = document.createElement('div');
    modal.className = 'logout-modal';

    modal.innerHTML = `
        <div class="spinner" style="margin: 0 auto 20px;"></div>
        <p class="logout-text" style="margin: 0; color: #333; font-size: 16px;">
            Logging you out securely...
        </p>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    setTimeout(() => {
        modal.innerHTML = `
            <svg class="logout-checkmark" viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="25" fill="none" stroke="#28a745" stroke-width="2"/>
                <polyline points="13 26 21 34 39 16" fill="none" stroke="#28a745" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <p class="logout-text" style="margin: 0; color: #28a745; font-size: 16px;">
                Logged out successfully
            </p>
        `;
    }, 1500);

    setTimeout(() => {
        const logoutForm = document.getElementById('logoutForm');
        if (logoutForm) {
            logoutForm.submit();
        } else {
            window.location.href = '/';
        }
    }, 2800);
}

// Logout with ripple effect
function showLogoutAnimationRipple() {
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.width = '100px';
    ripple.style.height = '100px';
    ripple.style.top = '50%';
    ripple.style.left = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.borderRadius = '50%';
    ripple.style.border = '3px solid #28a745';
    ripple.style.zIndex = '9999';
    ripple.style.animation = 'rippleEffect 1.5s ease-out forwards';

    document.body.appendChild(ripple);

    // Add style for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rippleEffect {
            from {
                width: 100px;
                height: 100px;
                opacity: 1;
            }
            to {
                width: 500px;
                height: 500px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Show logout message
    setTimeout(() => {
        const overlay = document.createElement('div');
        overlay.className = 'logout-overlay show';

        const modal = document.createElement('div');
        modal.className = 'logout-modal';
        modal.innerHTML = `
            <h4 style="color: #28a745; margin-bottom: 15px; margin-top: 0;">
                ✓ Logged Out
            </h4>
            <p style="margin: 0; color: #666;">Redirecting to home page...</p>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        setTimeout(() => {
            const logoutForm = document.getElementById('logoutForm');
            if (logoutForm) {
                logoutForm.submit();
            } else {
                window.location.href = '/';
            }
        }, 1500);
    }, 800);
}

// Make functions available globally
window.showLogoutAnimation = showLogoutAnimation;
window.showLogoutAnimationFade = showLogoutAnimationFade;
window.showLogoutAnimationSpinner = showLogoutAnimationSpinner;
window.showLogoutAnimationRipple = showLogoutAnimationRipple;
