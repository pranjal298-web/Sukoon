/**
 * SUKOON (सकून) - Mental Wellness Sanctuary
 * Core Application Logic
 * Modular, vanilla JavaScript without build dependencies.
 */

// ==========================================================
// 1. DATA & CONSTANTS
// ==========================================================

// Wellness Assessment 7 Questions (Stress, Anxiety, Mood, Sleep, Energy, Overthinking, Inner Peace)
const QUIZ_QUESTIONS = [
  {
    id: 1,
    category: 'stress',
    title: "1. Overwhelming Obligations",
    question: "Over the last 2 weeks, how often have you felt overwhelmed, rushed, or that life's demands exceed your capacity to cope?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 }
    ]
  },
  {
    id: 2,
    category: 'anxiety',
    title: "2. Nervous Tension & Restlessness",
    question: "How frequently have you felt nervous, restless, on edge, or experienced physical tension in your shoulders or chest?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 }
    ]
  },
  {
    id: 3,
    category: 'mood',
    title: "3. Joy & Vitality",
    question: "How often have you had little interest or pleasure in things you usually enjoy, or felt a cloud of emotional numbness?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 }
    ]
  },
  {
    id: 4,
    category: 'sleep',
    title: "4. Restful Sleep",
    question: "How often have you struggled with falling asleep, waking up frequently during the night, or waking up feeling unrefreshed?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 }
    ]
  },
  {
    id: 5,
    category: 'stress',
    title: "5. Mental Fatigue & Brain Fog",
    question: "Have you felt mentally depleted, finding it difficult to focus, retain thoughts, or finish simple daily routines?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 }
    ]
  },
  {
    id: 6,
    category: 'anxiety',
    title: "6. Overthinking & Future Worry",
    question: "How often do loop thoughts, catastrophic 'what-ifs', or ruminations about past/future events occupy your headspace?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 }
    ]
  },
  {
    id: 7,
    category: 'mood',
    title: "7. Inner Anchor & Ease",
    question: "How often have you felt disconnected from yourself, or struggled to find even a fleeting moment of quiet stillness and comfort?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 }
    ]
  }
];

// Daily Affirmations Collection
const AFFIRMATIONS = [
  {
    text: "I give myself permission to slow down, breathe deeply, and take life one gentle moment at a time.",
    reflection: "Notice where your shoulders are right now. Drop them down. Unclench your jaw. You do not need to carry the whole world today."
  },
  {
    text: "My worth is not defined by my productivity, accomplishments, or how much I push myself.",
    reflection: "You are allowed to exist peacefully without earning your rest. Rest is your birthright, not a reward."
  },
  {
    text: "Emotions are like passing weather; storms feel overwhelming, but the open sky remains intact.",
    reflection: "Whatever turbulence you feel today, remember it is impermanent. Breathe and let the clouds drift through."
  },
  {
    text: "I release the urgent need to figure out everything right now. The next right breath is enough.",
    reflection: "Life unfolds step by step. When the big picture feels staggering, narrow your focus to the single room you are in."
  },
  {
    text: "I treat myself with the same tender forgiveness and patience I offer to someone I deeply love.",
    reflection: "Place a hand over your heart. Notice its faithful rhythm. You are doing the very best you can with what you have."
  },
  {
    text: "It is safe for me to exhale, to loosen my grip, and to trust that quiet peace is possible.",
    reflection: "Inhale gently for 4 seconds, exhale softly for 8 seconds. Notice how your body softens when you let go."
  }
];

// Gratitude Journal Prompts
const JOURNAL_PROMPTS = [
  "What is one quiet moment from today that brought you a sense of calm?",
  "Who is someone whose presence makes this world feel a little softer to live in?",
  "What is one simple sensory comfort (warm tea, soft blanket, cool breeze) you appreciated today?",
  "What is a small difficulty you survived recently that showed your quiet strength?",
  "What is something you can forgive yourself for today?",
  "Look around your room right now: name one object you are grateful to own and why."
];

// Safe Wall Seed Posts
const INITIAL_SAFEWALL_POSTS = [
  {
    id: 'post-1',
    category: 'Anxiety',
    text: "Feeling like everyone else has their life together while I am just pretending and trying not to panic before Monday meetings.",
    timestamp: "2 hours ago",
    reactions: { hugs: 14, notAlone: 23, proud: 5, strength: 11 }
  },
  {
    id: 'post-2',
    category: 'Overthinking',
    text: "Replaying a conversation from 3 days ago for the 100th time. Trying to remind myself that people aren't dissecting my words the way my brain is.",
    timestamp: "5 hours ago",
    reactions: { hugs: 19, notAlone: 31, proud: 8, strength: 16 }
  },
  {
    id: 'post-3',
    category: 'Burnout',
    text: "I used to love my creative projects, but lately even picking up a pen feels exhausting. Giving myself permission to rest without guilt.",
    timestamp: "Yesterday",
    reactions: { hugs: 27, notAlone: 42, proud: 19, strength: 25 }
  },
  {
    id: 'post-4',
    category: 'Hope',
    text: "Took a 10-minute walk outside without my phone today. Heard the birds and felt the sun on my face. A small reminder that peace exists.",
    timestamp: "Yesterday",
    reactions: { hugs: 35, notAlone: 28, proud: 54, strength: 38 }
  }
];

// ==========================================================
// 2. APPLICATION STATE
// ==========================================================
const state = {
  currentTab: 'wellness',
  quiz: {
    currentStep: 0,
    answers: Array(QUIZ_QUESTIONS.length).fill(null),
    isCompleted: false,
    score: 0
  },
  mood: {
    selectedScore: 3,
    selectedTags: [],
    history: []
  },
  journal: {
    currentPromptIndex: 0,
    entries: []
  },
  relax: {
    breathing: {
      isRunning: false,
      stage: 'ready', // 'inhale' (4s), 'hold' (7s), 'exhale' (8s)
      timerSeconds: 4,
      intervalId: null,
      cycles: 0
    },
    audio: {
      ctx: null,
      rain: { isPlaying: false, gainNode: null, noiseNode: null },
      hum: { isPlaying: false, gainNode: null, osc1: null, osc2: null }
    },
    bubbles: {
      poppedCount: 0,
      total: 30
    }
  },
  safewall: {
    filter: 'all',
    posts: []
  }
};

// ==========================================================
// 3. INITIALIZATION & STORAGE HELPERS
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {
  loadSavedData();
  setupLiveTimeBadge();
  setupNavigation();
  initWellnessQuiz();
  initAffirmationCard();
  initMoodTracker();
  initGratitudeJournal();
  initRelaxTools();
  initAICompanion();
  initSafeWall();
  initModals();
});

