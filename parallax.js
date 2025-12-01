// Parallax Scroll Effect Handler
document.addEventListener('DOMContentLoaded', function() {
  const sections = document.querySelectorAll('.parallax-section');

  // Initialize first section as visible
  if (sections.length > 0) {
    sections[0].classList.add('active');
  }

  // Scroll event handler with throttling for performance
  let isScrolling = false;

  window.addEventListener('scroll', function() {
    if (!isScrolling) {
      window.requestAnimationFrame(function() {
        handleScroll();
        isScrolling = false;
      });
      isScrolling = true;
    }
  });

  function handleScroll() {
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionMiddle = sectionTop + (section.offsetHeight / 2);

      // Calculate distance from center for scale effect
      const distanceFromCenter = Math.abs(scrollPosition - sectionMiddle);
      const maxDistance = window.innerHeight;

      // Create a "sweet spot" zone in the center where scale is always max
      const sweetSpotRange = window.innerHeight * 0.15; // 15% of viewport height as sweet spot

      let scale, opacity, zIndex;

      if (distanceFromCenter <= sweetSpotRange) {
        // In the sweet spot - always maximum size
        scale = 1.2;
        opacity = 1;
        zIndex = 100;
      } else {
        // Outside sweet spot - calculate based on distance
        const adjustedDistance = distanceFromCenter - sweetSpotRange;
        const adjustedMaxDistance = maxDistance - sweetSpotRange;

        // Calculate scale: closer to center = larger scale (0.3 to 1.2)
        scale = 1.2 - (adjustedDistance / adjustedMaxDistance) * 0.9;
        scale = Math.max(0.3, Math.min(1.2, scale));

        // Calculate opacity: closer to center = more opaque
        opacity = 1 - (adjustedDistance / adjustedMaxDistance) * 0.8;
        opacity = Math.max(0, Math.min(1, opacity));

        // Calculate z-index based on distance (closer = higher)
        zIndex = Math.floor(100 - (adjustedDistance / adjustedMaxDistance) * 50);
      }

      const contentLayer = section.querySelector('.content-layer');

      // Check if section is in viewport
      if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
        section.classList.add('active');
        section.classList.remove('fade-out');

        // Apply scale and opacity based on distance from center
        if (contentLayer) {
          contentLayer.style.transform = `scale(${scale})`;
          contentLayer.style.opacity = opacity;
          section.style.zIndex = zIndex;
        }
      }
      // Fade out sections that are above the viewport
      else if (scrollPosition > sectionBottom) {
        section.classList.add('fade-out');
        section.classList.remove('active');

        if (contentLayer) {
          contentLayer.style.transform = 'scale(0.5)';
          contentLayer.style.opacity = '0.2';
          section.style.zIndex = '10';
        }
      }
      // Hide sections that are below the viewport
      else {
        section.classList.remove('active', 'fade-out');

        if (contentLayer) {
          contentLayer.style.transform = 'scale(0.4)';
          contentLayer.style.opacity = '0';
          section.style.zIndex = '10';
        }
      }
    });
  }

  // Optional: Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    });
  });

  // Initial check on load
  handleScroll();
});

// Optional: Add parallax movement to background
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const background = document.querySelector('.parallax-background');

  if (background) {
    // Subtle parallax effect on background
    background.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});