document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    const scrollIndicator = document.getElementById('scroll-indicator');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const sections = document.querySelectorAll('section[id]');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.classList.toggle('open');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                navToggle.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    });

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        if (documentHeight > 0) {
            const progress = (scrollPosition / documentHeight) * 100;
            scrollIndicator.style.width = `${progress}%`;
        }

        if (scrollPosition > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (scrollPosition > 600) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const activeSectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { rootMargin: '-80px 0px -40% 0px', threshold: 0.1 });

    sections.forEach(section => activeSectionObserver.observe(section));

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-target');
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const targetContent = document.getElementById(`${targetTab}-content`);
            if (targetContent) targetContent.classList.add('active');
        });
    });

    if (contactForm) {
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const subjectField = document.getElementById('subject');
        const messageField = document.getElementById('message');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (nameField.value.trim() && emailField.value.trim() && subjectField.value.trim() && messageField.value.trim()) {
                const submitBtn = document.getElementById('form-submit-btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = `Sending... <i class="fa-solid fa-spinner fa-spin icon-right"></i>`;

                setTimeout(() => {
                    formStatus.className = 'form-status-alert success';
                    formStatus.textContent = `Thanks, ${nameField.value.trim()}! Your message has been sent successfully.`;
                    formStatus.style.display = 'block';
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;

                    setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
                }, 1500);
            } else {
                formStatus.className = 'form-status-alert error';
                formStatus.textContent = 'Please complete all required fields and try again.';
                formStatus.style.display = 'block';
            }
        });
    }
});