function loadSavedData() {
  // Load Mood History
  try {
    const savedMoods = localStorage.getItem('sukoon_mood_history');
    if (savedMoods) {
      state.mood.history = JSON.parse(savedMoods);
    } else {
      // Seed friendly history if first visit
      const today = new Date();
      state.mood.history = [
        { date: formatDateShort(new Date(Date.now() - 4 * 86400000)), score: 3, tags: ['Work'], note: 'Steady workday' },
        { date: formatDateShort(new Date(Date.now() - 3 * 86400000)), score: 2, tags: ['Sleep', 'Overthinking'], note: 'Restless night' },
        { date: formatDateShort(new Date(Date.now() - 2 * 86400000)), score: 4, tags: ['Health'], note: 'Evening tea & walk' },
        { date: formatDateShort(new Date(Date.now() - 1 * 86400000)), score: 4, tags: ['Relationships'], note: 'Heartwarming call' }
      ];
      localStorage.setItem('sukoon_mood_history', JSON.stringify(state.mood.history));
    }
  } catch (e) {
    console.warn("Storage access notice:", e);
  }

  // Load Journal Entries
  try {
    const savedJournal = localStorage.getItem('sukoon_journal_entries');
    if (savedJournal) {
      state.journal.entries = JSON.parse(savedJournal);
    }
  } catch (e) {
    console.warn(e);
  }

  // Load Safe Wall Posts
  try {
    const savedPosts = localStorage.getItem('sukoon_safewall_posts');
    if (savedPosts) {
      state.safewall.posts = JSON.parse(savedPosts);
    } else {
      state.safewall.posts = [...INITIAL_SAFEWALL_POSTS];
      localStorage.setItem('sukoon_safewall_posts', JSON.stringify(state.safewall.posts));
    }
  } catch (e) {
    state.safewall.posts = [...INITIAL_SAFEWALL_POSTS];
  }
}

function formatDateShort(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function setupLiveTimeBadge() {
  const badgeEl = document.getElementById('current-date-str');
  if (badgeEl) {
    const now = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    badgeEl.textContent = now.toLocaleDateString('en-US', options);
  }
}

// ==========================================================
// 4. NAVIGATION TAB SWITCHER
// ==========================================================

function setupNavigation() {
  const navButtons = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.tab-content');

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Quick 1-Min Pause Button in Header
  const quickBreatheBtn = document.getElementById('quick-breathe-btn');
  if (quickBreatheBtn) {
    quickBreatheBtn.addEventListener('click', () => {
      switchTab('relax');
      const startBreathe = document.getElementById('start-breathing-btn');
      if (startBreathe && !state.relax.breathing.isRunning) {
        startBreathe.click();
      }
    });
  }
}

function switchTab(tabId) {
  state.currentTab = tabId;
  const navButtons = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.tab-content');

  navButtons.forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active', 'bg-sage-500', 'text-white');
      btn.classList.remove('text-slate-600');
    } else {
      btn.classList.remove('active', 'bg-sage-500', 'text-white');
      btn.classList.add('text-slate-600');
    }
  });

  sections.forEach(sec => {
    if (sec.id === `tab-${tabId}`) {
      sec.classList.remove('hidden');
      setTimeout(() => sec.classList.remove('opacity-0'), 10);
    } else {
      sec.classList.add('hidden');
    }
  });

  // If switched to mood tab, redraw Chart.js to adapt to container size
  if (tabId === 'mood' && window.moodChartInstance) {
    window.moodChartInstance.resize();
  }

  // Scroll smoothly to top of main view
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================================
// 5. TAB 1: WELLNESS CHECK ASSESSMENT (7 QUESTIONS)
// ==========================================================

function initWellnessQuiz() {
  renderQuizQuestion();

  const prevBtn = document.getElementById('quiz-prev-btn');
  const retakeBtn = document.getElementById('retake-assessment-btn');
  const restartBtn = document.getElementById('quiz-restart-btn');
  const printBtn = document.getElementById('print-report-btn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (state.quiz.currentStep > 0) {
        state.quiz.currentStep--;
        renderQuizQuestion();
      }
    });
  }

  if (retakeBtn) {
    retakeBtn.addEventListener('click', restartQuiz);
  }
  if (restartBtn) {
    restartBtn.addEventListener('click', restartQuiz);
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

function renderQuizQuestion() {
  const container = document.getElementById('quiz-container');
  const resultsContainer = document.getElementById('quiz-results');
  const prevBtn = document.getElementById('quiz-prev-btn');
  const progressBar = document.getElementById('quiz-progress-bar');
  const stepLabel = document.getElementById('quiz-step-label');
  const restartBtn = document.getElementById('quiz-restart-btn');

  if (!container) return;

  if (state.quiz.isCompleted) {
    container.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    if (restartBtn) restartBtn.classList.remove('hidden');
    renderQuizResults();
    return;
  }

  container.classList.remove('hidden');
  resultsContainer.classList.add('hidden');
  if (restartBtn) restartBtn.classList.add('hidden');

  const q = QUIZ_QUESTIONS[state.quiz.currentStep];
  const total = QUIZ_QUESTIONS.length;
  const progressPct = ((state.quiz.currentStep + 1) / total) * 100;

  if (progressBar) progressBar.style.width = `${progressPct}%`;
  if (stepLabel) stepLabel.textContent = `${state.quiz.currentStep + 1} of ${total}`;
  if (prevBtn) prevBtn.disabled = state.quiz.currentStep === 0;

  const currentSelection = state.quiz.answers[state.quiz.currentStep];

  let html = `
    <div class="space-y-4">
      <span class="text-xs font-semibold text-sage-600 bg-sage-50 px-2.5 py-1 rounded-full border border-sage-200">${q.title}</span>
      <h3 class="text-xl sm:text-2xl font-serif font-bold text-slate-800 leading-snug">${q.question}</h3>
      <p class="text-xs text-slate-400">Select the option that best reflects your recent lived experience:</p>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
  `;

  q.options.forEach((opt, idx) => {
    const isSelected = currentSelection === opt.score;
    const activeClasses = isSelected 
      ? 'border-sage-500 bg-sage-50/80 ring-2 ring-sage-400/40 text-sage-900 font-semibold' 
      : 'border-slate-200 bg-white/70 hover:border-sage-300 hover:bg-slate-50 text-slate-700';

    html += `
      <button type="button" class="quiz-option-btn text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between ${activeClasses}" data-score="${opt.score}">
        <span class="text-sm">${opt.text}</span>
        <span class="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-xs ${isSelected ? 'bg-sage-500 text-white border-sage-500' : 'text-slate-400'}">
          ${isSelected ? '✓' : idx + 1}
        </span>
      </button>
    `;
  });

  html += `
      </div>
    </div>
  `;

  container.innerHTML = html;

  // Add click handlers
  const optionBtns = container.querySelectorAll('.quiz-option-btn');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const score = parseInt(btn.getAttribute('data-score'), 10);
      selectQuizOption(score);
    });
  });
}

