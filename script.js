// Theme Management
let currentTheme = localStorage.getItem('selectedTheme') || 'soothing';
let particlesInstance = null;
let particlesInitializing = false;
const themes = ['soothing', 'galaxy', 'aurora', 'dawn', 'polysleek', 'paperbold', 'minceraft', 'bean-soup'];
let currentThemeIndex = themes.indexOf(currentTheme);

// Swipe detection variables
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

// Load saved theme on page load
document.addEventListener('DOMContentLoaded', () => {
    changeTheme(currentTheme, false);
    initializeEasterEgg();
    initializeSwipeDetection();
});

// Toggle theme menu visibility
function toggleThemeMenu() {
    const menu = document.getElementById('themeMenu');
    menu.classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const themeSwitcher = document.querySelector('.theme-switcher');
    const menu = document.getElementById('themeMenu');
    
    if (!themeSwitcher.contains(e.target)) {
        menu.classList.remove('active');
    }
});

// Change theme function
function changeTheme(themeName, savePreference = true) {
    const themeStyle = document.getElementById('theme-style');
    const themeAnimations = document.getElementById('theme-animations');
    const themeBrands = document.getElementById('theme-brands');
    const themeShare = document.getElementById('theme-share');
    
    // Update stylesheet paths
    themeStyle.href = `themes/${themeName}/skeleton-auto.css`;
    themeAnimations.href = `themes/${themeName}/animations.css`;
    themeBrands.href = `themes/${themeName}/brands.css`;
    themeShare.href = `themes/${themeName}/share.button.css`;
    
    // Update current theme tracking
    currentTheme = themeName;
    currentThemeIndex = themes.indexOf(themeName);
    
    // Save preference to localStorage
    if (savePreference) {
        localStorage.setItem('selectedTheme', themeName);
    }
    
    // Close the menu
    document.getElementById('themeMenu').classList.remove('active');
    
    // Add a subtle animation effect
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
        
        // Handle PolySleek special setup after fade in
        if (themeName === 'polysleek') {
            loadPolySleekAnimation();
        } else {
            // Clean up PolySleek resources if switching away
            cleanupPolySleek();
        }
    }, 50);
}

// Navigate to next theme (circular)
function nextTheme() {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    changeTheme(themes[currentThemeIndex], true);
}

// Navigate to previous theme (circular)
function previousTheme() {
    currentThemeIndex = (currentThemeIndex - 1 + themes.length) % themes.length;
    changeTheme(themes[currentThemeIndex], true);
}

// Initialize Easter Egg
function initializeEasterEgg() {
    // Create easter egg element
    const easterEgg = document.createElement('div');
    easterEgg.className = 'easter-egg';
    easterEgg.innerHTML = `
        <div class="egg-whole"></div>
        <div class="egg-half egg-top"></div>
        <div class="egg-half egg-bottom"></div>
    `;
    
    // Random position: left, center, or right
    setRandomEggPosition(easterEgg);
    
    // Append to container instead of body
    const container = document.querySelector('.container');
    if (container) {
        container.appendChild(easterEgg);
    } else {
        document.body.appendChild(easterEgg);
    }
    
    // Click handler
    easterEgg.addEventListener('click', () => {
        if (easterEgg.classList.contains('cracking')) return; // Prevent multiple clicks
        
        // Add cracking animation
        easterEgg.classList.add('cracking');
        
        // After crack animation, switch theme
        setTimeout(() => {
            // Pick a random theme different from current
            let randomTheme;
            do {
                randomTheme = themes[Math.floor(Math.random() * themes.length)];
            } while (randomTheme === currentTheme && themes.length > 1);
            
            changeTheme(randomTheme, true);
            
            // Change egg position after theme change
            setTimeout(() => {
                easterEgg.classList.remove('cracking');
                setRandomEggPosition(easterEgg);
            }, 500);
        }, 600);
    });
}

// Set random position for egg
function setRandomEggPosition(easterEgg) {
    const positions = ['left', 'center', 'right'];
    const randomPosition = positions[Math.floor(Math.random() * positions.length)];
    
    // Remove all position classes
    easterEgg.classList.remove('position-left', 'position-center', 'position-right');
    
    // Add new random position
    easterEgg.classList.add(`position-${randomPosition}`);
}

// Initialize Swipe Detection
function initializeSwipeDetection() {
    const container = document.querySelector('.container');
    
    // Touch events
    container.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    container.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });
    
    // Mouse events for desktop
    let mouseDown = false;
    container.addEventListener('mousedown', (e) => {
        mouseDown = true;
        touchStartX = e.screenX;
        touchStartY = e.screenY;
    });
    
    container.addEventListener('mouseup', (e) => {
        if (mouseDown) {
            touchEndX = e.screenX;
            touchEndY = e.screenY;
            handleSwipe();
            mouseDown = false;
        }
    });
    
    container.addEventListener('mouseleave', () => {
        mouseDown = false;
    });
}

