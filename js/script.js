// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile menu toggle
const mobileToggle = document.querySelector(".mobile-toggle");
const navLinks = document.querySelector(".nav-links");

mobileToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    mobileToggle.innerHTML = '<i class="fas fa-times"></i>';
  } else {
    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });

      // Close mobile menu if open
      if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
      }
    }
  });
});

        document.addEventListener('DOMContentLoaded', function() {
            const testimonials = document.querySelectorAll('.testimonial');
            const dots = document.querySelectorAll('.dot');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            let currentIndex = 0;
            
            // Function to show a specific testimonial
            function showTestimonial(index) {
                // Hide all testimonials
                testimonials.forEach(testimonial => {
                    testimonial.classList.remove('active');
                });
                
                // Show the selected testimonial
                testimonials[index].classList.add('active');
                
                // Update dots
                dots.forEach(dot => dot.classList.remove('active'));
                dots[index].classList.add('active');
                
                // Update current index
                currentIndex = index;
            }
            
            // Next testimonial
            function nextTestimonial() {
                let nextIndex = (currentIndex + 1) % testimonials.length;
                showTestimonial(nextIndex);
            }
            
            // Previous testimonial
            function prevTestimonial() {
                let prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
                showTestimonial(prevIndex);
            }
            
            // Add event listeners to buttons
            nextBtn.addEventListener('click', nextTestimonial);
            prevBtn.addEventListener('click', prevTestimonial);
            
            // Add event listeners to dots
            dots.forEach(dot => {
                dot.addEventListener('click', function() {
                    let index = parseInt(this.getAttribute('data-index'));
                    showTestimonial(index);
                });
            });
            
            // Auto-advance testimonials every 5 seconds
            setInterval(nextTestimonial, 5000);
        });
