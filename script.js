// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Sticky Header ---
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Mobile Menu Toggle ---
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const icon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- 3. Initial Hero Animations ---
    const heroElements = document.querySelectorAll('.fade-in-up');

    // Add visible class slightly after load for smooth entrance
    setTimeout(() => {
        heroElements.forEach(el => {
            el.classList.add('visible');
        });
    }, 100);

    // --- 4. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load in case elements are already in view
    revealOnScroll();

    // --- 5. Active Link Highlighting using Intersection Observer ---
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');

                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${currentId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        if (section.id) { // Only observe sections with IDs
            sectionObserver.observe(section);
        }
    });

    // --- 6. Contact Form Submission (Mock) ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                btn.style.backgroundColor = '#38B2AC'; // Success Teal
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // --- 7. Student Portal Logic ---
    const searchForm = document.getElementById('student-search-form');
    const grInput = document.getElementById('gr-number');
    const phoneInput = document.getElementById('mobile-number');
    const errorMsg = document.getElementById('portal-error');
    const placeholder = document.getElementById('portal-placeholder');
    const dataDisplay = document.getElementById('portal-data');

    // UI Elements to update
    const uiName = document.getElementById('student-name');
    const uiInit = document.getElementById('student-initial');
    const uiGrade = document.getElementById('student-grade');
    const uiGr = document.getElementById('student-gr-display');
    const mScore = document.getElementById('metric-score');
    const mAtt = document.getElementById('metric-attendance');
    const mPos = document.getElementById('metric-position');

    let currentChart = null;

    // Mock Student Database
    const studentsDB = [
        {
            gr: 'GR-101', phone: '03001234567',
            name: 'Ayaan Ahmed', grade: 'Grade 3',
            stats: { score: '88%', attendance: '95%', pos: '3rd' },
            data: {
                weekly: [80, 85, 90, 88, 92], // Last 5 weeks
                monthly: [75, 82, 85, 88, 90, 89], // Last 6 months
                yearly: [70, 75, 85] // Last 3 years
            }
        },
        {
            gr: 'GR-202', phone: '03119876543',
            name: 'Fatima Ali', grade: 'Grade 5',
            stats: { score: '94%', attendance: '98%', pos: '1st' },
            data: {
                weekly: [90, 92, 95, 96, 94],
                monthly: [88, 90, 92, 94, 95, 94],
                yearly: [85, 90, 94]
            }
        },
        {
            gr: 'GR-303', phone: '03215556667',
            name: 'Bilal Khan', grade: 'Grade 1',
            stats: { score: '78%', attendance: '85%', pos: '12th' },
            data: {
                weekly: [70, 72, 75, 80, 78],
                monthly: [65, 70, 72, 75, 76, 78],
                yearly: [60, 70, 78]
            }
        }
    ];

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const gr = grInput.value.trim().toUpperCase();
            const phone = phoneInput.value.trim();

            const student = studentsDB.find(s => s.gr === gr && s.phone === phone);

            if (student) {
                // Success
                errorMsg.classList.add('hidden');
                placeholder.classList.add('hidden');
                dataDisplay.classList.remove('hidden');

                // Populate Data
                uiName.innerText = student.name;
                uiInit.innerText = student.name.charAt(0);
                uiGrade.innerText = student.grade;
                uiGr.innerText = student.gr;
                mScore.innerText = student.stats.score;
                mAtt.innerText = student.stats.attendance;
                mPos.innerText = student.stats.pos;

                // Setup Tabs & Render Initial Chart
                setupTabs(student);

                // Trigger click on weekly tab to render its chart
                document.querySelector('.tab-btn[data-tab="weekly"]').click();

            } else {
                // Not found
                errorMsg.classList.remove('hidden');
                dataDisplay.classList.add('hidden');
                placeholder.classList.remove('hidden');
            }
        });
    }

    function renderChart(dataPoints, label, labels) {
        const ctx = document.getElementById('performanceChart').getContext('2d');

        if (currentChart) {
            currentChart.destroy();
        }

        currentChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: label,
                    data: dataPoints,
                    borderColor: '#38B2AC', // Teal Accent
                    backgroundColor: 'rgba(56, 178, 172, 0.2)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#D69E2E', // Gold Point
                    pointBorderColor: '#fff',
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#E2E8F0', font: { family: "'Outfit', sans-serif" } }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#A0AEC0' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#A0AEC0' }
                    }
                }
            }
        });
    }

    function setupTabs(student) {
        const tabsContainer = document.querySelector('.report-tabs');
        // Clear old listeners by cloning the container instead of individual buttons to avoid listener accumulation on repeated searches
        const newTabsContainer = tabsContainer.cloneNode(true);
        tabsContainer.parentNode.replaceChild(newTabsContainer, tabsContainer);

        const tabs = newTabsContainer.querySelectorAll('.tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                // Update active state
                tabs.forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');

                const type = e.target.getAttribute('data-tab');
                if (type === 'weekly') {
                    renderChart(student.data.weekly, 'Weekly Progress (%)', ['W1', 'W2', 'W3', 'W4', 'W5']);
                } else if (type === 'monthly') {
                    renderChart(student.data.monthly, 'Monthly Progress (%)', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']);
                } else if (type === 'yearly') {
                    renderChart(student.data.yearly, 'Yearly Progress (%)', ['2023', '2024', '2025']);
                }
            });
        });
    }

});