function selectQuizOption(score) {
  state.quiz.answers[state.quiz.currentStep] = score;

  if (state.quiz.currentStep < QUIZ_QUESTIONS.length - 1) {
    state.quiz.currentStep++;
    renderQuizQuestion();
  } else {
    // Complete Quiz
    state.quiz.isCompleted = true;
    calculateQuizScore();
    renderQuizQuestion();
  }
}

function calculateQuizScore() {
  const total = state.quiz.answers.reduce((acc, curr) => acc + (curr || 0), 0);
  state.quiz.score = total;
}

function restartQuiz() {
  state.quiz.currentStep = 0;
  state.quiz.answers = Array(QUIZ_QUESTIONS.length).fill(null);
  state.quiz.isCompleted = false;
  state.quiz.score = 0;
  renderQuizQuestion();
}

function renderQuizResults() {
  const scoreEl = document.getElementById('result-score');
  const titleEl = document.getElementById('result-tier-title');
  const descEl = document.getElementById('result-tier-desc');
  const stressEl = document.getElementById('cat-stress-score');
  const anxietyEl = document.getElementById('cat-anxiety-score');
  const moodEl = document.getElementById('cat-mood-score');
  const sleepEl = document.getElementById('cat-sleep-score');

  const score = state.quiz.score;
  if (scoreEl) scoreEl.textContent = score;

  let tierTitle = "";
  let tierDesc = "";

  if (score <= 5) {
    tierTitle = "Mild & Well-Grounded (Minimal Tension)";
    tierDesc = "Your responses suggest you have a resilient foundation of calm right now. Continue nourishing your mind with micro-moments of rest, healthy boundaries, and gratitude.";
  } else if (score <= 10) {
    tierTitle = "Mild-to-Moderate Strain (Day-to-Day Tension)";
    tierDesc = "You are carrying common everyday pressures. While you are functioning well, your system is asking for intentional decompression—try paced breathing and prioritizing sleep.";
  } else if (score <= 15) {
    tierTitle = "Moderate Emotional Overload (Fatigue & Strain)";
    tierDesc = "Your nervous system has been absorbing significant stress and emotional fatigue. You deserve gentleness right now. Lighten obligations where possible and confide in someone you trust.";
  } else {
    tierTitle = "Elevated Emotional Load (Deep Exhaustion)";
    tierDesc = "You are holding a very heavy burden right now. Please remember you do not have to struggle in silence. We gently encourage reaching out to a licensed counselor or calling India's free 24/7 Tele-MANAS helpline at 14416.";
  }

  if (titleEl) titleEl.textContent = tierTitle;
  if (descEl) descEl.textContent = tierDesc;

  // Category breakdowns
  const stressSum = (state.quiz.answers[0] || 0) + (state.quiz.answers[4] || 0); // Q1 & Q5
  const anxietySum = (state.quiz.answers[1] || 0) + (state.quiz.answers[5] || 0); // Q2 & Q6
  const moodSum = (state.quiz.answers[2] || 0) + (state.quiz.answers[6] || 0); // Q3 & Q7
  const sleepSum = (state.quiz.answers[3] || 0); // Q4

  if (stressEl) stressEl.textContent = stressSum <= 2 ? "Balanced" : stressSum <= 4 ? "Moderate" : "Elevated";
  if (anxietyEl) anxietyEl.textContent = anxietySum <= 2 ? "Calm" : anxietySum <= 4 ? "Mild Tension" : "Heightened";
  if (moodEl) moodEl.textContent = moodSum <= 2 ? "Steady" : moodSum <= 4 ? "Slight Dip" : "Heavy";
  if (sleepEl) sleepEl.textContent = sleepSum <= 1 ? "Restorative" : sleepSum === 2 ? "Interrupted" : "Restless";

  // Auto-generate 7-Day Self-Care Plan
  renderSelfCarePlan(score);
}

function renderSelfCarePlan(score) {
  const container = document.getElementById('plan-days-container');
  if (!container) return;

  const planItems = [
    { day: "Day 1", task: "Mindful Morning Pause", detail: "Take 3 minutes before checking your phone to do 4-7-8 breathing.", icon: "🌬️" },
    { day: "Day 2", task: "Digital Sunset", detail: "Turn off bright screens 45 minutes before sleep and listen to rain soundscapes.", icon: "🌙" },
    { day: "Day 3", task: "5-4-3-2-1 Sensory Grounding", detail: "Notice 5 things you can see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.", icon: "🍃" },
    { day: "Day 4", task: "Gratitude Micro-Log", detail: "Write down 3 tiny blessings in the Sukoon Gratitude Journal.", icon: "📖" },
    { day: "Day 5", task: "Guilt-Free Boundary", detail: "Say a polite, compassionate 'no' to one non-essential demand on your energy.", icon: "🛡️" },
    { day: "Day 6", task: "Sensory Decompression", detail: "Spend 5 minutes popping digital bubble wrap and resting your eyes.", icon: "🫧" },
    { day: "Day 7", task: "Gentle Self-Compassion Reflection", detail: "Write a short note to yourself thanking your body for carrying you this week.", icon: "🌸" }
  ];

  let html = '';
  planItems.forEach((item, index) => {
    html += `
      <div class="flex items-start gap-3 p-3.5 rounded-2xl bg-white/70 border border-slate-100 hover:border-sage-200 transition-colors">
        <label class="flex items-center gap-3 cursor-pointer select-none w-full">
          <input type="checkbox" class="w-5 h-5 rounded-lg text-sage-600 accent-sage-500 cursor-pointer rounded transition-all mt-0.5">
          <div class="flex-grow">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-sage-700 bg-sage-50 px-2 py-0.5 rounded-md border border-sage-200">${item.day}</span>
              <span class="text-sm font-semibold text-slate-800">${item.icon} ${item.task}</span>
            </div>
            <p class="text-xs text-slate-500 mt-1">${item.detail}</p>
          </div>
        </label>
      </div>
    `;
  });

  container.innerHTML = html;
}

// Affirmation Flip Card & Shuffle
function initAffirmationCard() {
  const card = document.getElementById('affirmation-card');
  const shuffleBtn = document.getElementById('shuffle-affirmation-btn');
  const textEl = document.getElementById('affirmation-text');
  const refEl = document.getElementById('affirmation-reflection');

  if (card) {
    card.addEventListener('click', () => {
      card.classList.toggle('is-flipped');
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        card.classList.toggle('is-flipped');
      }
    });
  }

  let currentIndex = 0;
  if (shuffleBtn && textEl && refEl) {
    shuffleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % AFFIRMATIONS.length;
      if (card && card.classList.contains('is-flipped')) {
        card.classList.remove('is-flipped');
        setTimeout(() => updateAffirmationContent(currentIndex), 300);
      } else {
        updateAffirmationContent(currentIndex);
      }
    });
  }

  function updateAffirmationContent(idx) {
    const item = AFFIRMATIONS[idx];
    textEl.textContent = `"${item.text}"`;
    refEl.textContent = item.reflection;
  }
}

// ==========================================================
// 6. TAB 2: MOOD & JOURNAL
// ==========================================================

