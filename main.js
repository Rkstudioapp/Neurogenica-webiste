/**
 * NeuroGenica Official Affiliate Landing Page Scripts
 * - Accessible FAQ Accordion
 * - Supplement Facts Toggle
 * - GA4 Outbound Affiliate Click Tracking
 * - Contact Form Handler (contact.html)
 */

(function () {
  'use strict';

  // 1. Accessible FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const panelId = button.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      // Collapse other items so the page stays compact on mobile
      faqButtons.forEach(function (otherBtn) {
        if (otherBtn !== button) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherId = otherBtn.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) {
            otherPanel.hidden = true;
          }
        }
      });

      button.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // 2. Supplement Facts Label Toggle
  const factsBtn = document.getElementById('toggle-supplement-facts');
  const factsPanel = document.getElementById('supplement-facts-panel');
  if (factsBtn && factsPanel) {
    factsBtn.addEventListener('click', function () {
      const isHidden = factsPanel.hidden;
      factsPanel.hidden = !isHidden;
      factsBtn.setAttribute('aria-expanded', String(isHidden));
      factsBtn.textContent = isHidden
        ? 'Hide Supplement Facts Label'
        : 'View Full Supplement Facts Label';
    });
  }

  // 3. GA4 Outbound Affiliate CTA Tracking
  const affiliateLinks = document.querySelectorAll('a[href*="aff_id=4695"]');
  affiliateLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (typeof window.gtag === 'function') {
        const label = link.getAttribute('data-cta-location') || link.textContent.trim();
        window.gtag('event', 'affiliate_cta_click', {
          event_category: 'outbound_affiliate',
          event_label: label
        });
      }
    });
  });

  // 4. Static Contact Form Handling (contact.html)
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      contactStatus.hidden = false;
      contactForm.reset();
    });
  }
})();
