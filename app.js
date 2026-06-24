document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     Custom Cursor Tracker
     ========================================================================== */
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  if (cursor && cursorDot) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Smooth cursor interpolation (lerp)
    const renderCursor = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      dotX += (mouseX - dotX) * 0.3;
      dotY += (mouseY - dotY) * 0.3;

      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;

      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    // Hover effect on interactable components
    const hoverElements = document.querySelectorAll('a, button, select, input, textarea, .quiz-option, .portfolio-card, .slider-handle');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        cursorDot.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        cursorDot.classList.remove('hovered');
      });
    });
  }

  /* ==========================================================================
     Sticky Header Scroll State
     ========================================================================== */
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     Mobile Navigation Toggle
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuToggle && mobileMenu) {
    const toggleMenu = () => {
      menuToggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.classList.toggle('overflow-hidden');
    };

    menuToggle.addEventListener('click', toggleMenu);

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  /* ==========================================================================
     Before / After Draggable Slider
     ========================================================================== */
  const slider = document.getElementById('before-after-slider');
  const beforeWrapper = document.getElementById('before-wrapper');
  const beforeImg = beforeWrapper ? beforeWrapper.querySelector('img') : null;
  const sliderHandle = document.getElementById('slider-handle');

  if (slider && beforeWrapper && beforeImg && sliderHandle) {
    let isDragging = false;

    // Synchronize the underlying image width to the container size
    const resizeBeforeImg = () => {
      const sliderWidth = slider.offsetWidth;
      beforeImg.style.width = `${sliderWidth}px`;
    };
    resizeBeforeImg();
    window.addEventListener('resize', resizeBeforeImg);

    // Core drag movement handler
    const moveSlider = (clientX) => {
      const rect = slider.getBoundingClientRect();
      const position = clientX - rect.left;
      let percentage = (position / rect.width) * 100;

      // Restrict percentage inside bounds
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;

      // Update positions
      sliderHandle.style.left = `${percentage}%`;
      beforeWrapper.style.width = `${percentage}%`;
    };

    // Mouse and Touch Event Listeners
    sliderHandle.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveSlider(e.clientX);
    });

    sliderHandle.addEventListener('touchstart', () => isDragging = true);
    window.addEventListener('touchend', () => isDragging = false);

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      moveSlider(e.touches[0].clientX);
    });
  }

  /* ==========================================================================
     Style Quiz Engine & Moodboard Builder
     ========================================================================== */
  const quizFlow = document.getElementById('quiz-flow');
  const quizResult = document.getElementById('quiz-result');
  const quizSteps = document.querySelectorAll('.quiz-step');
  const stepDots = document.querySelectorAll('.step-dot');
  const progressBar = document.getElementById('quiz-progress');
  const prevBtn = document.getElementById('quiz-prev-btn');
  const nextBtn = document.getElementById('quiz-next-btn');
  const restartBtn = document.getElementById('restart-quiz-btn');

  let currentStep = 1;
  const quizAnswers = {
    color: null,
    material: null,
    layout: null
  };

  // Setup quiz result details
  const styleProfiles = {
    japandi: {
      title: "Japandi Minimalist",
      description: "A serene fusion of Japanese wabi-sabi simplicity and Scandinavian cozy functionalism. You prefer raw textures, organic materials, and clean layout patterns that clear the mind and prioritize peaceful comfort.",
      bullets: [
        "Tactile natural wood accents (Ash, Oak, Bamboo)",
        "Low-profile organic furniture silhouettes",
        "Wabi-sabi pottery, earthy matte colors, beige fabrics",
        "Biophilic lighting and integrated interior greens"
      ],
      palette: ["#F2EDE4", "#DFD4C6", "#BFA793", "#82786D", "#3B3835"],
      labels: ["Warm Alabaster", "Sand Bouclé", "Clay Oak", "Earth Umber", "Charcoal Slate"]
    },
    industrial: {
      title: "Refined Modern Industrial",
      description: "A robust design language celebrating exposed structural elements, architectural metals, and deep moody tones. Your layout balances raw concrete textures with polished wood and soft leather to stay cozy.",
      bullets: [
        "Exposed black steel frames & concrete pillars",
        "Deep walnut, brick accents, and weathered leather",
        "Architectural track lights & amber Edison bulbs",
        "Open layout layouts with clean structural zoning"
      ],
      palette: ["#1C1A1A", "#332F2E", "#5E5654", "#A38C7D", "#C49E78"],
      labels: ["Matte Oxide", "Deep Iron", "Concrete Ash", "Taupe Linen", "Raw Cognac"]
    },
    artdeco: {
      title: "Luxurious Modern Art Deco",
      description: "An opulent style prioritizing elegant materials, bold jewel tones, polished metals, and statement furniture geometry. You appreciate spaces designed with architectural drama and artistic expressions.",
      bullets: [
        "Calacatta gold marble countertops & brass trim",
        "Rich jewel velvet textures (Emerald, Navy, Wine)",
        "Symmetrical geometric wall arches & custom paneling",
        "Sculptural lighting installations and vintage statements"
      ],
      palette: ["#0B2B23", "#081E38", "#8C6A3B", "#D1C3B2", "#F9F6F0"],
      labels: ["Emerald Slate", "Imperial Navy", "Burnished Gold", "Warm Travertine", "Ivory Silk"]
    },
    biophilic: {
      title: "Organic Biophilic Sanctuary",
      description: "A design philosophy centered around blending nature with architectural layouts. You favor soft green tones, rattan fixtures, and open natural light shafts that blur the boundary between indoors and outdoors.",
      bullets: [
        "Hanging planters, indoor trees, and living walls",
        "Light woven rattan, bamboo, and unbleached linen",
        "Curved botanical arches and warm pastel highlights",
        "Large bay window settings focused on natural sky illumination"
      ],
      palette: ["#6D7A6B", "#99A397", "#D4CDC3", "#BCA595", "#FFEFE0"],
      labels: ["Moss Green", "Sage Mist", "Warm Linen", "Toasted Cane", "Morning Peach"]
    }
  };

  const updateQuizUI = () => {
    // Show current step and hide others
    quizSteps.forEach(step => {
      step.classList.remove('active');
      if (parseInt(step.dataset.step) === currentStep) {
        step.classList.add('active');
      }
    });

    // Update progress dots
    stepDots.forEach(dot => {
      const stepVal = parseInt(dot.dataset.step);
      dot.classList.remove('active', 'completed');
      if (stepVal === currentStep) {
        dot.classList.add('active');
      } else if (stepVal < currentStep) {
        dot.classList.add('completed');
      }
    });

    // Progress Bar length
    const progressPercent = ((currentStep) / 3) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Disable Back button on step 1
    prevBtn.disabled = currentStep === 1;

    // Handle Next button state
    const currentStepNode = document.querySelector(`.quiz-step[data-step="${currentStep}"]`);
    const selectedOption = currentStepNode.querySelector('.quiz-option.selected');
    nextBtn.disabled = !selectedOption;

    if (currentStep === 3) {
      nextBtn.textContent = "See Results";
    } else {
      nextBtn.textContent = "Next Step";
    }
  };

  // Add click events to quiz options
  const optionButtons = document.querySelectorAll('.quiz-option');
  optionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const parentStep = btn.closest('.quiz-step');
      const stepIndex = parseInt(parentStep.dataset.step);
      
      // Deselect siblings
      parentStep.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
      // Select clicked
      btn.classList.add('selected');

      // Record answer
      const answerVal = btn.dataset.value;
      if (stepIndex === 1) quizAnswers.color = answerVal;
      else if (stepIndex === 2) quizAnswers.material = answerVal;
      else if (stepIndex === 3) quizAnswers.layout = answerVal;

      nextBtn.disabled = false;
    });
  });

  // Next / Prev button actions
  nextBtn.addEventListener('click', () => {
    if (currentStep < 3) {
      currentStep++;
      updateQuizUI();
    } else {
      calculateResult();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateQuizUI();
    }
  });

  const calculateResult = () => {
    let finalStyle = "japandi"; // default

    const c = quizAnswers.color;
    const m = quizAnswers.material;
    const l = quizAnswers.layout;

    // Decision tree rules based on answer combinations
    if (c === "dark-moody" || m === "concrete-metal") {
      finalStyle = "industrial";
    } else if (c === "jewel-tones" || m === "marble-brass" || l === "bold-artistic") {
      finalStyle = "artdeco";
    } else if (c === "organic-greens" || l === "integrated-nature") {
      finalStyle = "biophilic";
    } else {
      finalStyle = "japandi";
    }

    renderQuizResult(finalStyle);
  };

  const renderQuizResult = (styleKey) => {
    const profile = styleProfiles[styleKey];
    
    // Update labels
    document.getElementById('result-style-title').textContent = profile.title;
    document.getElementById('result-style-description').textContent = profile.description;

    // Bullet points
    const bulletsList = document.getElementById('result-style-bullets');
    bulletsList.innerHTML = '';
    profile.bullets.forEach(txt => {
      const li = document.createElement('li');
      li.textContent = txt;
      bulletsList.appendChild(li);
    });

    // Generate Moodboard swatch layouts
    const moodboardGrid = document.getElementById('moodboard-grid');
    moodboardGrid.innerHTML = '';

    profile.palette.forEach((hex, idx) => {
      const item = document.createElement('div');
      item.className = `moodboard-item`;
      
      // Make first item larger for styling rhythm
      if (idx === 0) item.classList.add('item-large');
      if (idx === 3) item.classList.add('item-tall');

      item.style.backgroundColor = hex;
      
      const label = document.createElement('span');
      label.className = 'moodboard-label';
      label.textContent = `${profile.labels[idx]} (${hex})`;
      item.appendChild(label);
      
      moodboardGrid.appendChild(item);
    });

    // Toggle flow vs results
    quizFlow.classList.add('hidden');
    quizResult.classList.remove('hidden');
  };

  restartBtn.addEventListener('click', () => {
    // Reset state
    currentStep = 1;
    quizAnswers.color = null;
    quizAnswers.material = null;
    quizAnswers.layout = null;

    optionButtons.forEach(opt => opt.classList.remove('selected'));
    
    quizResult.classList.add('hidden');
    quizFlow.classList.remove('hidden');
    updateQuizUI();
  });

  // Initialize
  updateQuizUI();


  /* ==========================================================================
     Filterable Portfolio Grid & Fullscreen Lightbox
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  const lightbox = document.getElementById('portfolio-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCat = document.getElementById('lightbox-cat');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxLoc = document.getElementById('lightbox-loc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeFilter = 'all';
  let activeFilteredCards = Array.from(portfolioCards);
  let currentLightboxIndex = 0;

  // Filter functionality
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeFilter = btn.dataset.filter;

      // Filter portfolio items
      portfolioCards.forEach(card => {
        const cat = card.dataset.category;
        card.classList.remove('show');

        // Let layout recalculate then fade in
        setTimeout(() => {
          if (activeFilter === 'all' || cat === activeFilter) {
            card.classList.add('show');
          }
        }, 100);
      });

      // Update lists of matches for Lightbox navigation
      setTimeout(() => {
        activeFilteredCards = Array.from(portfolioCards).filter(c => 
          activeFilter === 'all' || c.dataset.category === activeFilter
        );
      }, 150);
    });
  });

  // Lightbox Modal trigger
  portfolioCards.forEach((card) => {
    card.addEventListener('click', () => {
      currentLightboxIndex = activeFilteredCards.indexOf(card);
      openLightbox(card);
    });
  });

  const openLightbox = (cardNode) => {
    if (!cardNode) return;
    const img = cardNode.querySelector('.portfolio-img');
    const cat = cardNode.querySelector('.portfolio-cat').textContent;
    const title = cardNode.querySelector('.portfolio-item-title').textContent;
    const loc = cardNode.querySelector('.portfolio-item-loc').textContent;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCat.textContent = cat;
    lightboxTitle.textContent = title;
    lightboxLoc.textContent = loc;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
  };

  const closeLightboxModal = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
  };

  lightboxClose.addEventListener('click', closeLightboxModal);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightboxModal();
  });

  // Lightbox Next/Prev nav buttons
  const navigateLightbox = (direction) => {
    if (direction === 'next') {
      currentLightboxIndex = (currentLightboxIndex + 1) % activeFilteredCards.length;
    } else {
      currentLightboxIndex = (currentLightboxIndex - 1 + activeFilteredCards.length) % activeFilteredCards.length;
    }
    openLightbox(activeFilteredCards[currentLightboxIndex]);
  };

  lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
  lightboxNext.addEventListener('click', () => navigateLightbox('next'));

  // Keyboard navigation for accessibility
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightboxModal();
    if (e.key === 'ArrowRight') navigateLightbox('next');
    if (e.key === 'ArrowLeft') navigateLightbox('prev');
  });


  /* ==========================================================================
     Testimonials Slider Carousel
     ========================================================================== */
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
  const prevTestimonialBtn = document.getElementById('prev-testimonial');
  const nextTestimonialBtn = document.getElementById('next-testimonial');
  
  let currentTestimonialIndex = 0;
  let testimonialInterval = null;

  const showTestimonial = (index) => {
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    testimonialDots.forEach(dot => dot.classList.remove('active'));

    currentTestimonialIndex = index;
    testimonialSlides[currentTestimonialIndex].classList.add('active');
    testimonialDots[currentTestimonialIndex].classList.add('active');
  };

  const nextTestimonial = () => {
    let nextIdx = (currentTestimonialIndex + 1) % testimonialSlides.length;
    showTestimonial(nextIdx);
  };

  const prevTestimonial = () => {
    let prevIdx = (currentTestimonialIndex - 1 + testimonialSlides.length) % testimonialSlides.length;
    showTestimonial(prevIdx);
  };

  if (prevTestimonialBtn && nextTestimonialBtn) {
    nextTestimonialBtn.addEventListener('click', () => {
      nextTestimonial();
      resetTestimonialInterval();
    });

    prevTestimonialBtn.addEventListener('click', () => {
      prevTestimonial();
      resetTestimonialInterval();
    });

    testimonialDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index);
        showTestimonial(index);
        resetTestimonialInterval();
      });
    });

    // Start auto slide
    const startTestimonialInterval = () => {
      testimonialInterval = setInterval(nextTestimonial, 6000);
    };

    const resetTestimonialInterval = () => {
      clearInterval(testimonialInterval);
      startTestimonialInterval();
    };

    startTestimonialInterval();
  }


  /* ==========================================================================
     Contact Form & Slider value syncing
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const formSubmitBtn = document.getElementById('form-submit-btn');
  const budgetRange = document.getElementById('form-budget');
  const budgetVal = document.getElementById('budget-val');

  if (budgetRange && budgetVal) {
    budgetRange.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      
      // Formatting budget values nicely
      if (val >= 300000) {
        budgetVal.textContent = `$300k+`;
      } else if (val >= 100000) {
        const formatK = Math.round(val / 1000);
        budgetVal.textContent = `$${formatK}k - $${formatK + 50}k`;
      } else {
        const formatK = Math.round(val / 1000);
        budgetVal.textContent = `$${formatK}k - $${formatK + 25}k`;
      }
    });
  }

  if (contactForm && formSuccess && formSubmitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show temporary loading indicator
      formSubmitBtn.disabled = true;
      const initialBtnText = formSubmitBtn.innerHTML;
      formSubmitBtn.innerHTML = `<span>Processing Request...</span>`;

      setTimeout(() => {
        // Show success layout screen
        formSuccess.classList.remove('hidden');
        
        // Restore button state
        formSubmitBtn.disabled = false;
        formSubmitBtn.innerHTML = initialBtnText;

        // Reset form
        contactForm.reset();
        if (budgetVal && budgetRange) {
          budgetRange.value = 75000;
          budgetVal.textContent = `$50k - $75k`;
        }

        // Hide success message overlay after a few seconds
        setTimeout(() => {
          formSuccess.classList.add('hidden');
        }, 5000);

      }, 1500);
    });
  }

  /* ==========================================================================
     Smooth Section Navigation Scroll
     ========================================================================== */
  const navLinks = document.querySelectorAll('.nav-link, .scroll-indicator, .btn-nav, .mobile-nav-link');
  const allSections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentActiveSectionId = '';

    allSections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      // Triggers focus 120px before visual scroll enter
      if (window.scrollY >= (sectionTop - 150)) {
        currentActiveSectionId = section.getAttribute('id');
      }
    });

    const activeLink = document.querySelector(`.nav-link[href="#${currentActiveSectionId}"]`);
    if (activeLink) {
      document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
      activeLink.classList.add('active');
    }
  });

});
