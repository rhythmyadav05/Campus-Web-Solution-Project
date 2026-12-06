const USERS_KEY = 'campushub_users_v1';
const SESSION_KEY = 'campushub_active_user_v1';
const STORAGE_KEY = 'campushub_iiitl_v1';

const defaultUsers = [
  {
    name: 'Robin Kumar',
    roll: 'LCB2026033',
    branch: 'CSB',
    email: 'lcb2026033@iiitl.ac.in',
    password: 'iiitl2026'
  }
];

let registeredUsers = JSON.parse(localStorage.getItem(USERS_KEY)) || defaultUsers;
let activeUser = JSON.parse(localStorage.getItem(SESSION_KEY)) || null;

function switchAuthMode(mode) {
  const loginForm = document.getElementById('login-form');
  const regForm = document.getElementById('register-form');
  const btnLogin = document.getElementById('tab-btn-login');
  const btnReg = document.getElementById('tab-btn-register');

  if (mode === 'login') {
    loginForm.classList.remove('hidden');
    regForm.classList.add('hidden');
    btnLogin.className = 'px-4 py-2 rounded-lg bg-[#734128] text-[#cdd4b1] transition';
    btnReg.className = 'px-4 py-2 rounded-lg text-[#3b1e10] transition';
  } else {
    loginForm.classList.add('hidden');
    regForm.classList.remove('hidden');
    btnReg.className = 'px-4 py-2 rounded-lg bg-[#734128] text-[#cdd4b1] transition';
    btnLogin.className = 'px-4 py-2 rounded-lg text-[#3b1e10] transition';
  }
}

function fillDemoCredentials() {
  document.getElementById('login-email').value = 'lcb2026033@iiitl.ac.in';
  document.getElementById('login-password').value = 'iiitl2026';
  document.getElementById('login-error').classList.add('hidden');
}

function togglePasswordVisibility(inputId) {
  const el = document.getElementById(inputId);
  el.type = el.type === 'password' ? 'text' : 'password';
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const errBox = document.getElementById('login-error');

  const found = registeredUsers.find(u => u.email.toLowerCase() === email && u.password === password);
  if (!found) {
    errBox.textContent = 'Invalid email or password. Click "Auto-fill Demo Student" or register a new account.';
    errBox.classList.remove('hidden');
    return;
  }

  errBox.classList.add('hidden');
  activeUser = found;
  localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
  enterApp();
  showToast(`Welcome back, ${activeUser.name}!`);
}

function handleRegister(e) {
  e.preventDefault();
  const newUser = {
    name: document.getElementById('reg-name').value.trim(),
    roll: document.getElementById('reg-roll').value.trim().toUpperCase(),
    branch: document.getElementById('reg-branch').value,
    email: document.getElementById('reg-email').value.trim().toLowerCase(),
    password: document.getElementById('reg-password').value
  };

  registeredUsers = registeredUsers.filter(u => u.email !== newUser.email);
  registeredUsers.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));

  activeUser = newUser;
  localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
  enterApp();
  showToast(`Account created! Welcome, ${activeUser.name}`);
}

function handleLogout() {
  activeUser = null;
  localStorage.removeItem(SESSION_KEY);
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
  showToast('Signed out successfully');
}

function applyUserProfileToUI() {
  if (!activeUser) return;
  const initials = activeUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('user-avatar').textContent = initials;
  document.getElementById('user-display-name').textContent = activeUser.name;
  document.getElementById('user-display-meta').textContent = `${activeUser.branch} • ${activeUser.roll}`;

  const resAuthor = document.getElementById('res-author');
  const clubApplicant = document.getElementById('club-applicant');
  const clubRoll = document.getElementById('club-roll');
  if (resAuthor) resAuthor.value = `${activeUser.name} (${activeUser.branch})`;
  if (clubApplicant) clubApplicant.value = activeUser.name;
  if (clubRoll) clubRoll.value = activeUser.roll;
}

function enterApp() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  applyUserProfileToUI();
  switchTab('overview');
  renderAll();
}

