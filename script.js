// Header scroll effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.9)';
        header.style.boxShadow = 'none';
    }
});

// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    // For simplicity in this static version, we'll just toggle a display class
    // In a real app we'd animate this
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#ffffff';
        navLinks.style.padding = '2rem';
        navLinks.style.borderBottom = '1px solid rgba(0,0,0,0.1)';
    }
});

// Stats Counter Animation
const stats = document.querySelectorAll('.stat-number');
let hasAnimated = false;

const animateStats = () => {
    stats.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const count = +stat.innerText;
        const increment = target / 100;

        if (count < target) {
            stat.innerText = Math.ceil(count + increment);
            setTimeout(animateStats, 20);
        } else {
            stat.innerText = target + (target > 100 ? '+' : '%');
            // Little fix for the Years Exp to not show % or + if strictly 15
            if (target === 15) stat.innerText = target + '+';
        }
    });
};

// Intersection Observer for functionality
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
            if (entry.target.classList.contains('stats-grid')) {
                animateStats();
                hasAnimated = true;
            }
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
    observer.observe(statsSection);
}

// Form submission handler
const form = document.getElementById('bookingForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.innerText;

    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

    setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Request Sent!';
        btn.style.background = '#10b981'; // Green
        form.reset();

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = ''; // Reset to gradient
        }, 3000);
    }, 1500);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed header
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Feedback Star Rating
const starRating = document.querySelector('.star-rating');
const stars = starRating ? starRating.querySelectorAll('i') : [];
const ratingInput = document.getElementById('ratingValue');

let currentRating = 0;

if (starRating) {
    stars.forEach((star, index) => {
        // Hover effect
        star.addEventListener('mouseover', () => {
            updateStars(index + 1);
        });

        // Click to set rating
        star.addEventListener('click', () => {
            currentRating = index + 1;
            ratingInput.value = currentRating;
            updateStars(currentRating);

            // Pulse animation
            star.style.transform = 'scale(1.3)';
            setTimeout(() => star.style.transform = 'scale(1.2)', 200); // Return to hover scale
        });
    });

    starRating.addEventListener('mouseout', () => {
        updateStars(currentRating);
    });
}

function updateStars(rating) {
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('fa-regular');
            star.classList.add('fa-solid', 'active');
        } else {
            star.classList.remove('fa-solid', 'active');
            star.classList.add('fa-regular');
        }
    });
}

// Feedback Form Handler
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!currentRating) {
            alert('Please select a rating before submitting.');
            return;
        }

        const btn = feedbackForm.querySelector('button');
        const originalText = btn.innerText;

        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Thank You!';
            btn.style.background = '#10b981';

            setTimeout(() => {
                feedbackForm.reset();
                currentRating = 0;
                updateStars(0);
                btn.innerText = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}




// Printer Suggestion Logic
document.addEventListener('DOMContentLoaded', () => {
    const printerModels = [
        { category: "EcoTank Series", models: ["L130 Single Function", "L3110 All-in-One", "L3150 Wi-Fi All-in-One", "L3210 All-in-One", "L3250 Wi-Fi All-in-One", "L4150 Wi-Fi Duplex", "L4160 Wi-Fi Duplex", "L5190 Wi-Fi Fax", "L6170 Wi-Fi Duplex ADF", "L6190 Wi-Fi Duplex Fax", "EcoTank ET-2720", "EcoTank ET-2760", "EcoTank ET-4700"] },
        { category: "WorkForce Series", models: ["WorkForce WF-2830", "WorkForce WF-2850", "WorkForce Pro WF-3820", "WorkForce Pro WF-4820", "WorkForce Pro WF-7820", "WorkForce Pro WF-7840", "WorkForce Pro WF-C5790"] },
        { category: "Expression Series", models: ["Expression Home XP-4100", "Expression Premium XP-6100", "Expression Premium XP-7100", "Expression Photo XP-8600", "Expression Photo XP-970", "Expression Photo HD XP-15000"] },
        { category: "Stylus & Photo", models: ["Stylus Photo T60", "Stylus Photo 1390", "L805 Wi-Fi Photo", "L1800 A3 Photo", "L850 Photo All-in-One"] },
        { category: "Dot Matrix", models: ["LQ-310", "LX-310", "LQ-2090II", "FX-890II"] },
        { category: "Others", models: ["PLQ-20 Passbook", "TM-T82 Receipt Printer", "SureColor SC-T3100", "SureColor P700"] }
    ];

    const modelInput = document.getElementById('model');
    const suggestionsBox = document.getElementById('model-suggestions');
    const dropdownBtn = document.getElementById('modelDropdownBtn');

    if (modelInput && suggestionsBox) {

        // Render the list once
        const renderList = () => {
            suggestionsBox.innerHTML = '';
            printerModels.forEach(group => {
                const catDiv = document.createElement('div');
                catDiv.className = 'suggestion-category';
                catDiv.innerText = group.category;
                suggestionsBox.appendChild(catDiv);

                group.models.forEach(model => {
                    const item = document.createElement('div');
                    item.className = 'suggestion-item';
                    item.innerText = model;
                    item.addEventListener('click', (e) => {
                        e.stopPropagation(); // Prevent document click from immediately firing if needed
                        modelInput.value = model;
                        closeList();
                    });
                    suggestionsBox.appendChild(item);
                });
            });
        };

        const openList = () => {
            renderList();
            suggestionsBox.style.display = 'block';
            modelInput.classList.add('active');
        };

        const closeList = () => {
            suggestionsBox.style.display = 'none';
            modelInput.classList.remove('active');
        };

        const toggleList = (e) => {
            e.stopPropagation(); // Prevent bubbling to document
            if (suggestionsBox.style.display === 'block') {
                closeList();
            } else {
                openList();
            }
        };

        // Event Listeners
        modelInput.addEventListener('click', toggleList);
        if (dropdownBtn) {
            dropdownBtn.addEventListener('click', toggleList);
        }

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (suggestionsBox.style.display === 'block') {
                if (!modelInput.contains(e.target) && !suggestionsBox.contains(e.target) && (!dropdownBtn || !dropdownBtn.contains(e.target))) {
                    closeList();
                }
            }
        });
    }
});