// Handle swipe gesture
function handleSwipe() {
    const swipeThreshold = 50; // Minimum distance for a swipe
    const swipeDistanceX = touchEndX - touchStartX;
    const swipeDistanceY = Math.abs(touchEndY - touchStartY);
    
    // Only trigger if horizontal swipe is dominant
    if (Math.abs(swipeDistanceX) > swipeThreshold && swipeDistanceY < 100) {
        if (swipeDistanceX > 0) {
            // Swipe right - previous theme
            previousTheme();
        } else {
            // Swipe left - next theme
            nextTheme();
        }
    }
}

// Load PolySleek particle animation
function loadPolySleekAnimation() {
    console.log('loadPolySleekAnimation called');
    
    // Load jQuery if not already loaded
    if (typeof jQuery === 'undefined') {
        console.log('Loading jQuery...');
        const jqueryScript = document.createElement('script');
        jqueryScript.src = 'themes/polysleek/jquery.min.js';
        jqueryScript.onload = () => {
            console.log('jQuery loaded');
            loadParticles();
        };
        document.head.appendChild(jqueryScript);
    } else {
        console.log('jQuery already loaded');
        loadParticles();
    }
}

function loadParticles() {
    console.log('loadParticles called');
    
    // If particles are already running, don't reinitialize
    if (particlesInstance && !particlesInitializing) {
        console.log('Particles already running, skipping init');
        return;
    }
    
    // Load Particles.js if not already loaded
    if (typeof Particles === 'undefined') {
        console.log('Loading Particles.js...');
        const particlesScript = document.createElement('script');
        particlesScript.src = 'themes/polysleek/particles.min.js';
        particlesScript.onload = () => {
            console.log('Particles.js loaded');
            initializeParticles();
        };
        document.head.appendChild(particlesScript);
    } else {
        console.log('Particles.js already loaded');
        // Only initialize if not already initializing
        if (!particlesInitializing) {
            initializeParticles();
        } else {
            console.log('Skipping init - already initializing');
        }
    }
}

function initializeParticles() {
    // Prevent multiple simultaneous initializations
    if (particlesInitializing) {
        console.log('Particles already initializing, skipping...');
        return;
    }
    
    particlesInitializing = true;
    console.log('Starting particle initialization...');
    
    // Clean up existing instance
    if (particlesInstance) {
        try {
            particlesInstance.destroy();
        } catch (e) {
            console.log('Cleanup error:', e);
        }
        particlesInstance = null;
    }
    
    // Load extra CSS for PolySleek
    if (!document.getElementById('polysleek-extra')) {
        const extraLink = document.createElement('link');
        extraLink.id = 'polysleek-extra';
        extraLink.rel = 'stylesheet';
        extraLink.href = 'themes/polysleek/polysleek-extra.css';
        document.head.appendChild(extraLink);
    }
    
    // Make sure Particles is available
    if (typeof Particles === 'undefined') {
        console.error('Particles.js not loaded');
        particlesInitializing = false;
        return;
    }
    
    // Wait longer for theme transition and DOM to be ready
    setTimeout(() => {
        // Debug: check all elements
        console.log('All canvases:', document.querySelectorAll('canvas'));
        console.log('All .background:', document.querySelectorAll('.background'));
        console.log('Body children:', document.body.children);
        
        // Check if canvas exists right before init
        const canvas = document.querySelector('canvas.background');
        console.log('Canvas check:', canvas);
        
        if (!canvas) {
            console.error('Canvas element not found');
            particlesInitializing = false;
            return;
        }
        
        try {
            particlesInstance = Particles.init({
                selector: '.background',
                color: ['#03dac6', '#ff0266', '#000000'],
                connectParticles: true,
                maxParticles: 80,
                responsive: [
                    {
                        breakpoint: 768,
                        options: {
                            color: ['#faebd7', '#03dac6', '#ff0266'],
                            maxParticles: 43,
                            connectParticles: false
                        }
                    }
                ]
            });
            console.log('Particles initialized successfully');
        } catch (error) {
            console.error('Error initializing particles:', error);
        }
        particlesInitializing = false;
    }, 600); // Increased from 300 to 600ms to wait for theme CSS to load
}

function cleanupPolySleek() {
    // Destroy particles instance
    if (particlesInstance) {
        try {
            // Save canvas reference before destroy (particles.destroy removes it)
            const canvas = document.querySelector('.background');
            const canvasParent = canvas ? canvas.parentNode : document.body;
            const canvasNextSibling = canvas ? canvas.nextSibling : null;
            
            particlesInstance.destroy();
            particlesInstance = null;
            
            // Recreate canvas element after destroy removes it
            setTimeout(() => {
                if (!document.querySelector('.background')) {
                    const newCanvas = document.createElement('canvas');
                    newCanvas.className = 'background';
                    
                    // Insert it back in the same position
                    if (canvasNextSibling && canvasNextSibling.parentNode) {
                        canvasParent.insertBefore(newCanvas, canvasNextSibling);
                    } else {
                        canvasParent.insertBefore(newCanvas, canvasParent.firstChild);
                    }
                    console.log('Canvas recreated');
                }
            }, 10);
        } catch (e) {
            console.log('Cleanup error:', e);
        }
    }
    
    // Remove extra CSS
    const extraLink = document.getElementById('polysleek-extra');
    if (extraLink) {
        extraLink.remove();
    }
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all link buttons
document.querySelectorAll('.link-button').forEach(button => {
    observer.observe(button);
});

// Add fadeInUp animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