const defaultData = {
  events: [
    { id: 1, title: 'Equinox 2026 Tech Fest', club: 'Axios Technical Society', category: 'Technical', date: 'Dec 14, 2026 • 10:00 AM', venue: 'Main Auditorium', seats: 42, registered: false, desc: 'Flagship annual technical festival featuring coding duels, robotics, and speaker sessions.' },
    { id: 2, title: 'Full-Stack Web Sprint Workshop', club: 'Axios Web Wing', category: 'Workshop', date: 'Dec 10, 2026 • 5:30 PM', venue: 'Computer Center Lab 2', seats: 18, registered: true, desc: 'Hands-on session covering HTML5, Tailwind CSS, JavaScript DOM, and Git deployment.' },
    { id: 3, title: 'Hackofiesta 7.0 Kickoff', club: 'Axios & E-Cell', category: 'Hackathon', date: 'Dec 20, 2026 • 9:00 PM', venue: 'Academic Block LH-1', seats: 65, registered: false, desc: '36-hour campus hackathon solving real student life and smart campus challenges.' },
    { id: 4, title: 'Winter Acoustic & Open Mic Night', club: 'Estrella Music Club', category: 'Cultural', date: 'Dec 12, 2026 • 8:00 PM', venue: 'OAT Amphitheatre', seats: 90, registered: false, desc: 'Unplugged musical evening, poetry slam, and stand-up comedy by batchmates.' },
    { id: 5, title: 'Linux & Bash Automation Bootcamp', club: 'FOSS Wing', category: 'Workshop', date: 'Dec 16, 2026 • 6:00 PM', venue: 'Lab 3 (SPS Wing)', seats: 25, registered: false, desc: 'Master grep, awk, sed, permissions, and shell scripting workflows.' }
  ],
  resources: [
    { id: 1, title: 'DBMS End-Sem & Mid-Sem PYQs (2022–2025)', subject: 'DBMS', type: 'PYQ', author: 'Senior Batch (2025)', link: 'https://drive.google.com', date: '2 days ago' },
    { id: 2, title: 'System Programming & Scripting (SPS) Linux Lab Manual', subject: 'SPS', type: 'Lab Manual', author: 'Robin Kumar (CSB)', link: 'https://drive.google.com', date: '4 days ago' },
    { id: 3, title: 'HTML5, CSS3 & JS DOM Complete Lecture Notes', subject: 'WDA', type: 'Notes', author: 'Axios Web Wing', link: 'https://drive.google.com', date: '1 week ago' },
    { id: 4, title: 'C Programming Pointers & File Handling Cheatsheet', subject: 'C Programming', type: 'Notes', author: 'Ananya Verma (Sem 3)', link: 'https://drive.google.com', date: '1 week ago' }
  ],
  messMenu: {
    Monday: { Breakfast: 'Aloo Paratha, Curd, Butter, Tea/Coffee', Lunch: 'Rajma Masala, Jeera Rice, Roti, Boondi Raita', Snacks: 'Samosa, Mint Chutney, Masala Chai', Dinner: 'Kadhai Paneer, Dal Tadka, Rice, Gulab Jamun' },
    Tuesday: { Breakfast: 'Idli Sambhar, Coconut Chutney, Banana, Coffee', Lunch: 'Chole Bhature, Pulav, Green Salad', Snacks: 'Vada Pav, Fried Chilli, Tea', Dinner: 'Mix Veg, Dal Fry, Roti, Kheer' },
    Wednesday: { Breakfast: 'Poha, Jalebi, Sprouts, Milk/Tea', Lunch: 'Dal Makhani, Veg Biryani, Raita, Papad', Snacks: 'Bread Pakora, Tomato Ketchup, Coffee', Dinner: 'Matar Paneer / Egg Curry, Roti, Rice' },
    Thursday: { Breakfast: 'Masala Dosa, Sambhar, Chutney, Tea', Lunch: 'Kadi Pakoda, Aloo Jeera, Rice, Roti', Snacks: 'Macaroni Pasta, Cold Coffee', Dinner: 'Malai Kofta, Yellow Dal, Jeera Rice, Ice Cream' },
    Friday: { Breakfast: 'Paneer Bhurji, Toast, Omelette, Tea', Lunch: 'Veg Kofta, Arhar Dal, Rice, Roti, Salad', Snacks: 'Aloo Tikki Chaat, Ginger Tea', Dinner: 'Shahi Paneer, Dal Panchratna, Naan/Roti' },
    Saturday: { Breakfast: 'Chole Kulche, Lassi, Tea', Lunch: 'Khichdi, Aloo Chokha, Papad, Pickle', Snacks: 'Spring Rolls, Schezwan Sauce, Tea', Dinner: 'Paneer Butter Masala, Pulao, Rasgulla' },
    Sunday: { Breakfast: 'Puri Sabzi, Halwa, Coffee', Lunch: 'Special Veg Thali, Paneer Tikka, Sweet Lassi', Snacks: 'Bhel Puri, Nimbu Pani', Dinner: 'Veg Hakka Noodles, Manchurian, Fried Rice' }
  },
  messFeedback: [
    { meal: 'Dinner', rating: 4, comment: 'Kadhai Paneer and Gulab Jamun were super fresh today!', time: 'Yesterday' },
    { meal: 'Breakfast', rating: 5, comment: 'Hot Aloo Parathas with curd hit the spot before 9 AM lab.', time: '2 days ago' }
  ],
  attendance: [
    { id: 1, subject: 'Database Management (DBMS)', attended: 22, total: 26 },
    { id: 2, subject: 'Web Dev & App Design (WDA)', attended: 19, total: 22 },
    { id: 3, subject: 'System Programming (SPS)', attended: 15, total: 21 },
    { id: 4, subject: 'C Programming Language', attended: 24, total: 28 },
    { id: 5, subject: 'Professional Conversation', attended: 14, total: 16 }
  ],
  expenses: [
    { id: 1, title: 'Night Canteen Maggi & Cold Coffee', amount: 140, category: 'Food', date: 'Dec 05' },
    { id: 2, title: 'SPS & DBMS Lab File Spiral Binding', amount: 220, category: 'Books', date: 'Dec 04' },
    { id: 3, title: 'Auto to Lulu Mall & Gomti Nagar', amount: 340, category: 'Travel', date: 'Dec 02' },
    { id: 4, title: 'Hostel Room Extension Board & Detergents', amount: 650, category: 'Hostel', date: 'Dec 01' },
    { id: 5, title: 'Fruit Juice & Evening Snacks', amount: 1100, category: 'Food', date: 'Nov 28' }
  ],
  tasks: [
    { id: 1, title: 'Build CampusHub Frontend Prototype', course: 'WDA', due: '2026-12-10', status: 'progress' },
    { id: 2, title: 'ER Diagram & Normalization Assignment 3', course: 'DBMS', due: '2026-12-08', status: 'todo' },
    { id: 3, title: 'CLI Digital Study Locker Shell Wrapper', course: 'SPS', due: '2026-11-28', status: 'done' },
    { id: 4, title: 'Pointers & Dynamic Memory Lab Record', course: 'C Prog', due: '2026-12-12', status: 'todo' }
  ],
  clubApplications: [
    { id: 1, name: 'Robin Kumar', roll: 'LCB2026033', club: 'Axios — Competitive Programming', link: 'codeforces.com/profile/robinkumar', status: 'Under Review' }
  ]
};

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(defaultData);
let currentEventFilter = 'All';
let selectedMessDay = 'Monday';
let currentRating = 4;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateOverviewKPIs();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 2600);
}