function initMoodTracker() {
  const moodBtns = document.querySelectorAll('.mood-choice-btn');
  const tagBtns = document.querySelectorAll('.trigger-tag');
  const saveMoodBtn = document.getElementById('save-mood-btn');
  const noteInput = document.getElementById('mood-quick-note');
  const clearMoodBtn = document.getElementById('clear-mood-history-btn');

  // Set default selected mood button (3 = Okay)
  moodBtns.forEach(btn => {
    if (parseInt(btn.getAttribute('data-mood'), 10) === state.mood.selectedScore) {
      btn.classList.add('selected');
    }

    btn.addEventListener('click', () => {
      moodBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.mood.selectedScore = parseInt(btn.getAttribute('data-mood'), 10);
    });
  });

  // Trigger tags toggle
  tagBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-tag');
      btn.classList.toggle('selected');
      if (state.mood.selectedTags.includes(tag)) {
        state.mood.selectedTags = state.mood.selectedTags.filter(t => t !== tag);
      } else {
        state.mood.selectedTags.push(tag);
      }
    });
  });

  // Save Mood Log
  if (saveMoodBtn) {
    saveMoodBtn.addEventListener('click', () => {
      const note = noteInput ? noteInput.value.trim() : '';
      const newEntry = {
        date: formatDateShort(new Date()),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        score: state.mood.selectedScore,
        tags: [...state.mood.selectedTags],
        note: note
      };

      state.mood.history.push(newEntry);
      // Keep last 15 entries
      if (state.mood.history.length > 15) {
        state.mood.history.shift();
      }

      try {
        localStorage.setItem('sukoon_mood_history', JSON.stringify(state.mood.history));
      } catch (e) {
        console.warn(e);
      }

      // Reset note input
      if (noteInput) noteInput.value = '';

      // Update Chart
      updateMoodChart();

      // Feedback animation
      saveMoodBtn.innerHTML = `<span>✓</span> Logged!`;
      setTimeout(() => {
        saveMoodBtn.innerHTML = `<span>✓</span> Log Mood`;
      }, 1500);
    });
  }

  // Clear mood history
  if (clearMoodBtn) {
    clearMoodBtn.addEventListener('click', () => {
      if (confirm("Reset your mood chart data?")) {
        state.mood.history = [];
        localStorage.removeItem('sukoon_mood_history');
        updateMoodChart();
      }
    });
  }

  // Initialize Chart.js
  initMoodChart();
}

function initMoodChart() {
  const canvas = document.getElementById('moodChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const labels = state.mood.history.map(item => item.date);
  const dataScores = state.mood.history.map(item => item.score);

  window.moodChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels.length ? labels : ['No Data'],
      datasets: [{
        label: 'Mood Level (1-5)',
        data: dataScores.length ? dataScores : [3],
        borderColor: '#3A6B5C',
        backgroundColor: 'rgba(58, 107, 92, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3A6B5C',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          min: 1,
          max: 5,
          ticks: {
            stepSize: 1,
            callback: function(value) {
              const moodMap = { 1: '😢 1', 2: '🙁 2', 3: '😐 3', 4: '🙂 4', 5: '✨ 5' };
              return moodMap[value] || value;
            }
          },
          grid: {
            color: 'rgba(226, 232, 240, 0.6)'
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#25443A',
          titleFont: { size: 12 },
          bodyFont: { size: 12 },
          padding: 10,
          cornerRadius: 10,
          callbacks: {
            label: function(context) {
              const index = context.dataIndex;
              const entry = state.mood.history[index];
              if (!entry) return `Score: ${context.parsed.y}`;
              let str = `Mood: ${entry.score}/5`;
              if (entry.tags && entry.tags.length) str += ` • ${entry.tags.join(', ')}`;
              if (entry.note) str += `\n"${entry.note}"`;
              return str;
            }
          }
        }
      }
    }
  });
}

function updateMoodChart() {
  if (!window.moodChartInstance) return;

  const labels = state.mood.history.map(item => item.date);
  const dataScores = state.mood.history.map(item => item.score);

  window.moodChartInstance.data.labels = labels.length ? labels : ['Today'];
  window.moodChartInstance.data.datasets[0].data = dataScores.length ? dataScores : [3];
  window.moodChartInstance.update();
}

// Digital Gratitude Journal & Web Speech API Voice-to-Text
function initGratitudeJournal() {
  const promptEl = document.getElementById('journal-current-prompt');
  const shuffleBtn = document.getElementById('shuffle-prompt-btn');
  const textarea = document.getElementById('journal-textarea');
  const charCount = document.getElementById('journal-char-count');
  const speechBtn = document.getElementById('speech-to-text-btn');
  const speechIcon = document.getElementById('speech-icon');
  const speechLabel = document.getElementById('speech-btn-label');
  const speechStatus = document.getElementById('speech-status');
  const saveBtn = document.getElementById('save-journal-btn');

  // Shuffle Prompts
  if (shuffleBtn && promptEl) {
    shuffleBtn.addEventListener('click', () => {
      state.journal.currentPromptIndex = (state.journal.currentPromptIndex + 1) % JOURNAL_PROMPTS.length;
      promptEl.textContent = `"${JOURNAL_PROMPTS[state.journal.currentPromptIndex]}"`;
    });
  }

  // Character counter
  if (textarea && charCount) {
    textarea.addEventListener('input', () => {
      charCount.textContent = `${textarea.value.length} characters`;
    });
  }

  // Web Speech API Voice-to-Text
  let recognition = null;
  let isListening = false;
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      isListening = true;
      if (speechIcon) speechIcon.textContent = '🛑';
      if (speechLabel) speechLabel.textContent = 'Stop Listening';
      if (speechStatus) speechStatus.classList.remove('hidden');
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript && textarea) {
        textarea.value += (textarea.value.length > 0 ? ' ' : '') + finalTranscript;
        charCount.textContent = `${textarea.value.length} characters`;
      }
    };

    recognition.onerror = (e) => {
      console.warn("Speech recognition error:", e.error);
      stopListening();
    };

    recognition.onend = () => {
      stopListening();
    };
  }

  function stopListening() {
    isListening = false;
    if (speechIcon) speechIcon.textContent = '🎙️';
    if (speechLabel) speechLabel.textContent = 'Speak to Write';
    if (speechStatus) speechStatus.classList.add('hidden');
  }

  if (speechBtn) {
    speechBtn.addEventListener('click', () => {
      if (!SpeechRecognition) {
        alert("Speech Recognition is not supported by your current browser. You can type freely into the journal!");
        return;
      }

      if (isListening) {
        recognition.stop();
        stopListening();
      } else {
        try {
          recognition.start();
        } catch (err) {
          console.warn("Error starting speech recognition:", err);
        }
      }
    });
  }

  // Save Journal Entry
  if (saveBtn && textarea) {
    saveBtn.addEventListener('click', () => {
      const text = textarea.value.trim();
      if (!text) {
        alert("Please write or speak a thought before saving.");
        return;
      }

      const activePrompt = promptEl ? promptEl.textContent : "Free reflection";
      const newEntry = {
        id: 'journal-' + Date.now(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        prompt: activePrompt,
        text: text
      };

      state.journal.entries.unshift(newEntry);
      try {
        localStorage.setItem('sukoon_journal_entries', JSON.stringify(state.journal.entries));
      } catch (e) {
        console.warn(e);
      }

      textarea.value = '';
      if (charCount) charCount.textContent = '0 characters';
      renderJournalList();

      saveBtn.innerHTML = `<span>✓</span> Saved!`;
      setTimeout(() => {
        saveBtn.innerHTML = `<span>💾</span> Save Entry`;
      }, 1500);
    });
  }

  renderJournalList();
}

