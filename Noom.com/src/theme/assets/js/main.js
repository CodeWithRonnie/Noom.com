// Main JavaScript file for the Noom theme

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Add any interactive functionality here
  console.log('Noom theme JavaScript loaded');
  
  // Example: Mobile menu toggle
  const mobileMenuButton = document.querySelector('[data-mobile-menu-button]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true' || false;
      this.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
    });
  }
});