function resetDemoData() {
  if (confirm('Reset all CampusHub data back to default IIIT Lucknow demo state?')) {
    state = structuredClone(defaultData);
    saveState();
    renderAll();
    showToast('Demo data restored');
  }
}

const tabMeta = {
  overview: ['Dashboard Overview', 'Here is your live campus snapshot for IIIT Lucknow.'],
  events: ['College Event Portal & Hub', 'Discover upcoming technical fests, Axios workshops, and cultural nights.'],
  resources: ['Student Resource Sharing', 'Download or upload PYQs, lecture notes, and lab manuals across semesters.'],
  mess: ['Smart Mess & Canteen Menu', 'Check daily menus, live operating hours, and submit meal ratings.'],
  attendance: ['Timetable & Bunk Manager', 'Track your 75% attendance margin and safely plan upcoming classes.'],
  expenses: ['Hostel Expense Tracker', 'Log daily canteen, travel, and stationery expenses against your monthly cap.'],
  kanban: ['Assignment & Task Organizer', 'Manage lab records, project deadlines, and coursework across stages.'],
  campus: ['Campus Tour & Map Guide', 'Explore IIIT Lucknow academic blocks, labs, library, and coordinator contacts.'],
  clubs: ['Club Recruitment & Portfolio', 'Explore technical & cultural societies and apply for Semester 1 inductions.']
};

