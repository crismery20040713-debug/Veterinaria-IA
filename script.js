// Form Validation and Modal Simulation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');
    const modal = new bootstrap.Modal(document.getElementById('emailModal'));

    form.addEventListener('submit', function(event) {
        if (!validateEmail(emailInput.value)) {
            event.preventDefault();
            alert('Por favor, ingresa un email válido.');
            return;
        }
        // Simulate email sending detection (since mailto opens client, show modal after submit)
        setTimeout(() => {
            modal.show();
        }, 500); // Delay to simulate after mailto opens
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Error Handling Example
    window.onerror = function(message, source, lineno, colno, error) {
        console.error('Error:', message);
        return true; // Prevent default error handling
    };
});