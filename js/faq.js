/* ============================================================
   faq.js — FAQ accordion with ARIA support
   Only loaded on case-studies.html
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  var faqContainer = document.querySelector('.faq');
  if (!faqContainer) return;

  var faqItems = faqContainer.querySelectorAll('.faq-item');

  /* ========== Initialize: collapse all answers ========== */
  faqItems.forEach(function (item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');

    if (!question || !answer) return;

    // Ensure ARIA attributes
    question.setAttribute('aria-expanded', 'false');
    var answerId = answer.id;
    if (answerId) {
      question.setAttribute('aria-controls', answerId);
    }
    answer.classList.remove('is-open');
  });

  /* ========== Toggle handler ========== */
  faqContainer.addEventListener('click', function (e) {
    var question = e.target.closest('.faq-question');
    if (!question) return;

    var item = question.closest('.faq-item');
    var answer = item.querySelector('.faq-answer');
    var isExpanded = question.getAttribute('aria-expanded') === 'true';

    // Optional: close other open items (accordion behavior)
    // Comment this block out if you want multiple items open at once
    faqItems.forEach(function (otherItem) {
      if (otherItem !== item) {
        var otherQuestion = otherItem.querySelector('.faq-question');
        var otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherQuestion) {
          otherQuestion.setAttribute('aria-expanded', 'false');
        }
        if (otherAnswer) {
          otherAnswer.classList.remove('is-open');
        }
      }
    });

    // Toggle current
    if (isExpanded) {
      question.setAttribute('aria-expanded', 'false');
      answer.classList.remove('is-open');
    } else {
      question.setAttribute('aria-expanded', 'true');
      answer.classList.add('is-open');
    }
  });

  /* ========== Keyboard: Enter / Space to toggle ========== */
  faqContainer.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      var question = e.target.closest('.faq-question');
      if (question) {
        e.preventDefault();
        question.click();
      }
    }
  });
});