function switchTab(tabId) {
  document.querySelectorAll('.tab-section').forEach(el => el.classList.add('hidden'));
  document.getElementById(`tab-${tabId}`).classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.classList.add('bg-[#734128]', 'text-[#cdd4b1]', 'shadow-sm');
      btn.classList.remove('text-[#3b1e10]', 'hover:bg-[#734128]/15');
    } else {
      btn.classList.remove('bg-[#734128]', 'text-[#cdd4b1]', 'shadow-sm');
      btn.classList.add('text-[#3b1e10]', 'hover:bg-[#734128]/15');
    }
  });

  const firstName = activeUser ? activeUser.name.split(' ')[0] : 'bro';
  document.getElementById('page-title').textContent = tabMeta[tabId][0];
  document.getElementById('page-subtitle').textContent =
    tabId === 'overview'
      ? `Welcome back, ${firstName}! ${tabMeta[tabId][1]}`
      : tabMeta[tabId][1];

  if (window.innerWidth < 1024) {
    document.getElementById('sidebar').classList.add('-translate-x-full');
    document.getElementById('sidebar-backdrop').classList.add('hidden');
  }
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('-translate-x-full');
  document.getElementById('sidebar-backdrop').classList.toggle('hidden');
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
}

function updateClock() {
  const now = new Date();
  document.getElementById('live-clock').textContent = now.toLocaleString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
  });
}

function filterEvents(cat) {
  currentEventFilter = cat;
  document.querySelectorAll('.event-filter-btn').forEach(btn => {
    if (btn.textContent.includes(cat) || (cat === 'All' && btn.textContent === 'All Events')) {
      btn.className = 'event-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#734128] text-[#cdd4b1]';
    } else {
      btn.className = 'event-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#734128]/15 text-[#2b170d]';
    }
  });
  renderEvents();
}

function toggleEventRSVP(id) {
  const ev = state.events.find(e => e.id === id);
  if (!ev) return;
  ev.registered = !ev.registered;
  ev.seats += ev.registered ? -1 : 1;
  saveState();
  renderEvents();
  showToast(ev.registered ? `Registered for ${ev.title}!` : `Cancelled RSVP for ${ev.title}`);
}

