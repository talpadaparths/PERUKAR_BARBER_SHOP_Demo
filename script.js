/**
 * Perukar Barber Shop – Complete Interactive JavaScript
 * Barber Shop Website Demo
 *
 * BUTTON FUNCTION MAP:
 * ─────────────────────────────────────────────────────────────────
 * #menu-toggle            → Opens fullscreen navigation overlay
 * #close-btn              → Closes fullscreen navigation overlay
 * nav links (a[href^="#"]) → Smooth-scrolls to section + closes menu
 * .btn (BOOK APPOINTMENT) → Smooth-scrolls to #appointment section
 * .portfolio-btn (×4)     → Opens lightbox with that image
 * #lightbox-close         → Closes lightbox
 * #lightbox-prev          → Previous image in lightbox gallery
 * #lightbox-next          → Next image in lightbox gallery
 * #lightbox-backdrop      → Clicks outside lightbox to close it
 * .blog-read-more (×3)    → Opens blog reader modal with full post
 * #blog-modal-close       → Closes blog modal
 * #blog-modal-backdrop    → Clicks outside blog modal to close it
 * #blog-modal-cta         → Closes modal + scrolls to #appointment
 * #submit-btn             → Validates & submits booking form
 * #subscribeForm button   → Validates & submits newsletter email
 * #back-to-top            → Smooth-scrolls to top of page
 * ─────────────────────────────────────────────────────────────────
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ──────────────────────────────────────────────────────────
       UTILITY: Set current year in footer
    ────────────────────────────────────────────────────────── */
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ──────────────────────────────────────────────────────────
       UTILITY: Generic modal open/close helper
    ────────────────────────────────────────────────────────── */
    const openModal = (modal) => {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };
    const closeModal = (modal, returnFocusEl) => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (returnFocusEl) returnFocusEl.focus();
    };

    /* ════════════════════════════════════════════════════════════
       1. NAVBAR – solid background on scroll
    ════════════════════════════════════════════════════════════ */
    const navbar    = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (navbar)    navbar.classList.toggle('scrolled', window.scrollY > 60);
        if (backToTop) backToTop.classList.toggle('visible',  window.scrollY > 400);
    }, { passive: true });

    /* ════════════════════════════════════════════════════════════
       2. BACK TO TOP BUTTON
       → Smooth-scrolls to the very top of the page
    ════════════════════════════════════════════════════════════ */
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ════════════════════════════════════════════════════════════
       3. FULLSCREEN NAVIGATION MENU
       → menu-toggle  : opens the overlay
       → close-btn    : closes the overlay
       → nav links    : smooth-scroll + auto-close
       → Escape key   : closes the overlay
    ════════════════════════════════════════════════════════════ */
    const menuToggle     = document.getElementById('menu-toggle');
    const fullscreenMenu = document.getElementById('fullscreen-menu');
    const closeBtn       = document.getElementById('close-btn');

    if (menuToggle && fullscreenMenu && closeBtn) {
        const openNav = () => {
            fullscreenMenu.classList.add('active');
            fullscreenMenu.setAttribute('aria-hidden', 'false');
            menuToggle.setAttribute('aria-expanded', 'true');
            menuToggle.setAttribute('aria-label', 'Close navigation menu');
            document.body.style.overflow = 'hidden';
            setTimeout(() => closeBtn.focus(), 50);
        };
        const closeNav = () => {
            fullscreenMenu.classList.remove('active');
            fullscreenMenu.setAttribute('aria-hidden', 'true');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation menu');
            document.body.style.overflow = '';
            menuToggle.focus();
        };

        menuToggle.addEventListener('click', openNav);
        closeBtn.addEventListener('click', closeNav);

        // Each nav link: smooth-scroll handled by CSS + auto-close menu
        fullscreenMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeNav);
        });

        // Escape key closes the menu
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && fullscreenMenu.classList.contains('active')) closeNav();
        });
    }

    /* ════════════════════════════════════════════════════════════
       4. PORTFOLIO LIGHTBOX
       → .portfolio-btn   : opens lightbox for that image
       → #lightbox-prev   : shows previous portfolio image
       → #lightbox-next   : shows next portfolio image
       → #lightbox-close  : closes lightbox
       → backdrop click   : closes lightbox
       → Escape key       : closes lightbox
       → Arrow keys       : navigate prev/next
    ════════════════════════════════════════════════════════════ */
    const lightbox         = document.getElementById('lightbox');
    const lightboxImg      = document.getElementById('lightbox-img');
    const lightboxCaption  = document.getElementById('lightbox-caption');
    const lightboxClose    = document.getElementById('lightbox-close');
    const lightboxPrev     = document.getElementById('lightbox-prev');
    const lightboxNext     = document.getElementById('lightbox-next');
    const lightboxBackdrop = document.getElementById('lightbox-backdrop');
    const lightboxCounter  = document.getElementById('lightbox-counter');
    const portfolioBtns    = Array.from(document.querySelectorAll('.portfolio-btn'));

    let currentLightboxIndex = 0;

    const updateLightbox = (index) => {
        const btn = portfolioBtns[index];
        if (!btn) return;
        lightboxImg.src      = btn.dataset.img;
        lightboxImg.alt      = btn.querySelector('img')?.alt || btn.dataset.caption;
        lightboxCaption.textContent = btn.dataset.caption;
        lightboxCounter.textContent = `${index + 1} / ${portfolioBtns.length}`;
        if (lightboxPrev) lightboxPrev.disabled = (index === 0);
        if (lightboxNext) lightboxNext.disabled = (index === portfolioBtns.length - 1);
    };

    const openLightbox = (index) => {
        currentLightboxIndex = index;
        updateLightbox(index);
        openModal(lightbox);
        lightboxClose?.focus();
    };

    const closeLightbox = () => {
        closeModal(lightbox, portfolioBtns[currentLightboxIndex]);
    };

    if (lightbox) {
        portfolioBtns.forEach((btn, i) => {
            btn.addEventListener('click', () => openLightbox(i));
        });

        lightboxClose?.addEventListener('click', closeLightbox);
        lightboxBackdrop?.addEventListener('click', closeLightbox);

        lightboxPrev?.addEventListener('click', () => {
            if (currentLightboxIndex > 0) {
                currentLightboxIndex--;
                updateLightbox(currentLightboxIndex);
            }
        });

        lightboxNext?.addEventListener('click', () => {
            if (currentLightboxIndex < portfolioBtns.length - 1) {
                currentLightboxIndex++;
                updateLightbox(currentLightboxIndex);
            }
        });

        // Keyboard navigation inside lightbox
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape')      closeLightbox();
            if (e.key === 'ArrowLeft'  && currentLightboxIndex > 0) {
                currentLightboxIndex--;
                updateLightbox(currentLightboxIndex);
            }
            if (e.key === 'ArrowRight' && currentLightboxIndex < portfolioBtns.length - 1) {
                currentLightboxIndex++;
                updateLightbox(currentLightboxIndex);
            }
        });
    }

    /* ════════════════════════════════════════════════════════════
       5. BLOG READER MODAL
       → .blog-read-more  : opens modal with full blog post content
       → #blog-modal-close: closes the blog modal
       → backdrop click   : closes the blog modal
       → #blog-modal-cta  : closes modal + scrolls to #appointment
       → Escape key       : closes blog modal
    ════════════════════════════════════════════════════════════ */
    const BLOG_DATA = {
        hair: {
            category: 'HAIR CARE',
            title: 'The Ultimate Hair Care Routine for Any Hair Type',
            meta: 'By Andreas Brown · December 29, 2024 · 5 min read',
            image: 'images/portfolio1.jpg',
            content: `
                <p>Healthy hair doesn't happen by accident — it's the result of consistent, intentional care tailored to your specific hair type. Whether you have thick, curly locks or fine, straight strands, the fundamentals of good hair care remain the same.</p>
                <h4>Step 1: Choose the Right Shampoo</h4>
                <p>Use a sulfate-free shampoo matched to your hair type. For oily scalps, wash 3–4 times a week. For dry or colour-treated hair, limit washing to twice a week to preserve natural oils.</p>
                <h4>Step 2: Always Condition</h4>
                <p>Conditioning is non-negotiable. Apply from mid-lengths to ends, leave for 2–3 minutes, and rinse with cool water to seal the cuticle and add shine.</p>
                <h4>Step 3: Weekly Deep Treatment</h4>
                <p>A nourishing hair mask once a week restores moisture and strengthens hair from root to tip. Our barbers recommend argan oil or keratin-based treatments for the best results.</p>
                <h4>Pro Tips from Our Team</h4>
                <ul>
                    <li>Never brush wet hair — use a wide-tooth comb instead</li>
                    <li>Limit heat styling to 2–3 times per week</li>
                    <li>Trim every 6–8 weeks to prevent split ends</li>
                    <li>Stay hydrated — your hair reflects your internal health</li>
                </ul>
                <p>Want personalised advice? Book a consultation with one of our master barbers today.</p>
            `
        },
        beard: {
            category: 'BEARD',
            title: 'Common Mistakes That Damage Your Beard Growth',
            meta: 'By Philip Brown · December 27, 2024 · 4 min read',
            image: 'images/portfolio2.jpg',
            content: `
                <p>Growing a great beard takes patience, but more importantly, it takes avoiding the common pitfalls that most men fall into. Here are the mistakes our expert barbers see most often.</p>
                <h4>Mistake 1: Skipping Beard Oil</h4>
                <p>Dry skin beneath the beard causes itching and flaking — and stunts growth. A few drops of quality beard oil daily keeps skin nourished and hair soft and manageable.</p>
                <h4>Mistake 2: Trimming Too Early</h4>
                <p>The urge to tidy up in the first 4 weeks is strong, but resist it. Let your beard grow freely for at least a month before your first shaping session so you can see the true pattern.</p>
                <h4>Mistake 3: Wrong Neck Line</h4>
                <p>The most common self-grooming error. Your neckline should sit two fingers above the Adam's apple — not along your jaw. A professional shaping session sets the right template.</p>
                <h4>Mistake 4: Neglecting Diet</h4>
                <ul>
                    <li>Biotin-rich foods (eggs, nuts, seeds) support hair follicles</li>
                    <li>Vitamin E from leafy greens improves circulation to follicles</li>
                    <li>Protein is the building block of every strand of hair</li>
                    <li>Stay well hydrated — dehydration weakens hair at the root</li>
                </ul>
                <p>Book a beard shaping session with us and let our master barbers set the perfect foundation for your growth journey.</p>
            `
        },
        wedding: {
            category: 'WEDDING',
            title: 'Best Groom Grooming Tips for Your Big Day',
            meta: 'By John Doe · December 22, 2024 · 6 min read',
            image: 'images/portfolio3.jpg',
            content: `
                <p>Your wedding day is one of the most photographed days of your life. Looking polished and confident starts weeks before the ceremony — not the morning of.</p>
                <h4>6 Weeks Before: Haircut Trial</h4>
                <p>Book a trial haircut 6 weeks before your wedding. This gives you time to grow out any adjustments and ensures the style is exactly what you want on the day.</p>
                <h4>4 Weeks Before: Facial & Skin Prep</h4>
                <p>Start a simple skincare routine: cleanser, moisturiser, SPF. Book a professional facial to deep-clean pores and even out skin tone before any photography.</p>
                <h4>1 Week Before: Final Tidy</h4>
                <p>Get your final haircut and beard trim 5–7 days before the wedding. This allows natural settling so it looks natural rather than just-cut in photos.</p>
                <h4>Wedding Morning Checklist</h4>
                <ul>
                    <li>Wash hair the night before for natural texture and hold</li>
                    <li>Use a light pomade or wax — avoid heavy products that look greasy in flash photography</li>
                    <li>Moisturise face to prevent dry patches under photography lights</li>
                    <li>Trim any stray nose or ear hairs</li>
                    <li>Apply a tiny amount of beard oil for shine and softness</li>
                </ul>
                <p>Book our Luxury Full Service package for your pre-wedding grooming — haircut, beard shape, hot shave, facial, and scalp massage, all in one session.</p>
            `
        }
    };

    const blogModal        = document.getElementById('blog-modal');
    const blogModalClose   = document.getElementById('blog-modal-close');
    const blogModalBack    = document.getElementById('blog-modal-backdrop');
    const blogModalHeader  = document.getElementById('blog-modal-header');
    const blogModalCat     = document.getElementById('blog-modal-cat');
    const blogModalTitle   = document.getElementById('blog-modal-title');
    const blogModalMeta    = document.getElementById('blog-modal-meta');
    const blogModalContent = document.getElementById('blog-modal-content');
    const blogModalCta     = document.getElementById('blog-modal-cta');
    const blogReadBtns     = document.querySelectorAll('.blog-read-more');

    let lastBlogBtn = null;

    const openBlogModal = (key) => {
        const post = BLOG_DATA[key];
        if (!post || !blogModal) return;
        blogModalHeader.style.backgroundImage = `url('${post.image}')`;
        blogModalCat.textContent              = post.category;
        blogModalTitle.textContent            = post.title;
        blogModalMeta.textContent             = post.meta;
        blogModalContent.innerHTML            = post.content;
        // Scroll modal back to top if re-opened
        blogModal.querySelector('.blog-modal-inner').scrollTop = 0;
        openModal(blogModal);
        blogModalClose?.focus();
    };

    const closeBlogModal = () => {
        closeModal(blogModal, lastBlogBtn);
    };

    if (blogModal) {
        blogReadBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                lastBlogBtn = btn;
                openBlogModal(btn.dataset.blog);
            });
        });

        blogModalClose?.addEventListener('click', closeBlogModal);
        blogModalBack?.addEventListener('click', closeBlogModal);

        // "Book an Appointment" inside blog modal: close modal then scroll
        blogModalCta?.addEventListener('click', () => {
            closeBlogModal();
            setTimeout(() => {
                document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
            }, 350);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && blogModal.classList.contains('active')) closeBlogModal();
        });
    }

    /* ════════════════════════════════════════════════════════════
       6. APPOINTMENT BOOKING FORM
       → MAKE APPOINTMENT button validates + shows inline confirmation
    ════════════════════════════════════════════════════════════ */
    const bookingForm = document.getElementById('bookingForm');
    const formStatus  = document.getElementById('form-status');
    const submitBtn   = document.getElementById('submit-btn');

    if (bookingForm) {
        // Set minimum date to today (no past dates)
        const dateInput = document.getElementById('booking-date');
        if (dateInput) {
            dateInput.min = new Date().toISOString().split('T')[0];
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!bookingForm.checkValidity()) { bookingForm.reportValidity(); return; }

            const name         = document.getElementById('booking-name')?.value.trim();
            const serviceEl    = document.getElementById('booking-service');
            const dateVal      = document.getElementById('booking-date')?.value;
            const timeEl       = document.getElementById('booking-time');
            const barberEl     = document.getElementById('booking-barber');
            const serviceLabel = serviceEl?.options[serviceEl.selectedIndex]?.text ?? '';
            const timeLabel    = timeEl?.options[timeEl.selectedIndex]?.text ?? '';
            const barberLabel  = barberEl?.options[barberEl.selectedIndex]?.text ?? 'Any available barber';

            // Simulate async submission
            if (submitBtn) { submitBtn.textContent = 'SENDING…'; submitBtn.disabled = true; }

            setTimeout(() => {
                if (formStatus) {
                    formStatus.textContent = `✔ Thank you, ${name}! Your "${serviceLabel}" on ${dateVal} at ${timeLabel} with ${barberLabel} is confirmed. We'll be in touch shortly!`;
                    formStatus.style.color = '#2ecc71';
                }
                bookingForm.reset();
                if (submitBtn) { submitBtn.textContent = 'MAKE APPOINTMENT'; submitBtn.disabled = false; }
                setTimeout(() => { if (formStatus) formStatus.textContent = ''; }, 9000);
            }, 900);
        });
    }

    /* ════════════════════════════════════════════════════════════
       7. NEWSLETTER SUBSCRIBE FORM
       → SUBSCRIBE button validates email + shows inline confirmation
    ════════════════════════════════════════════════════════════ */
    const subscribeForm = document.getElementById('subscribeForm');
    const subStatus     = document.getElementById('sub-status');

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('sub-email');
            const email = emailInput?.value.trim();
            if (!email) return;

            const subBtn = subscribeForm.querySelector('button');
            if (subBtn) { subBtn.textContent = '…'; subBtn.disabled = true; }

            setTimeout(() => {
                if (subStatus) {
                    subStatus.textContent = `✔ ${email} subscribed successfully!`;
                    subStatus.style.color = '#c5a365';
                }
                subscribeForm.reset();
                if (subBtn) { subBtn.textContent = 'SUBSCRIBE'; subBtn.disabled = false; }
                setTimeout(() => { if (subStatus) subStatus.textContent = ''; }, 6000);
            }, 700);
        });
    }

    /* ════════════════════════════════════════════════════════════
       8. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
    ════════════════════════════════════════════════════════════ */
    const revealEls = document.querySelectorAll(
        '.service-card, .team-card, .blog-card, .pricing-item, .portfolio-item, .service-img-card'
    );

    if ('IntersectionObserver' in window && revealEls.length) {
        revealEls.forEach((el, i) => {
            el.style.cssText += `opacity:0;transform:translateY(28px);transition:opacity .5s ease ${(i%4)*.08}s,transform .5s ease ${(i%4)*.08}s;`;
        });
        const revealObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity   = '1';
                    entry.target.style.transform = 'translateY(0)';
                    revealObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(el => revealObs.observe(el));
    }

    /* ════════════════════════════════════════════════════════════
       9. ACTIVE NAV LINK HIGHLIGHTING
    ════════════════════════════════════════════════════════════ */
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.fullscreen-menu a[href^="#"]');

    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        const secObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.removeAttribute('aria-current');
                        if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'page');
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach(s => secObs.observe(s));
    }

});
