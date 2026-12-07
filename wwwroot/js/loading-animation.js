// Loading Animation Functions

let currentSpinnerStyle = 1; // Default spinner style

/**
 * Show loading animation with customizable spinner
 * @param {string} message - Message to display (default: 'Processing...')
 * @param {number} spinnerType - Type of spinner: 1, 2, 3, or 4 (default: 1)
 * @param {string} subtext - Sub-text to display (default: 'Please wait')
 */
function showLoadingAnimation(message = 'Processing...', spinnerType = 1, subtext = 'Please wait') {
    currentSpinnerStyle = spinnerType;

    // Create overlay if not exists
    let overlay = document.getElementById('loadingOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'loadingOverlay';
        overlay.className = 'loading-overlay';
        overlay.innerHTML = getLoadingHTML();
        document.body.appendChild(overlay);
    }

    // Update text
    const textElement = document.getElementById('loadingText');
    const subtextElement = document.getElementById('loadingSubtext');
    if (textElement) {
        textElement.textContent = message;
    }
    if (subtextElement) {
        subtextElement.textContent = subtext;
    }

    // Show correct spinner
    updateSpinner(spinnerType);

    // Show overlay
    overlay.classList.add('show');
}

/**
 * Hide loading animation
 */
function hideLoadingAnimation() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.remove('show');
        // Remove overlay after animation
        setTimeout(() => {
            overlay.remove();
        }, 300);
    }
}

/**
 * Show loading animation and auto-hide after delay
 */
function showLoadingAnimationAutoHide(message = 'Processing...', delay = 2000, spinnerType = 1, subtext = 'Please wait') {
    showLoadingAnimation(message, spinnerType, subtext);
    setTimeout(() => {
        hideLoadingAnimation();
    }, delay);
}

/**
 * Update spinner type
 */
function updateSpinner(spinnerType) {
    // Hide all spinners
    for (let i = 1; i <= 4; i++) {
        const spinner = document.getElementById('spinner' + i);
        if (spinner) {
            spinner.classList.remove('show');
        }
    }

    // Show selected spinner
    const selectedSpinner = document.getElementById('spinner' + spinnerType);
    if (selectedSpinner) {
        selectedSpinner.classList.add('show');
    }
}

/**
 * Generate loading HTML
 */
function getLoadingHTML() {
    return `
        <div class="loading-container">
            <div class="spinner spinner-1 show" id="spinner1">
                <!-- Rotating circle spinner -->
            </div>

            <div class="spinner spinner-2" id="spinner2">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>

            <div class="spinner spinner-3" id="spinner3">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
            </div>

            <div class="spinner spinner-4" id="spinner4">
                <!-- Double circle spinner -->
            </div>

            <div class="spinner spinner-checkmark" id="spinnerCheckmark">
                <div class="checkmark-circle">
                    <svg viewBox="0 0 50 50">
                        <polyline points="12 24 21 33 38 16"></polyline>
                    </svg>
                </div>
            </div>

            <div class="loading-text" id="loadingText">Processing...</div>
            <div class="loading-subtext" id="loadingSubtext">Please wait</div>
        </div>
    `;
}

/**
 * Handle form submission with loading animation
 */
function handleFormSubmit(event, message = 'Processing...', spinnerType = 1, subtext = 'Please wait') {
    // Don't prevent default - let form submit
    // Just show loading animation
    showLoadingAnimation(message, spinnerType, subtext);
}

/**
 * Handle registration form submission
 */
document.addEventListener('DOMContentLoaded', function() {
    // Handle registration form
    const registerForm = document.querySelector('form[action*="Register"]') || document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            // Disable form submission to prevent double submit
            if (this.dataset.submitted) {
                e.preventDefault();
                return;
            }

            this.dataset.submitted = 'true';
            showLoadingAnimation('Creating your account...', 1, 'Setting up your profile');
        });
    }

    // Handle login form
    const loginForm = document.querySelector('form[action*="Login"]') || document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            // Disable form submission to prevent double submit
            if (this.dataset.submitted) {
                e.preventDefault();
                return;
            }

            this.dataset.submitted = 'true';
            showLoadingAnimation('Signing you in...', 2, 'Verifying credentials');
        });
    }
});

/**
 * Optional: Close loading on Escape key
 */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        hideLoadingAnimation();
    }
});

/**
 * Optional: Fallback - hide loading if page hasn't loaded in 10 seconds
 * (indicates network issue or error)
 */
let loadingTimeout;
function resetLoadingTimeout() {
    clearTimeout(loadingTimeout);
    loadingTimeout = setTimeout(() => {
        hideLoadingAnimation();
        console.warn('Request timeout - loading animation auto-closed');
    }, 10000);
}

// Hook into page visibility to reset timeout
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        resetLoadingTimeout();
    }
});