function renderEvents() {
  const query = document.getElementById('event-search').value.toLowerCase();
  const filtered = state.events.filter(ev => {
    const matchCat = currentEventFilter === 'All' || ev.category === currentEventFilter;
    const matchText = ev.title.toLowerCase().includes(query) || ev.club.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  document.getElementById('events-grid').innerHTML = filtered.map(ev => `
    <div class="p-5 rounded-2xl bg-gradient-to-b from-[#cdd4b1] to-[#734128]/20 border border-[#734128]/25 flex flex-col justify-between space-y-4 hover:border-[#734128] transition">
      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#734128]/15 text-[#5a311d]">${ev.category}</span>
          <span class="text-xs font-semibold text-[#5a311d]">${ev.seats} seats left</span>
        </div>
        <h3 class="font-bold text-base leading-snug text-[#2b170d]">${ev.title}</h3>
        <p class="text-xs font-bold text-[#734128]">${ev.club}</p>
        <p class="text-xs text-[#3b1e10] leading-relaxed">${ev.desc}</p>
      </div>
      <div class="pt-3 border-t border-[#734128]/15 space-y-3">
        <div class="text-[11px] text-[#5a311d] space-y-1">
          <p><i class="fa-regular fa-clock w-4 text-[#734128]"></i> ${ev.date}</p>
          <p><i class="fa-solid fa-location-dot w-4 text-[#734128]"></i> ${ev.venue}</p>
        </div>
        <button onclick="toggleEventRSVP(${ev.id})" class="w-full py-2 rounded-xl text-xs font-bold transition ${
          ev.registered
            ? 'bg-[#3b1e10] text-[#cdd4b1] border border-[#734128]'
            : 'bg-[#734128] hover:bg-[#57301d] text-[#cdd4b1]'
        }">
          ${ev.registered ? '<i class="fa-solid fa-check mr-1"></i> Registered' : 'RSVP Now'}
        </button>
      </div>
    </div>
  `).join('');
}

function addResource(e) {
  e.preventDefault();
  state.resources.unshift({
    id: Date.now(),
    title: document.getElementById('res-title').value,
    subject: document.getElementById('res-subject').value,
    type: document.getElementById('res-type').value,
    link: document.getElementById('res-link').value,
    author: document.getElementById('res-author').value,
    date: 'Just now'
  });
  e.target.reset();
  if (activeUser) document.getElementById('res-author').value = `${activeUser.name} (${activeUser.branch})`;
  saveState();
  renderResources();
  showToast('Study resource published to vault!');
}

function renderResources() {
  const q = document.getElementById('res-search').value.toLowerCase();
  const sub = document.getElementById('res-filter-subject').value;
  const list = state.resources.filter(r =>
    (sub === 'All' || r.subject === sub) &&
    (r.title.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q))
  );

  document.getElementById('resources-list').innerHTML = list.map(r => `
    <div class="p-4 rounded-2xl bg-gradient-to-r from-[#cdd4b1] to-[#734128]/20 border border-[#734128]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex items-start gap-3.5">
        <div class="w-10 h-10 rounded-xl bg-[#734128]/15 text-[#734128] flex items-center justify-center shrink-0 mt-0.5">
          <i class="fa-solid fa-file-lines"></i>
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#734128] text-[#cdd4b1]">${r.subject}</span>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#734128]/15 text-[#3b1e10]">${r.type}</span>
          </div>
          <h4 class="font-bold text-sm mt-1 text-[#2b170d]">${r.title}</h4>
          <p class="text-[11px] text-[#5a311d] mt-0.5">Shared by ${r.author} • ${r.date}</p>
        </div>
      </div>
      <a href="${r.link}" target="_blank" class="px-3.5 py-2 rounded-xl bg-[#cdd4b1]/80 hover:bg-[#734128] hover:text-[#cdd4b1] border border-[#734128]/25 text-xs font-semibold transition text-center shrink-0">
        <i class="fa-solid fa-arrow-up-right-from-square mr-1"></i> Open Drive
      </a>
    </div>
  `).join('');
}

function renderMess() {
  const days = Object.keys(state.messMenu);
  document.getElementById('mess-day-tabs').innerHTML = days.map(day => `
    <button onclick="selectedMessDay='${day}'; renderMess()" class="px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
      selectedMessDay === day
        ? 'bg-[#734128] text-[#cdd4b1] shadow-sm'
        : 'bg-gradient-to-b from-[#cdd4b1] to-[#734128]/15 border border-[#734128]/25 text-[#3b1e10]'
    }">${day}</button>
  `).join('');

  const menu = state.messMenu[selectedMessDay];
  const mealTimes = {
    Breakfast: '7:30 AM – 9:30 AM',
    Lunch: '12:30 PM – 2:30 PM',
    Snacks: '5:00 PM – 6:15 PM',
    Dinner: '7:30 PM – 9:30 PM'
  };

  document.getElementById('mess-menu-cards').innerHTML = Object.entries(menu).map(([meal, items]) => `
    <div class="p-5 rounded-2xl bg-gradient-to-b from-[#cdd4b1] to-[#734128]/20 border border-[#734128]/25 space-y-2">
      <div class="flex items-center justify-between">
        <span class="font-bold text-sm text-[#734128]">${meal}</span>
        <span class="text-[11px] text-[#5a311d]">${mealTimes[meal]}</span>
      </div>
      <p class="text-xs text-[#3b1e10] leading-relaxed">${items}</p>
    </div>
  `).join('');

  document.getElementById('mess-feedback-list').innerHTML = state.messFeedback.map(f => `
    <div class="p-2.5 rounded-xl bg-[#cdd4b1]/70 border border-[#734128]/20 text-xs space-y-1">
      <div class="flex items-center justify-between">
        <span class="font-bold text-[#2b170d]">${f.meal} • ${'★'.repeat(f.rating)}</span>
        <span class="text-[10px] text-[#5a311d]">${f.time}</span>
      </div>
      <p class="text-[#3b1e10]">${f.comment}</p>
    </div>
  `).join('');
}

function setRating(n) {
  currentRating = n;
  document.querySelectorAll('.star-btn').forEach((btn, idx) => {
    btn.className = idx < n ? 'star-btn text-[#734128]' : 'star-btn text-[#734128]/25';
  });
}

function submitMessFeedback(e) {
  e.preventDefault();
  state.messFeedback.unshift({
    meal: document.getElementById('fb-meal').value,
    rating: currentRating,
    comment: document.getElementById('fb-comment').value,
    time: 'Just now'
  });
  document.getElementById('fb-comment').value = '';
  saveState();
  renderMess();
  showToast('Meal rating sent to Mess Committee!');
}

function addSubject(e) {
  e.preventDefault();
  const attended = parseInt(document.getElementById('sub-attended').value, 10);
  const total = parseInt(document.getElementById('sub-total').value, 10);
  if (attended > total) return showToast('Attended cannot exceed total classes!');
  state.attendance.push({
    id: Date.now(),
    subject: document.getElementById('sub-name').value,
    attended,
    total
  });
  e.target.reset();
  saveState();
  renderAttendance();
  showToast('Course added to tracker');
}

function markClass(id, isPresent) {
  const sub = state.attendance.find(s => s.id === id);
  if (!sub) return;
  sub.total += 1;
  if (isPresent) sub.attended += 1;
  saveState();
  renderAttendance();
}

function renderAttendance() {
  document.getElementById('attendance-grid').innerHTML = state.attendance.map(s => {
    const pct = ((s.attended / s.total) * 100).toFixed(1);
    const isSafe = pct >= 75;
    const canBunk = Math.floor((s.attended - 0.75 * s.total) / 0.75);
    const mustAttend = Math.ceil((0.75 * s.total - s.attended) / 0.25);

    return `
      <div class="p-5 rounded-2xl bg-gradient-to-b from-[#cdd4b1] to-[#734128]/20 border border-[#734128]/25 space-y-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h4 class="font-bold text-sm text-[#2b170d]">${s.subject}</h4>
            <p class="text-xs text-[#5a311d] mt-0.5">${s.attended} / ${s.total} classes attended</p>
          </div>
          <span class="text-lg font-extrabold ${isSafe ? 'text-[#734128]' : 'text-rose-700'}">${pct}%</span>
        </div>

        <div class="w-full h-2.5 rounded-full bg-[#734128]/15 overflow-hidden">
          <div class="h-full ${isSafe ? 'bg-[#734128]' : 'bg-rose-700'} transition-all" style="width: ${Math.min(pct, 100)}%"></div>
        </div>

        <p class="text-xs font-medium ${isSafe ? 'text-[#3b1e10]' : 'text-rose-800'}">
          ${isSafe
            ? (canBunk > 0 ? `Safe: You can bunk next ${canBunk} class(es).` : 'On the edge: Attend next class to stay ≥ 75%.')
            : `Alert: Attend next ${mustAttend} class(es) continuously to reach 75%.`}
        </p>

        <div class="grid grid-cols-2 gap-2 pt-1">
          <button onclick="markClass(${s.id}, true)" class="py-2 rounded-xl bg-[#734128] hover:bg-[#57301d] text-[#cdd4b1] text-xs font-bold transition">
            + Attended
          </button>
          <button onclick="markClass(${s.id}, false)" class="py-2 rounded-xl bg-[#734128]/15 hover:bg-[#734128]/25 text-[#3b1e10] border border-[#734128]/25 text-xs font-bold transition">
            + Bunked
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function addExpense(e) {
  e.preventDefault();
  state.expenses.unshift({
    id: Date.now(),
    title: document.getElementById('exp-title').value,
    amount: parseInt(document.getElementById('exp-amount').value, 10),
    category: document.getElementById('exp-cat').value,
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
  });
  e.target.reset();
  saveState();
  renderExpenses();
  showToast('Expense logged');
}

function renderExpenses() {
  const budget = 5000;
  const total = state.expenses.reduce((acc, item) => acc + item.amount, 0);
  const rem = Math.max(budget - total, 0);
  const pct = Math.min((total / budget) * 100, 100);

  document.getElementById('budget-bar').style.width = `${pct}%`;
  document.getElementById('expense-total-label').textContent = `Spent: ₹${total.toLocaleString()}`;
  document.getElementById('expense-rem-label').textContent = `Remaining: ₹${rem.toLocaleString()}`;

  const cats = ['Food', 'Travel', 'Books', 'Hostel'];
  document.getElementById('expense-category-cards').innerHTML = cats.map(c => {
    const sum = state.expenses.filter(x => x.category === c).reduce((a, b) => a + b.amount, 0);
    return `
      <div class="p-3.5 rounded-2xl bg-gradient-to-b from-[#cdd4b1] to-[#734128]/20 border border-[#734128]/25">
        <p class="text-[11px] font-semibold text-[#5a311d]">${c}</p>
        <p class="text-base font-extrabold mt-1 text-[#2b170d]">₹${sum.toLocaleString()}</p>
      </div>
    `;
  }).join('');

  document.getElementById('expense-list').innerHTML = state.expenses.map(ex => `
    <div class="py-3 flex items-center justify-between">
      <div>
        <p class="font-semibold text-[#2b170d]">${ex.title}</p>
        <p class="text-[11px] text-[#5a311d]">${ex.category} • ${ex.date}</p>
      </div>
      <span class="font-bold text-[#734128]">-₹${ex.amount}</span>
    </div>
  `).join('');
}

function addTask(e) {
  e.preventDefault();
  state.tasks.push({
    id: Date.now(),
    title: document.getElementById('task-title').value,
    course: document.getElementById('task-course').value,
    due: document.getElementById('task-due').value,
    status: 'todo'
  });
  e.target.reset();
  saveState();
  renderKanban();
  showToast('Task added to To-Do');
}

function moveTask(id, nextStatus) {
  const t = state.tasks.find(x => x.id === id);
  if (t) t.status = nextStatus;
  saveState();
  renderKanban();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(x => x.id !== id);
  saveState();
  renderKanban();
}

function renderKanban() {
  const cols = { todo: [], progress: [], done: [] };
  state.tasks.forEach(t => cols[t.status].push(t));

  document.getElementById('count-todo').textContent = cols.todo.length;
  document.getElementById('count-progress').textContent = cols.progress.length;
  document.getElementById('count-done').textContent = cols.done.length;

  const renderCard = (t) => `
    <div class="p-3.5 rounded-xl bg-[#cdd4b1]/85 border border-[#734128]/25 shadow-xs space-y-2.5 text-xs">
      <div class="flex items-center justify-between">
        <span class="px-2 py-0.5 rounded bg-[#734128] text-[#cdd4b1] font-bold text-[10px]">${t.course}</span>
        <button onclick="deleteTask(${t.id})" class="text-[#5a311d] hover:text-rose-700"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <p class="font-bold leading-snug text-[#2b170d]">${t.title}</p>
      <div class="flex items-center justify-between pt-1 text-[11px] text-[#5a311d]">
        <span><i class="fa-regular fa-calendar mr-1"></i>${t.due}</span>
        <div class="flex gap-1">
          ${t.status !== 'todo' ? `<button onclick="moveTask(${t.id}, 'todo')" class="px-2 py-1 rounded bg-[#734128]/15 hover:bg-[#734128] hover:text-[#cdd4b1]">To-Do</button>` : ''}
          ${t.status !== 'progress' ? `<button onclick="moveTask(${t.id}, 'progress')" class="px-2 py-1 rounded bg-[#734128]/15 hover:bg-[#734128] hover:text-[#cdd4b1]">Doing</button>` : ''}
          ${t.status !== 'done' ? `<button onclick="moveTask(${t.id}, 'done')" class="px-2 py-1 rounded bg-[#734128]/15 hover:bg-[#734128] hover:text-[#cdd4b1]">Done</button>` : ''}
        </div>
      </div>
    </div>
  `;

  document.getElementById('col-todo').innerHTML = cols.todo.map(renderCard).join('');
  document.getElementById('col-progress').innerHTML = cols.progress.map(renderCard).join('');
  document.getElementById('col-done').innerHTML = cols.done.map(renderCard).join('');
}

const campusZones = {
  admin: {
    name: 'Admin & Academic Block',
    tag: 'Core Academic Zone',
    floors: ['Ground Floor: Registrar Office, Exam Cell, Lecture Hall 1 & 2', '1st Floor: CS & IT Faculty Cabins, Seminar Hall', '2nd Floor: Electronics & Mathematics Department'],
    head: 'Prof. R. K. Sharma (Dean Academics)',
    contact: 'academics@iiitl.ac.in • Ext: 204'
  },
  labs: {
    name: 'Computer Center & Software Labs',
    tag: '24x7 High-Speed LAN Zone',
    floors: ['Ground Floor: CC-1 (DBMS & WDA Programming Lab)', '1st Floor: CC-2 (Linux, SPS & Cloud Computing Lab)', '2nd Floor: AI/ML Research & High-Performance Cluster'],
    head: 'Dr. Neha Gupta (Lab In-Charge)',
    contact: 'cc-support@iiitl.ac.in • Ext: 312'
  },
  library: {
    name: 'Central Library & Digital Archive',
    tag: 'Open 8:00 AM – 12:00 Midnight',
    floors: ['Ground Floor: Circulation Desk, Textbooks & Reference Wing', '1st Floor: Silent Reading Room, IEEE/ACM Digital Portal'],
    head: 'Mr. A. K. Verma (Chief Librarian)',
    contact: 'library@iiitl.ac.in • Ext: 118'
  },
  hostel: {
    name: 'Hostels, Annapurna Mess & Sports Complex',
    tag: 'Residential & Recreation Zone',
    floors: ['Boys Hostels (BH-1, BH-2) & Girls Hostel (GH-1)', 'Central Mess Hall & Late-Night Canteen', 'Floodlit Cricket Ground, Volleyball, Badminton & Basketball Courts'],
    head: 'Dr. S. Mishra (Chief Warden)',
    contact: 'warden@iiitl.ac.in • Ext: 401'
  }
};

function selectCampusZone(zoneKey) {
  const z = campusZones[zoneKey];
  document.getElementById('campus-zone-detail').innerHTML = `
    <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#734128] text-[#cdd4b1]">${z.tag}</span>
    <h3 class="font-extrabold text-xl text-[#2b170d]">${z.name}</h3>
    <div class="space-y-2">
      <p class="text-xs font-bold uppercase text-[#5a311d]">Floor Directory</p>
      <ul class="space-y-1.5 text-xs text-[#3b1e10]">
        ${z.floors.map(f => `<li class="flex items-start gap-2"><i class="fa-solid fa-layer-group text-[#734128] mt-0.5"></i><span>${f}</span></li>`).join('')}
      </ul>
    </div>
    <div class="p-3.5 rounded-xl bg-[#cdd4b1]/75 border border-[#734128]/20 text-xs space-y-1">
      <p class="font-bold text-[#2b170d]">${z.head}</p>
      <p class="text-[#5a311d]">${z.contact}</p>
    </div>
  `;
}

function submitClubApplication(e) {
  e.preventDefault();
  state.clubApplications.unshift({
    id: Date.now(),
    name: document.getElementById('club-applicant').value,
    roll: document.getElementById('club-roll').value,
    club: document.getElementById('club-choice').value,
    link: document.getElementById('club-link').value,
    status: 'Submitted'
  });
  document.getElementById('club-pitch').value = '';
  saveState();
  renderClubs();
  showToast('Club induction application submitted!');
}

function renderClubs() {
  document.getElementById('club-applications-list').innerHTML = state.clubApplications.map(app => `
    <div class="p-3.5 rounded-xl bg-[#cdd4b1]/75 border border-[#734128]/20 flex items-center justify-between gap-2">
      <div>
        <p class="font-bold text-[#2b170d]">${app.club}</p>
        <p class="text-[11px] text-[#5a311d]">${app.name} (${app.roll}) • ${app.link}</p>
      </div>
      <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#734128] text-[#cdd4b1]">${app.status}</span>
    </div>
  `).join('');
}

function updateOverviewKPIs() {
  const totalAtt = state.attendance.reduce((a, b) => a + b.attended, 0);
  const totalCls = state.attendance.reduce((a, b) => a + b.total, 0);
  const avgAtt = totalCls ? ((totalAtt / totalCls) * 100).toFixed(1) : '0.0';
  document.getElementById('kpi-attendance').textContent = `${avgAtt}%`;

  const totalExp = state.expenses.reduce((a, b) => a + b.amount, 0);
  document.getElementById('kpi-expense').textContent = `₹${totalExp.toLocaleString()}`;

  const activeTasks = state.tasks.filter(t => t.status !== 'done').length;
  document.getElementById('kpi-tasks').textContent = `${activeTasks} Active`;

  document.getElementById('kpi-events').textContent = `${state.events.length} Upcoming`;

  const todayMenu = state.messMenu[selectedMessDay];
  document.getElementById('overview-mess-preview').innerHTML = Object.entries(todayMenu).slice(0, 3).map(([m, items]) => `
    <div class="p-2.5 rounded-xl bg-[#cdd4b1]/70 border border-[#734128]/20">
      <span class="font-bold text-xs text-[#734128]">${m}: </span>
      <span class="text-xs text-[#3b1e10]">${items}</span>
    </div>
  `).join('');

  document.getElementById('overview-events-preview').innerHTML = state.events.slice(0, 3).map(ev => `
    <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#cdd4b1]/70 border border-[#734128]/20 text-xs">
      <div>
        <p class="font-bold text-[#2b170d]">${ev.title}</p>
        <p class="text-[11px] text-[#5a311d]">${ev.date}</p>
      </div>
      <span class="px-2 py-0.5 rounded bg-[#734128]/15 text-[#734128] font-bold">${ev.category}</span>
    </div>
  `).join('');
}

function renderAll() {
  renderEvents();
  renderResources();
  renderMess();
  renderAttendance();
  renderExpenses();
  renderKanban();
  selectCampusZone('admin');
  renderClubs();
  updateOverviewKPIs();
}

updateClock();
setInterval(updateClock, 30000);

if (activeUser) {
  enterApp();
} else {
  fillDemoCredentials();
}