function renderJournalList() {
  const container = document.getElementById('journal-entries-list');
  const countBadge = document.getElementById('journal-count-badge');
  if (!container) return;

  if (countBadge) {
    countBadge.textContent = `${state.journal.entries.length} saved`;
  }

  if (state.journal.entries.length === 0) {
    container.innerHTML = `<p class="text-xs text-slate-400 italic text-center py-4">No reflections written yet. Your sanctuary awaits your words.</p>`;
    return;
  }

  let html = '';
  state.journal.entries.forEach(entry => {
    html += `
      <div class="p-3.5 rounded-2xl bg-white/70 border border-slate-100 space-y-1.5 relative group hover:border-sage-200 transition-all">
        <div class="flex items-center justify-between text-[11px] text-slate-400">
          <span>${entry.date} at ${entry.time}</span>
          <button class="delete-journal-entry text-slate-300 hover:text-rose-500 transition-colors p-1" data-id="${entry.id}" title="Delete entry">
            ✕
          </button>
        </div>
        <p class="text-xs font-semibold text-sage-800 line-clamp-1 italic">${entry.prompt}</p>
        <p class="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">${escapeHtml(entry.text)}</p>
      </div>
    `;
  });

  container.innerHTML = html;

  container.querySelectorAll('.delete-journal-entry').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      state.journal.entries = state.journal.entries.filter(e => e.id !== id);
      try {
        localStorage.setItem('sukoon_journal_entries', JSON.stringify(state.journal.entries));
      } catch (e) {}
      renderJournalList();
    });
  });
}

// ==========================================================
// 7. TAB 3: RELAX & GROUND (BREATHING, SOUNDSCAPES, BUBBLES)
// ==========================================================

function initRelaxTools() {
  initBreathingCircle();
  initSoundscapes();
  initBubbleWrap();
}

// (a) 4-7-8 Breathing Circle
function initBreathingCircle() {
  const startBtn = document.getElementById('start-breathing-btn');
  const resetBtn = document.getElementById('reset-breathing-btn');
  const actionText = document.getElementById('breathe-action-text');
  const timerText = document.getElementById('breathe-timer-text');
  const hintText = document.getElementById('breathe-hint-text');
  const cycleCountEl = document.getElementById('breathing-cycle-count');
  const wrapper = document.querySelector('.glass-card');

  const bState = state.relax.breathing;

  function setStage(stage, duration, action, hint, cssClass) {
    bState.stage = stage;
    bState.timerSeconds = duration;
    if (actionText) actionText.textContent = action;
    if (timerText) timerText.textContent = duration;
    if (hintText) hintText.textContent = hint;

    const ball = document.getElementById('breathe-core-ball');
    const container = ball ? ball.closest('.relative') : null;
    if (container) {
      container.classList.remove('breathing-inhale', 'breathing-hold', 'breathing-exhale');
      if (cssClass) container.classList.add(cssClass);
    }
  }

  function tick() {
    if (bState.timerSeconds > 1) {
      bState.timerSeconds--;
      if (timerText) timerText.textContent = bState.timerSeconds;
    } else {
      // Transition between 4s Inhale -> 7s Hold -> 8s Exhale
      if (bState.stage === 'inhale') {
        setStage('hold', 7, 'Hold', 'Gently retain breath', 'breathing-hold');
      } else if (bState.stage === 'hold') {
        setStage('exhale', 8, 'Exhale', 'Slowly breathe out', 'breathing-exhale');
      } else if (bState.stage === 'exhale') {
        bState.cycles++;
        if (cycleCountEl) cycleCountEl.textContent = `Cycles: ${bState.cycles}`;
        setStage('inhale', 4, 'Inhale', 'Deeply through nose', 'breathing-inhale');
      }
    }
  }

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (bState.isRunning) {
        // Pause
        clearInterval(bState.intervalId);
        bState.isRunning = false;
        startBtn.innerHTML = `<span>▶</span> Resume`;
      } else {
        // Start or Resume
        bState.isRunning = true;
        startBtn.innerHTML = `<span>⏸</span> Pause`;
        if (bState.stage === 'ready' || bState.stage === 'exhale') {
          setStage('inhale', 4, 'Inhale', 'Deeply through nose', 'breathing-inhale');
        }
        bState.intervalId = setInterval(tick, 1000);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearInterval(bState.intervalId);
      bState.isRunning = false;
      bState.cycles = 0;
      if (startBtn) startBtn.innerHTML = `<span>▶</span> Start Exercise`;
      if (cycleCountEl) cycleCountEl.textContent = `Cycles: 0`;
      setStage('ready', 4, 'Ready', 'Tap Start', '');
    });
  }
}

