/* Floating AI Assistant widget — free, no API key, runs entirely in the browser.
   Answers from a fixed knowledge base about Rajesh Kumar. Included on every page. */

(function(){
  const kb = [
    { keywords: ['who', 'about you', 'introduce', 'bio', 'yourself'],
      answer: "I'm Dr. Rajesh Kumar, an AI/ML Engineer & Researcher specializing in Computer Vision at the Image and Vision Lab, DISCO, University of Milano-Bicocca, Italy. I hold a PhD in Computer Science from the University of Palermo." },
    { keywords: ['research', 'work on', 'focus', 'interest', 'keywords', 'topic'],
      answer: "My research focuses on computer vision, machine learning, 3D vision, and medical image analysis, applied to embedded vision systems." },
    { keywords: ['education', 'phd', 'degree', 'university', 'study', 'studied'],
      answer: "I completed my PhD in Computer Science at the University of Palermo, specializing in machine learning and computer vision." },
    { keywords: ['publication', 'paper', 'papers', 'journal', 'article'],
      answer: "I've authored 20+ publications spanning computer vision, deep learning, and applied ML. See the full list on the Publications page, or my Google Scholar profile." },
    { keywords: ['skill', 'tool', 'tech', 'stack', 'python', 'programming'],
      answer: "My technical toolkit includes Python (NumPy, Pandas, Matplotlib, OpenCV, Keras, TensorFlow/PyTorch), SQL, C++, and JavaScript, plus data analysis, MLOps (Docker, FastAPI), and model optimization. See the Skills page for the full breakdown." },
    { keywords: ['contact', 'email', 'reach', 'hire', 'job'],
      answer: "You can reach me at rajesh.kumar@unimib.it or connect on LinkedIn (/in/r-kumar93) or GitHub (/kumarrajeshh). I'm open to opportunities in industry or academia." },
    { keywords: ['linkedin'],
      answer: "You can find me on LinkedIn at /in/r-kumar93." },
    { keywords: ['github', 'code', 'repositor'],
      answer: "You can check out my code on GitHub at github.com/kumarrajeshh." },
    { keywords: ['member', 'ieee', 'smieee', 'pec', 'engineering council'],
      answer: "I'm a Senior Member of IEEE (SMIEEE) and a Lifetime Member of the Pakistan Engineering Council (PEC)." },
    { keywords: ['review', 'reviewer', 'peer review'],
      answer: "I serve as a reviewer for 15+ journals, including IEEE, Springer, and MDPI." },
    { keywords: ['grant', 'funding', 'award', 'scholarship', 'honor'],
      answer: "I've received several research grants and awards, including Erasmus Travel Grants (Turkey, Poland) and fully funded scholarships at Mehran University. See the Achievements page for the full list." },
    { keywords: ['teach', 'professor', 'unyt', 'tirana', 'supervis', 'student'],
      answer: "I've worked as an Assistant Professor in the Computer Science Department at the University of New York Tirana (UNYT), where I supervised and produced 6 Master's students." },
    { keywords: ['conference', 'travel', 'countries', 'presented', 'visited'],
      answer: "I've presented research at international conferences in the UK, Canada, Germany, France, Spain, and UAE, and have traveled to 25 countries in total — see the Achievements page for the full list." },
    { keywords: ['cv', 'resume', 'download'],
      answer: "You can download my CV from the button on the Home page." },
    { keywords: ['current', 'job', 'position', 'postdoc', 'role', 'engineer'],
      answer: "I'm currently working as an AI/ML Engineer & Researcher at the Image and Vision Lab, DISCO, University of Milano-Bicocca, Italy." },
    { keywords: ['gallery', 'photo', 'picture', 'image'],
      answer: "Check out the Gallery page for photos from conferences and research travel." },
    { keywords: ['hi', 'hello', 'hey'],
      answer: "Hello! Ask me about my research, publications, skills, education, or how to get in touch." }
  ];
  const fallback = "I don't have an answer for that yet — try asking about my research, publications, skills, education, or how to contact me.";

  function findAnswer(input){
    const lower = input.toLowerCase();
    for(const entry of kb){
      if(entry.keywords.some(k => lower.includes(k))) return entry.answer;
    }
    return fallback;
  }

  const suggestions = [
    { icon: '🎓', text: 'Tell me about his education' },
    { icon: '🔬', text: 'What does he research?' },
    { icon: '✉️', text: 'How can I contact him?' }
  ];
  const chips = ['Publications', 'Skills', 'Research', 'Contact', 'GitHub', 'Memberships', 'Grants', 'Computer Vision', 'PhD', 'CV'];

  // Build DOM
  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'chatToggleBtn';
  toggleBtn.innerHTML = '<span class="dot"></span> Ask AI Assistant';

  const panel = document.createElement('div');
  panel.id = 'chatPanel';
  panel.innerHTML = `
    <div class="chat-panel-header">
      <div class="title-row">
        <div class="bot-icon">🤖</div>
        <div>
          <h4>Rajesh's AI Assistant</h4>
          <div class="status"><span class="dot"></span>Instant Answers</div>
        </div>
      </div>
      <button class="close-btn" id="chatCloseBtn">&times;</button>
    </div>
    <div class="chat-panel-body" id="chatPanelBody"></div>
    <div class="chat-panel-footnote">Answers instantly from Rajesh's profile — not a general-purpose AI.</div>
    <div class="chat-panel-input">
      <input type="text" id="chatPanelInput" placeholder="Ask about research, skills, contact..." autocomplete="off">
      <button id="chatPanelSend">Send</button>
    </div>
  `;

  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(toggleBtn);
    document.body.appendChild(panel);

    const body = document.getElementById('chatPanelBody');
    const input = document.getElementById('chatPanelInput');
    const sendBtn = document.getElementById('chatPanelSend');

    function addMsg(text, sender){
      const div = document.createElement('div');
      div.className = 'chat-msg ' + sender;
      div.textContent = text;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
    }

    function renderIntro(){
      body.innerHTML = '';
      addMsg("Hi! I'm a built-in assistant for Rajesh's site. Ask me anything about his background, or try a suggestion below.", 'bot');

      const quick = document.createElement('div');
      quick.className = 'chat-quick-actions';
      suggestions.forEach(s => {
        const b = document.createElement('button');
        b.textContent = s.icon + '  ' + s.text;
        b.addEventListener('click', () => handleSend(s.text));
        quick.appendChild(b);
      });
      body.appendChild(quick);

      const chipRow = document.createElement('div');
      chipRow.className = 'chat-topic-chips';
      chips.forEach(c => {
        const span = document.createElement('span');
        span.textContent = c;
        span.addEventListener('click', () => handleSend(c));
        chipRow.appendChild(span);
      });
      body.appendChild(chipRow);
    }

    function handleSend(text){
      if(!text) return;
      addMsg(text, 'user');
      setTimeout(() => addMsg(findAnswer(text), 'bot'), 350);
    }

    sendBtn.addEventListener('click', () => {
      const v = input.value.trim();
      if(!v) return;
      input.value = '';
      handleSend(v);
    });
    input.addEventListener('keydown', (e) => {
      if(e.key === 'Enter'){
        const v = input.value.trim();
        if(!v) return;
        input.value = '';
        handleSend(v);
      }
    });

    renderIntro();

    toggleBtn.addEventListener('click', () => {
      panel.classList.toggle('open');
    });
    document.getElementById('chatCloseBtn').addEventListener('click', () => {
      panel.classList.remove('open');
    });

    window.toggleChatWidget = () => panel.classList.toggle('open');
  });
})();

