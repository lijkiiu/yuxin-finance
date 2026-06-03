/* ============================================================
   form.js — Booking form validation & submission
   Only loaded on booking.html
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  var form = document.getElementById('bookingForm');
  if (!form) return;

  /* ========== DOM References ========== */
  var fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    service: document.getElementById('service'),
    date: document.getElementById('date'),
    message: document.getElementById('message')
  };

  var messageCharCount = document.getElementById('messageCharCount');
  var successMessage = document.getElementById('successMessage');

  /* ========== Set min date to tomorrow ========== */
  if (fields.date) {
    var tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    var yyyy = tomorrow.getFullYear();
    var mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    var dd = String(tomorrow.getDate()).padStart(2, '0');
    fields.date.setAttribute('min', yyyy + '-' + mm + '-' + dd);
  }

  /* ========== Validation Rules ========== */
  var validators = {
    name: function (value) {
      if (!value || value.trim().length < 2) return 'Please enter your full name (at least 2 characters).';
      if (value.trim().length > 100) return 'Name must be under 100 characters.';
      return '';
    },
    email: function (value) {
      if (!value || !value.trim()) return 'Please enter your email address.';
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) return 'Please enter a valid email address (e.g., name@example.com).';
      return '';
    },
    phone: function (value) {
      if (!value || !value.trim()) return 'Please enter your phone number.';
      var digits = value.replace(/\D/g, '');
      if (digits.length < 7) return 'Please enter a valid phone number.';
      return '';
    },
    service: function (value) {
      if (!value || value === '') return 'Please select a service you are interested in.';
      return '';
    },
    date: function (value) {
      if (!value) return 'Please select a preferred date.';
      var selected = new Date(value + 'T00:00:00');
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected <= today) return 'Please select a date from tomorrow onwards.';
      return '';
    },
    message: function (value) {
      if (value && value.length > 500) return 'Message must be under 500 characters.';
      return '';
    }
  };

  /* ========== Show / Clear Error ========== */
  function showError(fieldId, message) {
    var field = fields[fieldId];
    var errorEl = document.getElementById(fieldId + 'Error');
    if (field) {
      if (message) {
        field.classList.add('invalid');
        field.classList.remove('valid');
      } else {
        field.classList.remove('invalid');
        field.classList.add('valid');
      }
    }
    if (errorEl) {
      errorEl.textContent = message;
      if (message) {
        errorEl.classList.add('visible');
      } else {
        errorEl.classList.remove('visible');
      }
    }
  }

  /* ========== Validate Single Field ========== */
  function validateField(fieldId) {
    var field = fields[fieldId];
    if (!field) return true;
    var error = validators[fieldId](field.value);
    showError(fieldId, error);
    return !error;
  }

  /* ========== Real-time Validation on Blur/Change ========== */
  Object.keys(fields).forEach(function (key) {
    var field = fields[key];
    if (!field) return;
    field.addEventListener('blur', function () {
      validateField(key);
    });
    field.addEventListener('input', function () {
      // Clear error on typing, but re-validate only if already touched
      if (field.classList.contains('invalid') || field.classList.contains('valid')) {
        validateField(key);
      }
    });
  });

  /* ========== Message Character Counter ========== */
  if (fields.message && messageCharCount) {
    fields.message.addEventListener('input', function () {
      var remaining = 500 - this.value.length;
      messageCharCount.textContent = remaining + ' characters remaining';
      if (remaining < 50) {
        messageCharCount.style.color = '#C62828';
      } else {
        messageCharCount.style.color = '';
      }
      if (this.value.length > 500) {
        showError('message', 'Message must be under 500 characters.');
      } else {
        showError('message', '');
      }
    });
  }

  /* ========== Form Submit ========== */
  form.addEventListener('submit', function (e) {
    var allValid = true;

    // Validate all fields
    Object.keys(fields).forEach(function (key) {
      var valid = validateField(key);
      if (!valid) allValid = false;
    });

    if (!allValid) {
      e.preventDefault();
      // Scroll to first error
      var firstError = form.querySelector('.invalid');
      if (firstError) {
        firstError.focus();
      }
      return;
    }

    // If valid and using FormSubmit.co — let the native POST go through.
    // The form's action="https://formsubmit.co/..." handles the rest.
    // Show a brief loading indicator on the button
    var submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;
    }

    // For demo/development without FormSubmit key configured,
    // the form will still POST. In production, the user will be redirected
    // to the _next URL, so the button reset isn't needed.
  });

  /* ========== Success message detection (also handled in main.js) ========== */
  if (window.location.search.includes('success=true')) {
    if (successMessage) {
      successMessage.classList.add('visible');
      form.style.display = 'none';
    }
  }
});
