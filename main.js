// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.innerHTML = navLinks.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}
 
 // Scroll animation for fade-in elements
 const fadeElements = document.querySelectorAll('.fade-in');
 
 const checkFade = () => {
     fadeElements.forEach(element => {
         const elementTop = element.getBoundingClientRect().top;
         const windowHeight = window.innerHeight;
 
         if (elementTop < windowHeight - 100) {
             element.classList.add('visible');
         }
     });
 };
 
 // Initial check
 checkFade();
 
 // Check on scroll
 window.addEventListener('scroll', checkFade);
 
 // Contact form submission
 const contactForm = document.getElementById('contactForm');
 const formMessage = document.getElementById('formMessage');
 
 if (contactForm && formMessage) {
     contactForm.addEventListener('submit', (e) => {
         e.preventDefault();
 
         // Get form values
         const name = document.getElementById('name').value;
         const email = document.getElementById('email').value;
         const subject = document.getElementById('subject').value;
         const message = document.getElementById('message').value;
 
         // Simple validation
         if (!name || !email || !subject || !message) {
             showFormMessage('Please fill in all fields', 'error');
             return;
         }
 
         // Simulate form submission
         showFormMessage('Message sent successfully! I will get back to you soon.', 'success');
 
         // Reset form
         contactForm.reset();
 
         // Hide message after 5 seconds
         setTimeout(() => {
             formMessage.style.display = 'none';
         }, 5000);
     });
 }
 
 function showFormMessage(text, type) {
     if (!formMessage) return;
     formMessage.textContent = text;
     formMessage.className = `form-message ${type}`;
     formMessage.style.display = 'block';
 }
 
 // Smooth scroll for anchor links
 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
     anchor.addEventListener('click', function (e) {
         if (this.getAttribute('href') === '#') return;
 
         e.preventDefault();
         const targetId = this.getAttribute('href');
         const targetElement = document.querySelector(targetId);
 
         if (targetElement) {
             window.scrollTo({
                 top: targetElement.offsetTop - 80,
                 behavior: 'smooth'
             });
         }
     });
 });
 
 // Update copyright year
 const copyrightEl = document.querySelector('.copyright');
 if (copyrightEl) {
     copyrightEl.innerHTML = `&copy; ${new Date().getFullYear()} Lokesh Kumar Mopada. All Rights Reserved.`;
 }