/* ===== Real visitor & resume-download counters =====
   Uses countapi.mileshilliard.com — a free, no-signup, public counting API.
   No personal data is collected; these are simple public hit counters. */
(function(){
  const COUNTER_BASE = 'https://countapi.mileshilliard.com/api/v1';
  const VISITS_KEY = 'rajeshkumar_ai_portfolio_site_visits_2026';
  const DOWNLOADS_KEY = 'rajeshkumar_ai_portfolio_resume_downloads_2026';

  document.addEventListener('DOMContentLoaded', () => {
    // Count this page load as a site visit (fire-and-forget, silent on failure)
    fetch(`${COUNTER_BASE}/hit/${VISITS_KEY}`).catch(() => {});
  });

  // Called via onclick on "Download CV / Resume" links
  window.trackResumeDownload = function(){
    fetch(`${COUNTER_BASE}/hit/${DOWNLOADS_KEY}`).catch(() => {});
    return true;
  };
})();

/* ===== 'More' nav dropdown toggle (shared across all pages) ===== */
document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('moreMenu');
    if(!menu) return;
    const trigger = document.getElementById('moreMenuTrigger');
    if(menu.classList.contains('open') && !menu.contains(e.target) && e.target !== trigger){
      menu.classList.remove('open');
    }
  });
});
window.toggleMoreMenu = function(e){
  if(e){ e.stopPropagation(); }
  const menu = document.getElementById('moreMenu');
  if(menu) menu.classList.toggle('open');
};

/* ===== Profile photo placeholder fallback =====
   Tries the user's real "profile.jpg" first. If that file doesn't exist yet,
   shows a generic placeholder photo (so it's a photo, not initials). Once the
   real profile.jpg is added to the site folder, it will load automatically. */
window.avatarFallback = function(imgEl){
  if(!imgEl.dataset.stage){
    imgEl.dataset.stage = 'placeholder';
    imgEl.src = 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&s=300&f=y';
  } else {
    imgEl.remove();
    const fb = document.getElementById('avatarFallback');
    if(fb) fb.style.display = 'flex';
  }
};

/* ===== Light/dark theme toggle (dark is the default theme) ===== */
(function(){
  function isLight(){ return document.documentElement.classList.contains('light'); }
  function updateIcon(btn){ btn.textContent = isLight() ? '🌙' : '☀️'; }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.id = 'themeToggleBtn';
    btn.setAttribute('aria-label', 'Toggle light/dark theme');
    updateIcon(btn);
    btn.addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      localStorage.setItem('rk-theme', isLight() ? 'light' : 'dark');
      updateIcon(btn);
    });
    document.body.appendChild(btn);
  });
})();

/* ===== Scroll-spy: highlight active nav link based on section in view (single-page site) ===== */
(function(){
  document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links > li > a[href^="#"]');
    const moreLinks = document.querySelectorAll('#moreMenu a[href^="#"]');
    const moreTrigger = document.getElementById('moreMenuTrigger');
    const sectionIds = [...navLinks, ...moreLinks].map(a => a.getAttribute('href').slice(1));
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
    if(!sections.length) return;

    function setActive(id){
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      if(moreTrigger){
        const inMore = [...moreLinks].some(a => a.getAttribute('href') === '#' + id);
        moreTrigger.classList.toggle('active', inMore);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    sections.forEach(sec => observer.observe(sec));
  });
})();
