// Function to switch between main pages
function switchPage(activePageId) {
    const pages = document.querySelectorAll('.page, .gift-page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    const activePage = document.getElementById(activePageId);
    if (activePage) {
        activePage.classList.add('active');
    }
}

// 1. Open Envelope -> Show Reveal Page
function openEnvelope() {
    // You can add a slight delay or animation here for the "opening" effect if desired
    switchPage('page-reveal');
}

// 2. Click Present/Go Back -> Show Gift Selection Menu
function goToGifts() {
    switchPage('page-gifts');
}

// 3. Select Gift -> Show Specific Gift Page
function showGift(giftType) {
    // Hide the gift selection menu
    document.getElementById('page-gifts').classList.remove('active');
    
    // Show the selected gift page
    switchPage(`gift-${giftType}`);
}

// Initialize the first page on load
document.addEventListener('DOMContentLoaded', () => {
    switchPage('page-envelope');
});