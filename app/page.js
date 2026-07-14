"use client";
import { useEffect } from "react";

export default function Home() {
  
  useEffect(() => {
    // -------------------------------------------------------------
    // 1. Theme Toggle Management
    // -------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    const body = document.body;
    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        if (themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        if (themeIcon) themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (body.classList.contains('dark-theme')) {
                body.classList.replace('dark-theme', 'light-theme');
                if (themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('portfolio-theme', 'light');
            } else {
                body.classList.replace('light-theme', 'dark-theme');
                if (themeIcon) themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('portfolio-theme', 'dark');
            }
        });
    }

    // -------------------------------------------------------------
    // 2. Mobile Menu Toggle
    // -------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('active')) {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // -------------------------------------------------------------
    // 3. Sticky Navbar & Scroll Progress
    // -------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        // Sticky Header shadow
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        
        // Back to top button visibility
        if (backToTopBtn) {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        }
    });

    // -------------------------------------------------------------
    // 4. Scrollspy (Active Nav Link on Scroll)
    // -------------------------------------------------------------
    const sections = document.querySelectorAll('section');
    
    function scrollSpy() {
        const scrollPosition = window.scrollY + 100;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', scrollSpy);
    // Trigger scrollspy once on load
    scrollSpy();

    // -------------------------------------------------------------
    // 5. Typewriter Effect
    // -------------------------------------------------------------
    class TxtRotate {
        constructor(el, toRotate, period) {
            this.toRotate = toRotate;
            this.el = el;
            this.loopNum = 0;
            this.period = parseInt(period, 10) || 2000;
            this.txt = '';
            this.tick();
            this.isDeleting = false;
        }
        
        tick() {
            let i = this.loopNum % this.toRotate.length;
            let fullTxt = this.toRotate[i];
            if (this.isDeleting) {
                this.txt = fullTxt.substring(0, this.txt.length - 1);
            } else {
                this.txt = fullTxt.substring(0, this.txt.length + 1);
            }
            this.el.innerHTML = this.txt;
            let that = this;
            let delta = 200 - Math.random() * 100;
            if (this.isDeleting) { delta /= 2; }
            if (!this.isDeleting && this.txt === fullTxt) {
                delta = this.period;
                this.isDeleting = true;
            } else if (this.isDeleting && this.txt === '') {
                this.isDeleting = false;
                this.loopNum++;
                delta = 500;
            }
            setTimeout(function() {
                that.tick();
            }, delta);
        }
    }
    
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const toRotate = JSON.parse(typewriterElement.getAttribute('data-rotate'));
        const period = typewriterElement.getAttribute('data-period');
        new TxtRotate(typewriterElement, toRotate, period);
    }

    // -------------------------------------------------------------
    // 6. About Section Tabs (Education / Achievements)
    // -------------------------------------------------------------
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            button.classList.add('active');
            const tabElement = document.getElementById(targetTab);
            if (tabElement) tabElement.classList.add('active');
        });
    });

    // -------------------------------------------------------------
    // 7. Interactive Scroll Animations (Skill Progress & Elements Fade-in)
    // -------------------------------------------------------------
    const animatedElements = document.querySelectorAll('.skill-category-card, .project-card, .timeline-item');
    const skillFills = document.querySelectorAll('.progress-bar-fill');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in-up');
    });
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        scrollObserver.observe(el);
    });
    
    const skillsSection = document.getElementById('skills');
    const skillBarsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillFills.forEach(fill => {
                    const targetWidth = fill.style.width;
                    fill.style.width = '0';
                    setTimeout(() => {
                        fill.style.width = targetWidth;
                    }, 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    if (skillsSection) {
        skillBarsObserver.observe(skillsSection);
    }

    // -------------------------------------------------------------
    // 8. Projects Filtering Functionality
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filterValue = button.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    card.style.animation = 'none';
                    card.offsetHeight; // trigger reflow
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 9. Contact Form Simulation
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !subject || !message) {
                showFeedback('Please fill in all fields.', 'error');
                return;
            }
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnText = submitBtn.querySelector('span');
            const submitBtnIcon = submitBtn.querySelector('i');
            
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Sending...';
            submitBtnIcon.className = 'fa-solid fa-spinner fa-spin';
            
            setTimeout(() => {
                showFeedback(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
                contactForm.reset();
                
                submitBtn.disabled = false;
                submitBtnText.textContent = 'Send Message';
                submitBtnIcon.className = 'fa-solid fa-paper-plane';
                
                setTimeout(() => {
                    formFeedback.classList.add('hidden');
                }, 5000);
            }, 1500);
        });
    }
    
    function showFeedback(text, type) {
        if (!formFeedback) return;
        formFeedback.textContent = text;
        formFeedback.className = 'form-feedback'; 
        
        if (type === 'success') {
            formFeedback.classList.add('success');
        } else {
            formFeedback.classList.add('error');
        }
        formFeedback.classList.remove('hidden');
    }

  }, []); // End of useEffect

  return (
    <div className="dark-theme">
      {/* Navigation Bar */}
      <header className="navbar" id="navbar">
          <div className="nav-container">
              <a href="#hero" className="nav-logo">
                  <span className="logo-accent"></span>VIRAJ NADISHAN VITHANAARACHCHI<span className="logo-accent"></span>
              </a>
              
              <nav className="nav-menu" id="nav-menu">
                  <ul>
                      <li><a href="#hero" className="nav-link active">Home</a></li>
                      <li><a href="#about" className="nav-link">About</a></li>
                      <li><a href="#skills" className="nav-link">Skills</a></li>
                      <li><a href="#projects" className="nav-link">Projects</a></li>
                      <li><a href="#contact" className="nav-link">Contact</a></li>
                  </ul>
              </nav>
              
              <div className="nav-actions">
                  <button id="theme-toggle" className="theme-btn" aria-label="Toggle Theme">
                      <i className="fa-solid fa-moon"></i>
                  </button>
                  <button className="mobile-toggle" id="mobile-toggle" aria-label="Toggle Menu">
                      <span className="bar"></span>
                      <span className="bar"></span>
                      <span className="bar"></span>
                  </button>
              </div>
          </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
          <div className="hero-bg-glow"></div>
          <div className="container hero-container">
              <div className="hero-content">
                  <span className="hero-greeting">Hi there, I'm</span>
                  <h1 className="hero-title">Viraj Nadishan</h1>
                  <h2 className="hero-subtitle">
                      I am a <span className="txt-rotate" id="typewriter" data-period="2000" data-rotate='[ "Computer Science Undergraduate", "Software Developer", "IoT Enthusiast", "Problem Solver" ]'></span><span className="cursor">|</span>
                  </h2>
                  <p className="hero-description">
                      A dedicated and highly motivated second-year undergraduate of BSc (Hons) Computer Science at NSBM Green University (awarded by University of Plymouth), specializing in developing innovative, efficient, and beautiful web, mobile, and software solutions.
                  </p>
                  <div className="hero-socials">
                      <a href="https://github.com/viraj918449" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                      <a href="https://www.linkedin.com/in/nadishan-vithanaarachchi-62b826325" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                      <a href="mailto:nadishanvithanaarachchi@gmail.com" className="social-icon" aria-label="Email"><i className="fa-solid fa-envelope"></i></a>
                      <a href="tel:0712077697" className="social-icon" aria-label="Phone"><i className="fa-solid fa-phone"></i></a>
                  </div>
                  <div className="hero-buttons">
                      <a href="#projects" className="btn btn-primary">View My Work</a>
                      <a href="#contact" className="btn btn-secondary">Get In Touch</a>
                  </div>
              </div>
              <div className="hero-image-container">
                  <div className="image-wrapper">
                      <div className="glow-ring"></div>
                      <img src="/assets/images/profile.jpeg" alt="Viraj Nadishan Vithanaarachchi Profile Photo" className="profile-img" />
                  </div>
              </div>
          </div>
          <div className="scroll-indicator">
              <a href="#about" aria-label="Scroll Down">
                  <span className="mouse">
                      <span className="wheel"></span>
                  </span>
              </a>
          </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section section">
          <div className="container">
              <div className="section-header">
                  <span className="section-tag">Biography</span>
                  <h2 className="section-title">About Me</h2>
                  <div className="section-divider"></div>
              </div>
              
              <div className="about-grid">
                  <div className="about-info">
                      <h3>Who is Viraj Nadishan?</h3>
                      <p>
                          I have a strong foundation in software development and problem-solving. I am passionate about designing innovative and efficient web-based solutions and continuously improving my technical skills. 
                      </p>
                      <p>
                          Skilled in teamwork, communication, and analytical thinking, with active involvement in academic projects and extracurricular activities that enhance my leadership and practical experience.
                      </p>
                      
                      <div className="personal-details">
                          <div className="detail-item">
                              <span className="detail-label"><i className="fa-solid fa-graduation-cap"></i> Degree:</span>
                              <span className="detail-val">BSc (Hons) Computer Science</span>
                          </div>
                          <div className="detail-item">
                              <span className="detail-label"><i className="fa-solid fa-university"></i> University:</span>
                              <span className="detail-val">NSBM Green University / Plymouth University UK</span>
                          </div>
                          <div className="detail-item">
                              <span className="detail-label"><i className="fa-solid fa-map-location-dot"></i> Location:</span>
                              <span className="detail-val">Matale, Sri Lanka</span>
                          </div>
                          <div className="detail-item">
                              <span className="detail-label"><i className="fa-solid fa-language"></i> Languages:</span>
                              <span className="detail-val">Sinhala (Native), English (Professional)</span>
                          </div>
                      </div>
                  </div>
                  <div className="education-achievements">
                      <div className="tabs-container">
                          <div className="tab-buttons">
                              <button className="tab-btn active" data-tab="education">Education</button>
                              <button className="tab-btn" data-tab="achievements">Activities & Achievements</button>
                          </div>
                          
                          <div className="tab-content active" id="education">
                              <div className="timeline">
                                  <div className="timeline-item">
                                      <div className="timeline-marker"></div>
                                      <div className="timeline-content">
                                          <span className="time-period">2024 - Present</span>
                                          <h4>BSc (Hons) Computer Science</h4>
                                          <h5>NSBM Green University</h5>
                                          <p>Undergraduate (awarded by the University of Plymouth, UK). Focus on Software Engineering, Databases, and Systems Design.</p>
                                      </div>
                                  </div>
                                  
                                  <div className="timeline-item">
                                      <div className="timeline-marker"></div>
                                      <div className="timeline-content">
                                          <span className="time-period">Completed 2023</span>
                                          <h4>GCE Advanced Level (A/L)</h4>
                                          <h5>Christ Church College, Matale</h5>
                                          <p>Completed in Physical Science Stream.</p>
                                      </div>
                                  </div>
                                  <div className="timeline-item">
                                      <div className="timeline-marker"></div>
                                      <div className="timeline-content">
                                          <span className="time-period">Completed 2019</span>
                                          <h4>GCE Ordinary Level (O/L)</h4>
                                          <h5>Christ Church College, Matale</h5>
                                          <p>Successfully completed including Information & Communication Technology (ICT).</p>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="tab-content" id="achievements">
                              <ul className="achievements-list">
                                  <li>
                                      <div className="ach-icon"><i className="fa-solid fa-fire"></i></div>
                                      <div className="ach-details">
                                          <h4>Ignite 1.0</h4>
                                          <span className="ach-meta">NSBM Green University (2026)</span>
                                          <p>Active participation in the prestigious technology event at university.</p>
                                      </div>
                                  </li>
                                  <li>
                                      <div className="ach-icon"><i className="fa-solid fa-pen-nib"></i></div>
                                      <div className="ach-details">
                                          <h4>Hack To Night 3.0</h4>
                                          <span className="ach-meta">NSBM Green University</span>
                                          <p>Participated in HacktoNight 3.0, collaborating with a team to develop innovative solutions while enhancing problem-solving, teamwork, and software development skills.</p>
                                      </div>
                                  </li>
                                  <li>
                                      <div className="ach-icon"><i className="fa-solid fa-hand-holding-heart"></i></div>
                                      <div className="ach-details">
                                          <h4>Red Cross Volunteer</h4>
                                          <span className="ach-meta">Sri Lanka Red Cross Society</span>
                                          <p>Contributed to community service, humanitarian work, and first-aid missions.</p>
                                      </div>
                                  </li>
                                  <li>
                                      <div className="ach-icon"><i className="fa-solid fa-users"></i></div>
                                      <div className="ach-details">
                                          <h4>Volunteer Club Member</h4>
                                          <span className="ach-meta">NSBM Green University</span>
                                          <p>Organizing campus events and social impact programs.</p>
                                      </div>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section section">
          <div className="container">
              <div className="section-header">
                  <span className="section-tag">Expertise</span>
                  <h2 className="section-title">My Skills</h2>
                  <div className="section-divider"></div>
              </div>
              <div className="skills-grid">
                  {/* Skill Category: Programming */}
                  <div className="skill-category-card">
                      <div className="card-header">
                          <i className="fa-solid fa-code"></i>
                          <h3>Languages</h3>
                      </div>
                      <div className="skill-items">
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>Python</span>
                                  <span>85%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '85%' }}></div>
                              </div>
                          </div>
                          
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>C#</span>
                                  <span>80%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                              </div>
                          </div>
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>C Programming</span>
                                  <span>75%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '75%' }}></div>
                              </div>
                          </div>
                      </div>
                  </div>
                  {/* Skill Category: Web Dev */}
                  <div className="skill-category-card">
                      <div className="card-header">
                          <i className="fa-solid fa-laptop-code"></i>
                          <h3>Web Development</h3>
                      </div>
                      <div className="skill-items">
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>HTML5 / CSS3</span>
                                  <span>90%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '90%' }}></div>
                              </div>
                          </div>
                          
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>JavaScript (ES6+)</span>
                                  <span>80%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                              </div>
                          </div>
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>React.js & Tailwind CSS</span>
                                  <span>70%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '70%' }}></div>
                              </div>
                          </div>
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>PHP</span>
                                  <span>65%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '65%' }}></div>
                              </div>
                          </div>
                      </div>
                  </div>
                  {/* Skill Category: Database & Mobile */}
                  <div className="skill-category-card">
                      <div className="card-header">
                          <i className="fa-solid fa-mobile-screen-button"></i>
                          <h3>Mobile & Databases</h3>
                      </div>
                      <div className="skill-items">
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>Dart & Flutter</span>
                                  <span>85%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '85%' }}></div>
                              </div>
                          </div>
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>SQL (MySQL/PostgreSQL)</span>
                                  <span>80%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                              </div>
                          </div>
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>Firebase Cloud Firestore</span>
                                  <span>75%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '75%' }}></div>
                              </div>
                          </div>
                      </div>
                  </div>
                  {/* Skill Category: Design & Tools */}
                  <div className="skill-category-card">
                      <div className="card-header">
                          <i className="fa-solid fa-compass-drafting"></i>
                          <h3>Design & Tools</h3>
                      </div>
                      <div className="skill-items">
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>UI/UX Design (Figma)</span>
                                  <span>85%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '85%' }}></div>
                              </div>
                          </div>
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>Git & Version Control</span>
                                  <span>80%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                              </div>
                          </div>
                          <div className="skill-item">
                              <div className="skill-info">
                                  <span>MS Office Suite</span>
                                  <span>90%</span>
                              </div>
                              <div className="progress-bar-bg">
                                  <div className="progress-bar-fill" style={{ width: '90%' }}></div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section section">
          <div className="container">
              <div className="section-header">
                  <span className="section-tag">Portfolio</span>
                  <h2 className="section-title">My Projects</h2>
                  <div className="section-divider"></div>
              </div>
              {/* Filters */}
              <div className="project-filters">
                  <button className="filter-btn active" data-filter="all">All</button>
                  <button className="filter-btn" data-filter="mobile">Mobile</button>
                  <button className="filter-btn" data-filter="web">Web</button>
                  <button className="filter-btn" data-filter="systems">Systems & IoT</button>
              </div>
              {/* Projects Grid */}
              <div className="projects-grid">
                  {/* Project 1: Computing Group Project */}
                  <div className="project-card" data-category="mobile">
                      <div className="project-badge">Mobile</div>
                      <div className="project-card-header">
                          <i className="fa-solid fa-basket-shopping proj-icon"></i>
                          <h3>Grocery Management System</h3>
                      </div>
                      <div className="project-card-body">
                          <p>Developed high-fidelity UI/UX layouts and interactive mobile screens using Flutter and Figma, ensuring a seamless navigation experience.</p>
                          <p>Integrated frontend modules with backend APIs, enabling real-time connectivity for features like smart food discovery and grocery management.</p>
                          <div className="project-tags">
                              <span>Flutter</span>
                              <span>Dart</span>
                              <span>Figma</span>
                              <span>REST API</span>
                          </div>
                      </div>
                  </div>
                  {/* Project 2: N snap */}
                  <div className="project-card" data-category="mobile">
                      <div className="project-badge">Mobile</div>
                      <div className="project-card-header">
                          <i className="fa-solid fa-camera proj-icon"></i>
                          <h3>"N snap" Mobile App</h3>
                      </div>
                      <div className="project-card-body">
                          <p>Developed the Admin Dashboard and core administrative functionalities using Dart and Flutter to manage and monitor user posts effectively.</p>
                          <p>Leveraged Firebase Cloud Firestore for high-performance data management, specifically for handling real-time post updates and administrative oversight.</p>
                          <div className="project-tags">
                              <span>Flutter</span>
                              <span>Dart</span>
                              <span>Firebase</span>
                              <span>Cloud Firestore</span>
                          </div>
                      </div>
                  </div>
                  {/* Project 3: IoT Project */}
                  <div className="project-card" data-category="systems">
                      <div className="project-badge">IoT</div>
                      <div className="project-card-header">
                          <i className="fa-solid fa-microchip proj-icon"></i>
                          <h3>IoT Air Quality Monitor</h3>
                      </div>
                      <div className="project-card-body">
                          <p>Designed and prototyped an IoT edge device using the ESP32 microcontroller to monitor real-time air quality in lecture halls.</p>
                          <p>Measures Volatile Organic Compounds (VOCs), temperature, humidity, and ambient noise levels to assess environmental health.</p>
                          <div className="project-tags">
                              <span>ESP32</span>
                              <span>C++ / Arduino</span>
                              <span>Sensors</span>
                              <span>IoT Edge</span>
                          </div>
                      </div>
                  </div>
                  {/* Project 4: Utility Management System */}
                  <div className="project-card" data-category="systems">
                      <div className="project-badge">System</div>
                      <div className="project-card-header">
                          <i className="fa-solid fa-bolt proj-icon"></i>
                          <h3>Utility Management System</h3>
                      </div>
                      <div className="project-card-body">
                          <p>A centralized platform designed to manage and track utility usage and services across multiple sectors.</p>
                          <p>Enables efficient monitoring and management of electricity, water, and gas services in a single system dashboard.</p>
                          <div className="project-tags">
                              <span>Software Development</span>
                              <span>Database Design</span>
                              <span>Systems</span>
                          </div>
                      </div>
                  </div>
                  {/* Project 5: Library Management System */}
                  <div className="project-card" data-category="systems">
                      <div className="project-badge">System</div>
                      <div className="project-card-header">
                          <i className="fa-solid fa-book proj-icon"></i>
                          <h3>Library Management System</h3>
                      </div>
                      <div className="project-card-body">
                          <p>A C#-based desktop software solution built to automate administrative tasks in libraries.</p>
                          <p>Includes features to catalog books, manage checkouts, register members, track overdue materials, and query databases.</p>
                          <div className="project-tags">
                              <span>C#</span>
                              <span>.NET Windows Forms</span>
                              <span>SQL Server</span>
                          </div>
                      </div>
                  </div>
                  {/* Project 6: Event Management System */}
                  <div className="project-card" data-category="web">
                      <div className="project-badge">Web</div>
                      <div className="project-card-header">
                          <i className="fa-solid fa-calendar-check proj-icon"></i>
                          <h3>Event Management System</h3>
                      </div>
                      <div className="project-card-body">
                          <p>A web application built to facilitate seamless event creation, management, and online registrations.</p>
                          <p>Enables organizers to publish schedules, track participant counts, and allow users to sign up for public and private events.</p>
                          <div className="project-tags">
                              <span>HTML5 / CSS3</span>
                              <span>JavaScript</span>
                              <span>PHP</span>
                              <span>MySQL</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section section">
          <div className="container">
              <div className="section-header">
                  <span className="section-tag">Get in Touch</span>
                  <h2 className="section-title">Contact Me</h2>
                  <div className="section-divider"></div>
              </div>
              <div className="contact-grid">
                  <div className="contact-info-card">
                      <h3>Contact Information</h3>
                      <p>Have an interesting project or opportunities you'd like to discuss? Reach out and let's connect!</p>
                      
                      <div className="contact-details">
                          <div className="contact-detail-item">
                              <div className="contact-icon"><i className="fa-solid fa-envelope"></i></div>
                              <div className="contact-text">
                                  <span>Email</span>
                                  <a href="mailto:nadishanvithanaarachchi@gmail.com">nadishanvithanaarachchi@gmail.com</a>
                              </div>
                          </div>
                          <div className="contact-detail-item">
                              <div className="contact-icon"><i className="fa-solid fa-phone"></i></div>
                              <div className="contact-text">
                                  <span>Phone</span>
                                  <a href="tel:0712077697">0712077697</a>
                              </div>
                          </div>
                          <div className="contact-detail-item">
                              <div className="contact-icon"><i className="fa-solid fa-map-pin"></i></div>
                              <div className="contact-text">
                                  <span>Location</span>
                                  <p>Matale, Sri Lanka</p>
                              </div>
                          </div>
                      </div>
                      <div className="contact-socials">
                          <a href="https://github.com/viraj918449" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                          <a href="https://www.linkedin.com/in/nadishan-vithanaarachchi-62b826325" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="footer">
          <div className="container footer-container">
              <p>&copy; 2026. All Rights Reserved.</p>
          </div>
      </footer>
      <a href="#hero" className="back-to-top" id="back-to-top" aria-label="Back to Top">
          <i className="fa-solid fa-arrow-up"></i>
      </a>
    </div>
  );
}