// (b) Web Audio API Ambient Soundscapes (Soft Rain pink noise & Deep Meditation Hum)
function initSoundscapes() {
  const toggleRainBtn = document.getElementById('toggle-rain-btn');
  const rainVolSlider = document.getElementById('rain-volume-slider');
  const rainPlayIcon = document.getElementById('rain-icon-play');
  const rainPauseIcon = document.getElementById('rain-icon-pause');

  const toggleHumBtn = document.getElementById('toggle-hum-btn');
  const humVolSlider = document.getElementById('hum-volume-slider');
  const humPlayIcon = document.getElementById('hum-icon-play');
  const humPauseIcon = document.getElementById('hum-icon-pause');

  function getAudioContext() {
    if (!state.relax.audio.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      state.relax.audio.ctx = new AudioCtx();
    }
    if (state.relax.audio.ctx.state === 'suspended') {
      state.relax.audio.ctx.resume();
    }
    return state.relax.audio.ctx;
  }

  // Soft Rain (Pink / Filtered Noise)
  function startRain() {
    const ctx = getAudioContext();
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    // Pink noise filter algorithm (Paul Kellet's method)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.11; // balance amplitude
      b6 = white * 0.115926;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter to simulate soft raindrops
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000;

    const gainNode = ctx.createGain();
    const vol = rainVolSlider ? parseFloat(rainVolSlider.value) : 0.5;
    gainNode.gain.setValueAtTime(vol * 0.8, ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    whiteNoise.start();

    state.relax.audio.rain.noiseNode = whiteNoise;
    state.relax.audio.rain.gainNode = gainNode;
    state.relax.audio.rain.isPlaying = true;

    if (rainPlayIcon) rainPlayIcon.classList.add('hidden');
    if (rainPauseIcon) rainPauseIcon.classList.remove('hidden');
  }

  function stopRain() {
    if (state.relax.audio.rain.noiseNode) {
      try {
        state.relax.audio.rain.noiseNode.stop();
        state.relax.audio.rain.noiseNode.disconnect();
      } catch (e) {}
    }
    state.relax.audio.rain.isPlaying = false;
    if (rainPlayIcon) rainPlayIcon.classList.remove('hidden');
    if (rainPauseIcon) rainPauseIcon.classList.add('hidden');
  }

  if (toggleRainBtn) {
    toggleRainBtn.addEventListener('click', () => {
      if (state.relax.audio.rain.isPlaying) {
        stopRain();
      } else {
        startRain();
      }
    });
  }

  if (rainVolSlider) {
    rainVolSlider.addEventListener('input', () => {
      if (state.relax.audio.rain.gainNode && state.relax.audio.ctx) {
        state.relax.audio.rain.gainNode.gain.setValueAtTime(parseFloat(rainVolSlider.value) * 0.8, state.relax.audio.ctx.currentTime);
      }
    });
  }

  // Deep Meditation Hum (432Hz & 436Hz Binaural Sine Oscillator)
  function startHum() {
    const ctx = getAudioContext();

    // Dual Oscillators for warm beating drone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(108, ctx.currentTime); // 108Hz harmonic of 432
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(112, ctx.currentTime); // 4Hz theta frequency separation

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 240;

    const gainNode = ctx.createGain();
    const vol = humVolSlider ? parseFloat(humVolSlider.value) : 0.5;
    gainNode.gain.setValueAtTime(vol * 0.35, ctx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start();
    osc2.start();

    state.relax.audio.hum.osc1 = osc1;
    state.relax.audio.hum.osc2 = osc2;
    state.relax.audio.hum.gainNode = gainNode;
    state.relax.audio.hum.isPlaying = true;

    if (humPlayIcon) humPlayIcon.classList.add('hidden');
    if (humPauseIcon) humPauseIcon.classList.remove('hidden');
  }

  function stopHum() {
    if (state.relax.audio.hum.osc1) {
      try {
        state.relax.audio.hum.osc1.stop();
        state.relax.audio.hum.osc2.stop();
        state.relax.audio.hum.osc1.disconnect();
        state.relax.audio.hum.osc2.disconnect();
      } catch (e) {}
    }
    state.relax.audio.hum.isPlaying = false;
    if (humPlayIcon) humPlayIcon.classList.remove('hidden');
    if (humPauseIcon) humPauseIcon.classList.add('hidden');
  }

  if (toggleHumBtn) {
    toggleHumBtn.addEventListener('click', () => {
      if (state.relax.audio.hum.isPlaying) {
        stopHum();
      } else {
        startHum();
      }
    });
  }

  if (humVolSlider) {
    humVolSlider.addEventListener('input', () => {
      if (state.relax.audio.hum.gainNode && state.relax.audio.ctx) {
        state.relax.audio.hum.gainNode.gain.setValueAtTime(parseFloat(humVolSlider.value) * 0.35, state.relax.audio.ctx.currentTime);
      }
    });
  }
}

// (c) Bubble Wrap Pop Grid with Audio Synthesis
function initBubbleWrap() {
  const grid = document.getElementById('bubble-wrap-grid');
  const counterEl = document.getElementById('bubbles-popped-counter');
  const resetBtn = document.getElementById('reset-bubbles-btn');
  const msgEl = document.getElementById('bubble-encourage-msg');

  if (!grid) return;

  function playPopSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      // Pitch drop creates pop illusion
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(500 + Math.random() * 200, now);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.08);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch (e) {}
  }

  function renderBubbles() {
    grid.innerHTML = '';
    state.relax.bubbles.poppedCount = 0;
    updateCounter();

    for (let i = 0; i < state.relax.bubbles.total; i++) {
      const bubble = document.createElement('button');
      bubble.type = 'button';
      bubble.className = 'bubble-item';
      bubble.setAttribute('aria-label', `Bubble ${i + 1}`);

      bubble.addEventListener('click', () => {
        if (!bubble.classList.contains('popped')) {
          bubble.classList.add('popped');
          playPopSound();
          state.relax.bubbles.poppedCount++;
          updateCounter();

          if (state.relax.bubbles.poppedCount === state.relax.bubbles.total) {
            if (msgEl) msgEl.textContent = "🎉 Wonderful! All bubbles popped. Tap reset to enjoy again.";
          }
        }
      });

      grid.appendChild(bubble);
    }
  }

  function updateCounter() {
    if (counterEl) {
      counterEl.textContent = `${state.relax.bubbles.poppedCount} / ${state.relax.bubbles.total}`;
    }
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      renderBubbles();
      if (msgEl) msgEl.textContent = "Click any bubble to pop it!";
    });
  }

  renderBubbles();
}

// ==========================================================
// 8. TAB 4: AI COMPANION (AASHA)
// ==========================================================

