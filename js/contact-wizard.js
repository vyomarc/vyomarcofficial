/**
 * Interactive 4-Step WhatsApp Enquiry Wizard for VYOMARC Contact Page
 */
document.addEventListener('DOMContentLoaded', function () {
  const wizard = document.getElementById('contact-wizard');
  if (!wizard) return;

  const STEP_LABELS = {
    1: 'Service',
    2: 'Business',
    3: 'Budget',
    4: 'Preview'
  };

  const state = {
    step: 1,
    service: '',
    businessType: '',
    isCustomBusiness: false,
    customBusiness: '',
    budget: 15000,
    name: '',
    city: ''
  };

  const progressTrack = wizard.querySelector('.wizard-progress-track');
  const progressFill = document.getElementById('wizard-progress-fill');
  const stepCountEl = document.getElementById('wizard-step-count');
  const stepLabelEl = document.getElementById('wizard-step-label');

  const stepEls = Array.from(wizard.querySelectorAll('.wizard-step'));
  const servicePills = Array.from(wizard.querySelectorAll('.wizard-service-pill'));
  const businessPills = Array.from(wizard.querySelectorAll('.wizard-business-pill'));

  const customBusinessWrap = document.getElementById('wizard-custom-business-wrap');
  const customBusinessInput = document.getElementById('wizard-custom-business-input');

  const budgetSlider = document.getElementById('wizard-budget-slider');
  const budgetInput = document.getElementById('wizard-budget-input');
  const nameInput = document.getElementById('wizard-name-input');
  const cityInput = document.getElementById('wizard-city-input');

  const actionsBar = document.getElementById('wizard-actions');
  const backBtn = document.getElementById('wizard-back-btn');
  const nextBtn = document.getElementById('wizard-next-btn');
  const editBtn = document.getElementById('wizard-edit-btn');

  const previewService = document.getElementById('preview-service');
  const previewBusiness = document.getElementById('preview-business');
  const previewBudget = document.getElementById('preview-budget');
  const previewIdentity = document.getElementById('preview-identity');
  const waCtaBtn = document.getElementById('wizard-wa-cta');

  function formatINR(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return '0';
    return num.toLocaleString('en-IN');
  }

  function getResolvedBusinessType() {
    if (state.isCustomBusiness) {
      return state.customBusiness.trim();
    }
    return state.businessType.trim();
  }

  function isStepValid(stepNumber) {
    if (stepNumber === 1) {
      return state.service.trim().length > 0;
    }
    if (stepNumber === 2) {
      if (state.isCustomBusiness) {
        return state.customBusiness.trim().length > 0;
      }
      return state.businessType.trim().length > 0;
    }
    if (stepNumber === 3) {
      const budgetNum = Number(state.budget);
      return state.name.trim().length > 0 && Number.isFinite(budgetNum) && budgetNum > 0;
    }
    return true;
  }

  function updateValidationState() {
    if (!nextBtn) return;
    nextBtn.disabled = !isStepValid(state.step);
  }

  function updateSliderBackground() {
    if (!budgetSlider) return;
    const min = Number(budgetSlider.min) || 5000;
    const max = Number(budgetSlider.max) || 100000;
    const val = Math.min(Math.max(Number(budgetSlider.value) || min, min), max);
    const pct = ((val - min) / (max - min)) * 100;
    budgetSlider.style.setProperty('--slider-pct', pct + '%');
  }

  function updatePreview() {
    const formattedBudget = formatINR(state.budget);
    const resolvedBusiness = getResolvedBusinessType();
    const cleanName = state.name.trim();
    const cleanCity = state.city.trim();

    if (previewService) previewService.textContent = state.service || '-';
    if (previewBusiness) previewBusiness.textContent = resolvedBusiness || '-';
    if (previewBudget) previewBudget.textContent = '\u20B9' + formattedBudget;
    if (previewIdentity) {
      previewIdentity.textContent = cleanCity ? cleanName + ' (' + cleanCity + ')' : cleanName;
    }

    if (waCtaBtn) {
      const lines = [
        'Hello VYOMARC Technologies, I would like to enquire about a project:',
        'Name: ' + cleanName
      ];
      if (cleanCity) {
        lines.push('City: ' + cleanCity);
      }
      lines.push('Service: ' + state.service);
      lines.push('Business Type: ' + resolvedBusiness);
      lines.push('Estimated Budget: \u20B9' + formattedBudget);

      waCtaBtn.href = 'https://wa.me/918252702699?text=' + encodeURIComponent(lines.join('\n'));
    }
  }

  function renderStep() {
    const pct = state.step * 25;
    if (progressFill) {
      progressFill.style.width = pct + '%';
    }
    if (progressTrack) {
      progressTrack.setAttribute('aria-valuenow', String(pct));
    }
    if (stepCountEl) {
      stepCountEl.textContent = 'Step ' + state.step + ' of 4';
    }
    if (stepLabelEl) {
      stepLabelEl.textContent = STEP_LABELS[state.step] || '';
    }

    stepEls.forEach(function (el) {
      const num = Number(el.getAttribute('data-step'));
      const active = num === state.step;
      el.hidden = !active;
      el.classList.toggle('is-active', active);
    });

    if (actionsBar) {
      actionsBar.hidden = state.step === 4;
    }
    if (backBtn) {
      backBtn.hidden = state.step === 1;
    }

    if (state.step === 4) {
      updatePreview();
    }

    updateValidationState();
  }

  // Step 1: Service Selection
  servicePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      const selected = pill.getAttribute('data-service') || '';
      state.service = selected;
      servicePills.forEach(function (btn) {
        const isCurrent = btn === pill;
        btn.classList.toggle('is-selected', isCurrent);
        btn.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
      });
      updateValidationState();
    });
  });

  // Step 2: Business Type Selection
  businessPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      const selected = pill.getAttribute('data-business') || '';
      businessPills.forEach(function (btn) {
        const isCurrent = btn === pill;
        btn.classList.toggle('is-selected', isCurrent);
        btn.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
      });

      if (selected === '__custom__') {
        state.isCustomBusiness = true;
        state.businessType = '';
        if (customBusinessWrap) {
          customBusinessWrap.hidden = false;
        }
        if (customBusinessInput) {
          customBusinessInput.focus();
        }
      } else {
        state.isCustomBusiness = false;
        state.businessType = selected;
        if (customBusinessWrap) {
          customBusinessWrap.hidden = true;
        }
      }
      updateValidationState();
    });
  });

  if (customBusinessInput) {
    customBusinessInput.addEventListener('input', function () {
      state.customBusiness = customBusinessInput.value;
      updateValidationState();
    });
  }

  // Step 3: Two-Way Synced Budget Slider + Number Input
  if (budgetSlider && budgetInput) {
    budgetSlider.addEventListener('input', function () {
      const val = Number(budgetSlider.value) || 5000;
      state.budget = val;
      budgetInput.value = String(val);
      updateSliderBackground();
      updateValidationState();
    });

    budgetInput.addEventListener('input', function () {
      const raw = budgetInput.value.trim();
      if (!raw) {
        state.budget = 0;
        updateValidationState();
        return;
      }
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        state.budget = Math.round(parsed);
        const min = Number(budgetSlider.min) || 5000;
        const max = Number(budgetSlider.max) || 100000;
        const clamped = Math.min(Math.max(state.budget, min), max);
        budgetSlider.value = String(clamped);
        updateSliderBackground();
      } else {
        state.budget = 0;
      }
      updateValidationState();
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', function () {
      state.name = nameInput.value;
      updateValidationState();
    });
  }

  if (cityInput) {
    cityInput.addEventListener('input', function () {
      state.city = cityInput.value;
    });
  }

  // Navigation buttons
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (!isStepValid(state.step)) return;
      if (state.step < 4) {
        state.step += 1;
        renderStep();
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', function () {
      if (state.step > 1) {
        state.step -= 1;
        renderStep();
      }
    });
  }

  if (editBtn) {
    editBtn.addEventListener('click', function () {
      state.step = 3;
      renderStep();
    });
  }

  updateSliderBackground();
  renderStep();
});
