/* ===== Prompt Design Course - Main JS ===== */

(function () {
  'use strict';

  // ---- Theme Toggle ----
  function initTheme() {
    const saved = localStorage.getItem('pdc-theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', toggleTheme);
      updateThemeIcon();
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('pdc-theme', next);
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  // ---- Sidebar Toggle ----
  function initSidebar() {
    const btn = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (btn && sidebar) {
      btn.addEventListener('click', function () {
        sidebar.classList.toggle('collapsed');
        sidebar.classList.toggle('open');
      });
    }
    // Mark active lesson
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href && (href.endsWith(currentPage) || href === currentPage)) {
        link.classList.add('active');
      }
    });
    // Apply completion states
    updateSidebarCompletionStates();
  }

  // ---- Progress Tracking ----
  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem('pdc-progress') || '{}');
    } catch (e) {
      return {};
    }
  }

  function setLessonComplete(lessonId) {
    var progress = getProgress();
    progress[lessonId] = true;
    localStorage.setItem('pdc-progress', JSON.stringify(progress));
    updateSidebarCompletionStates();
    updateCardCompletionStates();
  }

  function isLessonComplete(lessonId) {
    return !!getProgress()[lessonId];
  }

  function getCompletedCount() {
    var progress = getProgress();
    return Object.keys(progress).filter(function (k) { return progress[k]; }).length;
  }

  function updateSidebarCompletionStates() {
    document.querySelectorAll('.sidebar-nav a[data-lesson]').forEach(function (link) {
      var id = link.getAttribute('data-lesson');
      if (isLessonComplete(id)) {
        link.classList.add('completed');
      } else {
        link.classList.remove('completed');
      }
    });
  }

  function updateCardCompletionStates() {
    document.querySelectorAll('.lesson-card[data-lesson]').forEach(function (card) {
      var id = card.getAttribute('data-lesson');
      var status = card.querySelector('.card-status');
      if (status) {
        if (isLessonComplete(id)) {
          status.textContent = 'Completed';
          status.classList.add('completed');
        } else {
          status.textContent = 'Not started';
          status.classList.remove('completed');
        }
      }
    });
    // Update hero progress count
    var countEl = document.getElementById('completed-count');
    if (countEl) {
      countEl.textContent = getCompletedCount();
    }
  }

  // ---- Mark Complete Button ----
  function initCompleteButton() {
    var btn = document.querySelector('.btn-complete');
    if (!btn) return;
    var lessonId = btn.getAttribute('data-lesson');
    if (!lessonId) return;

    if (isLessonComplete(lessonId)) {
      btn.textContent = 'Completed';
      btn.classList.add('completed');
    }

    btn.addEventListener('click', function () {
      if (!btn.classList.contains('completed')) {
        setLessonComplete(lessonId);
        btn.textContent = 'Completed';
        btn.classList.add('completed');
      }
    });
  }

  // ---- Copy Buttons ----
  function initCopyButtons() {
    document.querySelectorAll('.btn-copy').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var block = btn.closest('.code-block');
        var code = block ? block.querySelector('pre').textContent : '';
        navigator.clipboard.writeText(code).then(function () {
          btn.textContent = 'Copied!';
          btn.classList.add('copied');
          setTimeout(function () {
            btn.textContent = 'Copy';
            btn.classList.remove('copied');
          }, 1500);
        });
      });
    });
  }

  // ---- Hint Toggles ----
  function initHints() {
    document.querySelectorAll('.btn-hint').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var hint = btn.parentElement.querySelector('.hint-content');
        if (hint) {
          hint.classList.toggle('visible');
          btn.textContent = hint.classList.contains('visible') ? 'Hide Hint' : 'Show Hint';
        }
      });
    });
  }

  // ---- Sample Answer Toggles ----
  function initSampleAnswers() {
    document.querySelectorAll('.btn-sample').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sample = btn.parentElement.querySelector('.sample-content');
        if (sample) {
          sample.classList.toggle('visible');
          btn.textContent = sample.classList.contains('visible') ? 'Hide Sample Answer' : 'Show Sample Answer';
        }
      });
    });
  }

  // ---- Quiz ----
  function initQuizzes() {
    document.querySelectorAll('.quiz').forEach(function (quiz) {
      var correctAnswer = quiz.getAttribute('data-answer');
      quiz.querySelectorAll('input[type="radio"]').forEach(function (radio) {
        radio.addEventListener('change', function () {
          // Reset styles
          quiz.querySelectorAll('.quiz-option').forEach(function (opt) {
            opt.classList.remove('correct', 'incorrect');
          });

          var selected = radio.value;
          var option = radio.closest('.quiz-option');
          var feedback = quiz.querySelector('.quiz-feedback');

          if (selected === correctAnswer) {
            option.classList.add('correct');
            if (feedback) {
              feedback.className = 'quiz-feedback visible correct';
              feedback.textContent = feedback.getAttribute('data-correct') || 'Correct!';
            }
          } else {
            option.classList.add('incorrect');
            // Highlight the correct one
            quiz.querySelectorAll('.quiz-option').forEach(function (opt) {
              var r = opt.querySelector('input[type="radio"]');
              if (r && r.value === correctAnswer) {
                opt.classList.add('correct');
              }
            });
            if (feedback) {
              feedback.className = 'quiz-feedback visible incorrect';
              feedback.textContent = feedback.getAttribute('data-incorrect') || 'Not quite. See the correct answer highlighted above.';
            }
          }
        });
      });
    });
  }

  // ---- Scroll Progress Bar ----
  function initScrollProgress() {
    var bar = document.querySelector('.lesson-progress .progress-fill');
    if (!bar) return;
    window.addEventListener('scroll', function () {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = Math.min(percent, 100) + '%';
    });
  }

  // ---- Persist Exercise Text ----
  function initExercisePersistence() {
    document.querySelectorAll('.exercise-area').forEach(function (textarea) {
      var key = 'pdc-exercise-' + textarea.id;
      var saved = localStorage.getItem(key);
      if (saved && textarea.id) {
        textarea.value = saved;
      }
      textarea.addEventListener('input', function () {
        if (textarea.id) {
          localStorage.setItem(key, textarea.value);
        }
      });
    });
  }

  // ---- Init ----
  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initSidebar();
    initCopyButtons();
    initHints();
    initSampleAnswers();
    initQuizzes();
    initScrollProgress();
    initCompleteButton();
    initExercisePersistence();
    updateCardCompletionStates();
  });
})();
