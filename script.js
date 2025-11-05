// Default coin images
const DEFAULT_FRONT_IMAGE = 'front-key.png';
const DEFAULT_BACK_IMAGE = 'back-key.png';

// Current coin images (may be custom or default)
let currentFrontImage = DEFAULT_FRONT_IMAGE;
let currentBackImage = DEFAULT_BACK_IMAGE;

// DOM elements cache
const elements = {
    coin: null,
    coinImage: null,
    flipButton: null,
    toggleButton: null,
    customSection: null,
    frontInput: null,
    backInput: null,
    frontPreview: null,
    backPreview: null,
    resetButton: null
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    loadCustomImages();
    attachEventListeners();
});

// Cache DOM elements for better performance
const initializeElements = () => {
    elements.coin = document.getElementById('coin');
    elements.coinImage = document.getElementById('coinImage');
    elements.flipButton = document.querySelector('.flip-button');
    elements.toggleButton = document.getElementById('toggleCustom');
    elements.customSection = document.getElementById('customSection');
    elements.frontInput = document.getElementById('frontImageInput');
    elements.backInput = document.getElementById('backImageInput');
    elements.frontPreview = document.getElementById('frontPreview');
    elements.backPreview = document.getElementById('backPreview');
    elements.resetButton = document.querySelector('.reset-button');
};

// Attach all event listeners
const attachEventListeners = () => {
    elements.coin?.addEventListener('click', flipCoin);
    elements.flipButton?.addEventListener('click', flipCoin);
    elements.toggleButton?.addEventListener('click', toggleCustomSection);
    elements.frontInput?.addEventListener('change', handleFrontImageUpload);
    elements.backInput?.addEventListener('change', handleBackImageUpload);
    elements.resetButton?.addEventListener('click', resetToDefault);
};

// Toggle custom section visibility
const toggleCustomSection = () => {
    const { customSection, toggleButton } = elements;
    if (!customSection || !toggleButton) return;

    customSection.classList.toggle('collapsed');
    const isCollapsed = customSection.classList.contains('collapsed');
    toggleButton.textContent = isCollapsed ? 'Show Custom Coin Options' : 'Hide Custom Coin Options';
    toggleButton.setAttribute('aria-expanded', !isCollapsed);
};

// Load custom images from localStorage
const loadCustomImages = () => {
    const savedFrontImage = localStorage.getItem('customFrontImage');
    const savedBackImage = localStorage.getItem('customBackImage');

    if (savedFrontImage) {
        currentFrontImage = savedFrontImage;
        updatePreview(elements.frontPreview, savedFrontImage);
    }

    if (savedBackImage) {
        currentBackImage = savedBackImage;
        updatePreview(elements.backPreview, savedBackImage);
    }

    // Update the coin image to show the current front image
    if (elements.coinImage) {
        elements.coinImage.src = currentFrontImage;
    }
};

// Handle front image upload
const handleFrontImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file?.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = e.target.result;
        currentFrontImage = imageData;
        localStorage.setItem('customFrontImage', imageData);

        updatePreview(elements.frontPreview, imageData);

        if (elements.coinImage) {
            elements.coinImage.src = currentFrontImage;
        }
    };
    reader.readAsDataURL(file);
};

// Handle back image upload
const handleBackImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file?.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = e.target.result;
        currentBackImage = imageData;
        localStorage.setItem('customBackImage', imageData);

        updatePreview(elements.backPreview, imageData);
    };
    reader.readAsDataURL(file);
};

// Update preview image
const updatePreview = (previewElement, imageSrc) => {
    if (!previewElement) return;

    previewElement.src = imageSrc;
    previewElement.style.display = 'block';
};

// Reset to default images
const resetToDefault = () => {
    // Clear localStorage
    localStorage.removeItem('customFrontImage');
    localStorage.removeItem('customBackImage');

    // Reset current images to default
    currentFrontImage = DEFAULT_FRONT_IMAGE;
    currentBackImage = DEFAULT_BACK_IMAGE;

    // Clear file inputs
    if (elements.frontInput) elements.frontInput.value = '';
    if (elements.backInput) elements.backInput.value = '';

    // Clear previews
    if (elements.frontPreview) {
        elements.frontPreview.src = '';
        elements.frontPreview.style.display = 'none';
    }
    if (elements.backPreview) {
        elements.backPreview.src = '';
        elements.backPreview.style.display = 'none';
    }

    // Update coin image
    if (elements.coinImage) {
        elements.coinImage.src = currentFrontImage;
    }
};

// Flip coin animation
const flipCoin = () => {
    const { coin, coinImage } = elements;
    if (!coin || !coinImage) return;

    // Remove any existing animation
    coin.classList.remove('flipping');

    // Random flip duration between 0.5 and 1 second
    const flipDuration = Math.random() * 0.5 + 0.5;

    // Set the animation duration
    coin.style.animationDuration = `${flipDuration}s`;

    // Start flipping animation
    setTimeout(() => {
        coin.classList.add('flipping');
    }, 10);

    // Switch images during flip
    let isShowingFront = true;
    const flipInterval = setInterval(() => {
        coinImage.src = isShowingFront ? currentBackImage : currentFrontImage;
        isShowingFront = !isShowingFront;
    }, 150); // Switch every 150ms for visual effect

    // Stop switching and determine final result after animation
    setTimeout(() => {
        clearInterval(flipInterval);

        // Random final result (50/50 chance)
        const finalResult = Math.random() < 0.5;

        coinImage.src = finalResult ? currentFrontImage : currentBackImage;
        console.log(`Result: ${finalResult ? 'Front' : 'Back'}`);

        // Remove animation class
        coin.classList.remove('flipping');
    }, flipDuration * 1000);
};
