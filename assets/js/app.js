/**
 * Priority Group - Modern Rebrand Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const header = document.querySelector('.site-header');
  const simGoal = document.getElementById('sim-goal');
  const simAge = document.getElementById('sim-age');
  const simAgeVal = document.getElementById('sim-age-val');
  const simAmount = document.getElementById('sim-amount');
  const simAmountVal = document.getElementById('sim-amount-val');
  const simCurrency = document.getElementById('sim-currency');
  const simProjection = document.getElementById('sim-projection');
  const simTaxBenefit = document.getElementById('sim-tax-benefit');
  const simWhatsappBtn = document.getElementById('sim-whatsapp-btn');

  // Contact & Career Modals
  const careerModal = document.getElementById('career-modal');
  const diagModal = document.getElementById('diag-modal');
  const openCareerBtns = document.querySelectorAll('.open-career-modal');
  const openDiagBtns = document.querySelectorAll('.open-diag-modal');
  const closeModals = document.querySelectorAll('.modal-close, .modal-backdrop');

  // Mobile Menu
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  /* -------------------------------------------------------------------------
     1. Header Scroll Shadow
     ------------------------------------------------------------------------- */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* -------------------------------------------------------------------------
     2. Interactive Financial Simulator Logic
     ------------------------------------------------------------------------- */
  function updateSimulation() {
    if (!simAge || !simAmount) return;

    const currentAge = parseInt(simAge.value, 10);
    const monthlyContribution = parseInt(simAmount.value, 10);
    const currency = simCurrency ? simCurrency.value : 'USD';
    const goal = simGoal ? simGoal.value : 'retiro';

    if (simAgeVal) simAgeVal.textContent = `${currentAge} años`;
    if (simAmountVal) {
      simAmountVal.textContent = currency === 'USD' 
        ? `U$S ${monthlyContribution.toLocaleString()}` 
        : `$ ${monthlyContribution.toLocaleString()}`;
    }

    // Years until retirement (assumed age 65) or project (15 years)
    const years = Math.max(5, 65 - currentAge);
    const totalMonths = years * 12;
    
    // Average conservative annual return of index life / retirement plans (around 5.5% net)
    const monthlyRate = 0.055 / 12;
    
    // Future Value Formula: FV = P * [((1 + r)^n - 1) / r]
    let futureValue = monthlyContribution * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
    
    if (goal === 'patrimonial') {
      futureValue = monthlyContribution * 12; // Annual coverage indication
    }

    if (simProjection) {
      simProjection.textContent = currency === 'USD'
        ? `U$S ${Math.round(futureValue).toLocaleString()}`
        : `$ ${Math.round(futureValue).toLocaleString()}`;
    }

    // Tax benefit estimation (deducción impositiva Ganancias en Argentina para Vida/Retiro)
    if (simTaxBenefit) {
      if (goal === 'retiro' || goal === 'vida') {
        simTaxBenefit.style.display = 'flex';
        simTaxBenefit.innerHTML = `<span>⚡</span> <span><strong>Deducción Impositiva Activa:</strong> Podés deducir este aporte del Impuesto a las Ganancias.</span>`;
      } else {
        simTaxBenefit.style.display = 'none';
      }
    }

    // Dynamic WhatsApp link with prefilled consultation text
    if (simWhatsappBtn) {
      const phoneNumber = "5491121526450";
      const goalText = simGoal ? simGoal.options[simGoal.selectedIndex].text : 'Planificación Financiera';
      const message = `Hola Priority Group, estuve usando el simulador web. Tengo ${currentAge} años y me interesa asesorarme sobre ${goalText} con un aporte estimado de ${currency} ${monthlyContribution}/mes. ¿Podemos coordinar una entrevista sin cargo?`;
      const encodedMsg = encodeURIComponent(message);
      simWhatsappBtn.href = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
    }
  }

  // Event Listeners for Simulator
  if (simAge) simAge.addEventListener('input', updateSimulation);
  if (simAmount) simAmount.addEventListener('input', updateSimulation);
  if (simGoal) simGoal.addEventListener('change', updateSimulation);
  if (simCurrency) simCurrency.addEventListener('change', updateSimulation);

  // Initialize Simulator on load
  updateSimulation();

  /* -------------------------------------------------------------------------
     3. Modal Triggers
     ------------------------------------------------------------------------- */
  openCareerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (careerModal) careerModal.classList.add('active');
    });
  });

  openDiagBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (diagModal) diagModal.classList.add('active');
    });
  });

  closeModals.forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop') || e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
        if (careerModal) careerModal.classList.remove('active');
        if (diagModal) diagModal.classList.remove('active');
      }
    });
  });

  // Close modals on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (careerModal) careerModal.classList.remove('active');
      if (diagModal) diagModal.classList.remove('active');
      if (mobileNav) mobileNav.classList.remove('active');
    }
  });

  /* -------------------------------------------------------------------------
     4. Career & Contact Form Submissions
     ------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const phone = document.getElementById('contact-phone').value;
      const service = document.getElementById('contact-service').value;
      const msg = document.getElementById('contact-msg').value;

      const whatsappText = encodeURIComponent(
        `Hola Priority Group! Mi nombre es ${name}. Me contacto desde la web por ${service}. Tel: ${phone}, Email: ${email}. Mensaje: ${msg}`
      );
      window.open(`https://wa.me/5491121526450?text=${whatsappText}`, '_blank');
      contactForm.reset();
      alert('¡Gracias por tu mensaje! Te redireccionamos a WhatsApp para una atención inmediata con un asesor.');
    });
  }

  const careerForm = document.getElementById('career-form');
  if (careerForm) {
    careerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('career-name').value;
      const phone = document.getElementById('career-phone').value;
      const linkedin = document.getElementById('career-linkedin').value;

      const whatsappText = encodeURIComponent(
        `Hola equipo de RRHH de Priority Group! Me gustaría postularme a la red de asesores. Mi nombre es ${name}. Tel: ${phone}. Perfil LinkedIn / CV: ${linkedin}`
      );
      window.open(`https://wa.me/5491121526450?text=${whatsappText}`, '_blank');
      if (careerModal) careerModal.classList.remove('active');
      careerForm.reset();
      alert('¡Excelente! Recibimos tu postulación. Te conectamos por WhatsApp con el área de Talento.');
    });
  }

  /* -------------------------------------------------------------------------
     5. Mobile Navigation Toggle
     ------------------------------------------------------------------------- */
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('active');
    });
  }

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        if (mobileNav) mobileNav.classList.remove('active');
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
});