function initAICompanion() {
  const container = document.getElementById('chat-messages-container');
  const input = document.getElementById('chat-input-field');
  const sendBtn = document.getElementById('chat-send-btn');
  const clearBtn = document.getElementById('clear-chat-btn');
  const chips = document.querySelectorAll('.chat-chip');

  function addMessage(sender, text, actionButtons = []) {
    if (!container) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `flex items-start space-x-3 ${sender === 'user' ? 'justify-end chat-msg-user' : 'chat-msg-bot'}`;

    if (sender === 'bot') {
      let actionHtml = '';
      if (actionButtons.length > 0) {
        actionHtml = '<div class="pt-2 flex flex-wrap gap-2 mt-2 border-t border-slate-100">';
        actionButtons.forEach(btn => {
          actionHtml += `<button class="app-tool-shortcut text-xs bg-sage-50 hover:bg-sage-100 text-sage-800 font-medium px-3 py-1 rounded-full border border-sage-200 transition-colors" data-action="${btn.action}">${btn.label}</button>`;
        });
        actionHtml += '</div>';
      }

      msgDiv.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-sage-500 text-white flex items-center justify-center text-sm shrink-0 shadow-sm">
          🌸
        </div>
        <div class="bg-white rounded-2xl rounded-tl-sm p-4 text-xs sm:text-sm text-slate-800 shadow-sm border border-slate-100 max-w-lg space-y-2">
          <p class="leading-relaxed whitespace-pre-wrap">${text}</p>
          ${actionHtml}
        </div>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="bg-sage-600 text-white rounded-2xl rounded-tr-sm p-3.5 text-xs sm:text-sm shadow-sm max-w-lg leading-relaxed">
          ${escapeHtml(text)}
        </div>
      `;
    }

    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;

    // Attach listener to app tool shortcuts
    msgDiv.querySelectorAll('.app-tool-shortcut').forEach(b => {
      b.addEventListener('click', () => {
        handleChatAction(b.getAttribute('data-action'));
      });
    });
  }

  function handleChatAction(action) {
    if (action === 'goto-breathing') {
      switchTab('relax');
      const startBreathe = document.getElementById('start-breathing-btn');
      if (startBreathe && !state.relax.breathing.isRunning) startBreathe.click();
    } else if (action === 'goto-soundscapes') {
      switchTab('relax');
      const toggleRain = document.getElementById('toggle-rain-btn');
      if (toggleRain && !state.relax.audio.rain.isPlaying) toggleRain.click();
    } else if (action === 'goto-journal') {
      switchTab('mood');
      const text = document.getElementById('journal-textarea');
      if (text) text.focus();
    } else if (action === 'goto-bubbles') {
      switchTab('relax');
    } else if (action === 'goto-quiz') {
      switchTab('wellness');
    }
  }

  function generateAashaResponse(userText) {
    const lower = userText.toLowerCase();

    // 1. Crisis / Safety Check (Immediate priority)
    const crisisWords = ['suicide', 'kill myself', 'end it all', 'hurt myself', 'die', 'cutting', 'hang myself'];
    if (crisisWords.some(w => lower.includes(w))) {
      return {
        text: `I hear your deep pain, and I want you to know with absolute certainty that your life matters profoundly. You do not have to carry this immense weight by yourself.\n\nPlease reach out right now to these caring, free, confidential 24/7 helplines in India:\n\n📞 Tele-MANAS: 14416 or 1800-891-4416\n📞 Kiran Mental Health: 1800-599-0019\n🚨 National Emergency: 112\n\nThere is no shame in reaching out. A trained counselor is ready to listen to you with compassion.`,
        actions: []
      };
    }

    // 2. Anxiety / Panic / Racing Heart
    if (lower.includes('anxi') || lower.includes('panic') || lower.includes('chest') || lower.includes('racing') || lower.includes('scared') || lower.includes('nervous')) {
      return {
        text: `I'm holding space for you. When anxiety spikes, our body triggers a false alarm. Let's send a calming signal to your nervous system together.\n\nTake a slow breath right now. Drop your shoulders away from your ears. Would you like to practice our guided 4-7-8 breathing circle with me?`,
        actions: [
          { label: '🌬️ Start 4-7-8 Breathing', action: 'goto-breathing' },
          { label: '🌧️ Play Rain Soundscape', action: 'goto-soundscapes' }
        ]
      };
    }

    // 3. Sleep / Insomnia
    if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('night') || lower.includes('tired') || lower.includes('exhausted')) {
      return {
        text: `Restless nights can feel so lonely, but please don't fight the sleeplessness. Lying comfortably in the dark with slow breaths still restores your cells.\n\nTry turning down your screen brightness and listening to our deep theta meditation hum or soft rain soundscapes to soothe your brainwaves.`,
        actions: [
          { label: '🧘 Play Deep Meditation Hum', action: 'goto-soundscapes' },
          { label: '🌧️ Play Soft Rain', action: 'goto-soundscapes' }
        ]
      };
    }

    // 4. Stress / Overwhelm / Burnout / Work
    if (lower.includes('stress') || lower.includes('overwhelm') || lower.includes('work') || lower.includes('burnout') || lower.includes('pressure') || lower.includes('deadline')) {
      return {
        text: `You have been carrying so much on your shoulders. It is completely natural to feel overwhelmed when everything demands your attention at once.\n\nRemember: you only need to live this very minute. Everything else can wait. Would popping some bubble wrap or writing down what's cluttering your mind help ground you?`,
        actions: [
          { label: '🫧 Pop Bubble Wrap', action: 'goto-bubbles' },
          { label: '📖 Open Gratitude Journal', action: 'goto-journal' }
        ]
      };
    }

    // 5. Sadness / Loneliness / Heavy
    if (lower.includes('sad') || lower.includes('lonely') || lower.includes('depress') || lower.includes('crying') || lower.includes('heavy') || lower.includes('empty')) {
      return {
        text: `I hear you, and it's okay to not be okay. Sadness doesn't need to be solved instantly; sometimes it just asks to be witnessed with tenderness.\n\nWrap yourself in a warm blanket, drink a sip of water, and remember that you are safe here. Would you like to write a reflection in the journal or check in on the Safe Wall to see that others understand?`,
        actions: [
          { label: '📖 Write in Journal', action: 'goto-journal' },
          { label: '🕯️ Visit Safe Wall', action: 'goto-bubbles' }
        ]
      };
    }

    // 6. Affirmation / Motivation / Encouragement
    if (lower.includes('affirm') || lower.includes('hope') || lower.includes('quote') || lower.includes('peace') || lower.includes('encourage')) {
      return {
        text: `Here is a gentle truth for you today: "You are allowed to be both a masterpiece and a work in progress simultaneously."\n\nCelebrate the quiet fact that you woke up and showed up for yourself today.`,
        actions: [
          { label: '📋 Take Wellness Check', action: 'goto-quiz' },
          { label: '🌬️ Try 4-7-8 Breathing', action: 'goto-breathing' }
        ]
      };
    }

    // Default Empathetic Response
    return {
      text: `Thank you for sharing that with me. Whatever you are experiencing right now, you are navigating it with quiet courage. What would feel most nourishing for your mind in this moment?`,
      actions: [
        { label: '🌬️ 4-7-8 Breathing', action: 'goto-breathing' },
        { label: '🌧️ Calming Soundscape', action: 'goto-soundscapes' },
        { label: '📖 Journal Thoughts', action: 'goto-journal' }
      ]
    };
  }

  function handleSend() {
    const text = input ? input.value.trim() : '';
    if (!text) return;

    addMessage('user', text);
    if (input) input.value = '';

    // Simulate gentle typing latency
    setTimeout(() => {
      const response = generateAashaResponse(text);
      addMessage('bot', response.text, response.actions);
    }, 450);
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', handleSend);
  }
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }

  // Suggestion chips
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const text = chip.getAttribute('data-msg');
      if (input) input.value = text;
      handleSend();
    });
  });

  // Clear chat
  if (clearBtn && container) {
    clearBtn.addEventListener('click', () => {
      container.innerHTML = `
        <div class="flex items-start space-x-3 chat-msg-bot">
          <div class="w-8 h-8 rounded-full bg-sage-500 text-white flex items-center justify-center text-sm shrink-0 shadow-sm">
            🌸
          </div>
          <div class="bg-white rounded-2xl rounded-tl-sm p-4 text-xs sm:text-sm text-slate-800 shadow-sm border border-slate-100 max-w-lg space-y-2">
            <p>Fresh start. I'm here, ready whenever you'd like to share what is on your heart.</p>
          </div>
        </div>
      `;
    });
  }
}

// ==========================================================
// 9. TAB 5: SAFE WALL
// ==========================================================

function initSafeWall() {
  const filterBtns = document.querySelectorAll('.safewall-filter');
  const openModalBtn = document.getElementById('open-post-modal-btn');
  const closeModalBtn = document.getElementById('close-post-modal-btn');
  const cancelModalBtn = document.getElementById('cancel-post-modal-btn');
  const submitThoughtBtn = document.getElementById('submit-thought-btn');
  const modal = document.getElementById('post-thought-modal');
  const modalText = document.getElementById('modal-thought-text');
  const modalTag = document.getElementById('modal-thought-tag');
  const modalCharCount = document.getElementById('modal-char-count');

  // Filter category buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-sage-500', 'text-white');
        b.classList.add('bg-white', 'text-slate-600');
      });
      btn.classList.add('active', 'bg-sage-500', 'text-white');
      btn.classList.remove('bg-white', 'text-slate-600');

      state.safewall.filter = btn.getAttribute('data-filter');
      renderSafeWallFeed();
    });
  });

  // Modal open/close
  if (openModalBtn && modal) {
    openModalBtn.addEventListener('click', () => {
      modal.classList.remove('hidden');
      if (modalText) {
        modalText.value = '';
        modalText.focus();
      }
      if (modalCharCount) modalCharCount.textContent = '0 / 280';
    });
  }

  function hideModal() {
    if (modal) modal.classList.add('hidden');
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', hideModal);
  if (cancelModalBtn) cancelModalBtn.addEventListener('click', hideModal);

  if (modalText && modalCharCount) {
    modalText.addEventListener('input', () => {
      modalCharCount.textContent = `${modalText.value.length} / 280`;
    });
  }

  // Submit Thought
  if (submitThoughtBtn && modalText) {
    submitThoughtBtn.addEventListener('click', () => {
      const text = modalText.value.trim();
      if (!text) {
        alert("Please write your thought before posting.");
        return;
      }

      const tag = modalTag ? modalTag.value : 'Anxiety';
      const newPost = {
        id: 'post-' + Date.now(),
        category: tag,
        text: text,
        timestamp: "Just now",
        reactions: { hugs: 1, notAlone: 1, proud: 0, strength: 0 }
      };

      state.safewall.posts.unshift(newPost);
      try {
        localStorage.setItem('sukoon_safewall_posts', JSON.stringify(state.safewall.posts));
      } catch (e) {}

      hideModal();
      renderSafeWallFeed();
    });
  }

  renderSafeWallFeed();
}

function renderSafeWallFeed() {
  const container = document.getElementById('safewall-feed');
  const countLabel = document.getElementById('safewall-post-count');
  if (!container) return;

  let filtered = state.safewall.posts;
  if (state.safewall.filter !== 'all') {
    filtered = filtered.filter(p => p.category.toLowerCase() === state.safewall.filter.toLowerCase());
  }

  if (countLabel) {
    countLabel.textContent = `${filtered.length} thoughts shared`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 glass-card rounded-3xl p-8">
        <p class="text-sm text-slate-500">No reflections in this category yet.</p>
        <p class="text-xs text-slate-400 mt-1">Be the first to share an anonymous thought with the community.</p>
      </div>
    `;
    return;
  }

  let html = '';
  filtered.forEach(post => {
    html += `
      <div class="glass-card safewall-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span class="font-bold text-sage-700 bg-sage-50 px-2.5 py-0.5 rounded-full border border-sage-200">${post.category}</span>
            <span>${post.timestamp}</span>
          </div>
          <p class="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-wrap">"${escapeHtml(post.text)}"</p>
        </div>

        <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button type="button" class="support-btn px-2.5 py-1 rounded-full bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs border border-slate-200 flex items-center gap-1" data-post-id="${post.id}" data-reaction="hugs">
            <span>🤗 Sending Hugs</span>
            <span class="font-bold text-[11px]">${post.reactions.hugs}</span>
          </button>
          <button type="button" class="support-btn px-2.5 py-1 rounded-full bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 text-xs border border-slate-200 flex items-center gap-1" data-post-id="${post.id}" data-reaction="notAlone">
            <span>🤍 You're Not Alone</span>
            <span class="font-bold text-[11px]">${post.reactions.notAlone}</span>
          </button>
          <button type="button" class="support-btn px-2.5 py-1 rounded-full bg-slate-50 hover:bg-amber-50 text-slate-600 hover:text-amber-600 text-xs border border-slate-200 flex items-center gap-1" data-post-id="${post.id}" data-reaction="proud">
            <span>🌟 Proud of You</span>
            <span class="font-bold text-[11px]">${post.reactions.proud}</span>
          </button>
          <button type="button" class="support-btn px-2.5 py-1 rounded-full bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 text-xs border border-slate-200 flex items-center gap-1" data-post-id="${post.id}" data-reaction="strength">
            <span>🌿 Strength</span>
            <span class="font-bold text-[11px]">${post.reactions.strength}</span>
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // Reaction button click handlers
  container.querySelectorAll('.support-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const postId = btn.getAttribute('data-post-id');
      const reactionType = btn.getAttribute('data-reaction');
      const post = state.safewall.posts.find(p => p.id === postId);

      if (post && post.reactions[reactionType] !== undefined) {
        post.reactions[reactionType]++;
        try {
          localStorage.setItem('sukoon_safewall_posts', JSON.stringify(state.safewall.posts));
        } catch (e) {}

        const countSpan = btn.querySelector('span.font-bold');
        if (countSpan) countSpan.textContent = post.reactions[reactionType];

        btn.classList.add('bg-sage-100', 'text-sage-800', 'border-sage-300');
      }
    });
  });
}

// ==========================================================
// 10. MODALS (DISCLAIMER & DETAILS)
// ==========================================================

function initModals() {
  const toggleDisclaimerBtn = document.getElementById('toggle-disclaimer-modal');
  const disclaimerModal = document.getElementById('disclaimer-modal');
  const closeDisclaimerBtn = document.getElementById('close-disclaimer-modal-btn');
  const ackDisclaimerBtn = document.getElementById('ack-disclaimer-btn');

  function openDisclaimer() {
    if (disclaimerModal) disclaimerModal.classList.remove('hidden');
  }

  function closeDisclaimer() {
    if (disclaimerModal) disclaimerModal.classList.add('hidden');
  }

  if (toggleDisclaimerBtn) toggleDisclaimerBtn.addEventListener('click', openDisclaimer);
  if (closeDisclaimerBtn) closeDisclaimerBtn.addEventListener('click', closeDisclaimer);
  if (ackDisclaimerBtn) ackDisclaimerBtn.addEventListener('click', closeDisclaimer);
}

// Utility: Escape HTML to avoid injection
function escapeHtml(string) {
  if (!string) return '';
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
