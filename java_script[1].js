// ==================== 1. STORAGE KEYS & DEFAULT DATA ====================
const USERS_KEY = "campushub_users_v1";
const SESSION_KEY = "campushub_active_user_v1";
const STORAGE_KEY = "campushub_iiitl_v1";

const defaultUsers = [
  {    
    name: " Star Robin Kumar",
    roll: "LCB2026033",
    branch: "CSB",
    email: "lcb2026033@iiitl.ac.in",
    password: "iiitl2026"
  }
];

const defaultData = {
  events: [
    { id: 1, title: "Equinox 2026 Tech Fest", club: "Axios Technical Society", category: "Technical", date: "Dec 14, 2026 • 10:00 AM", venue: "Main Auditorium", seats: 42, registered: false, desc: "Flagship annual technical festival featuring coding duels, robotics, and speaker sessions." },
    { id: 2, title: "Full-Stack Web Sprint Workshop", club: "Axios Web Wing", category: "Workshop", date: "Dec 10, 2026 • 5:30 PM", venue: "Computer Center Lab 2", seats: 18, registered: true, desc: "Hands-on session covering HTML5, CSS3, JavaScript DOM, and Git deployment." },
    { id: 3, title: "Hackofiesta 7.0 Kickoff", club: "Axios & E-Cell", category: "Hackathon", date: "Dec 20, 2026 • 9:00 PM", venue: "Academic Block LH-1", seats: 65, registered: false, desc: "36-hour campus hackathon solving real student life and smart campus challenges." },
    { id: 4, title: "Winter Acoustic & Open Mic Night", club: "Estrella Music Club", category: "Cultural", date: "Dec 12, 2026 • 8:00 PM", venue: "OAT Amphitheatre", seats: 90, registered: false, desc: "Unplugged musical evening, poetry slam, and stand-up comedy by batchmates." },
    { id: 5, title: "Linux & Bash Automation Bootcamp", club: "FOSS Wing", category: "Workshop", date: "Dec 16, 2026 • 6:00 PM", venue: "Lab 3 (SPS Wing)", seats: 25, registered: false, desc: "Master grep, awk, sed, permissions, and shell scripting workflows." }
  ],
  resources: [
    { id: 1, title: "DBMS End-Sem & Mid-Sem PYQs (2022–2025)", subject: "DBMS", type: "PYQ", author: "Senior Batch (2025)", link: "https://drive.google.com", date: "2 days ago" },
    { id: 2, title: "System Programming & Scripting (SPS) Linux Lab Manual", subject: "SPS", type: "Lab Manual", author: "Robin Kumar (CSB)", link: "https://drive.google.com", date: "4 days ago" },
    { id: 3, title: "HTML5, CSS3 & JS DOM Complete Lecture Notes", subject: "WDA", type: "Notes", author: "Axios Web Wing", link: "https://drive.google.com", date: "1 week ago" },
    { id: 4, title: "C Programming Pointers & File Handling Cheatsheet", subject: "C Programming", type: "Notes", author: "Ananya Verma (Sem 3)", link: "https://drive.google.com", date: "1 week ago" }
  ],
  messMenu: {
    Monday: { Breakfast: "Aloo Paratha, Curd, Butter, Tea/Coffee", Lunch: "Rajma Masala, Jeera Rice, Roti, Boondi Raita", Snacks: "Samosa, Mint Chutney, Masala Chai", Dinner: "Kadhai Paneer, Dal Tadka, Rice, Gulab Jamun" },
    Tuesday: { Breakfast: "Idli Sambhar, Coconut Chutney, Banana, Coffee", Lunch: "Chole Bhature, Pulav, Green Salad", Snacks: "Vada Pav, Fried Chilli, Tea", Dinner: "Mix Veg, Dal Fry, Roti, Kheer" },
    Wednesday: { Breakfast: "Poha, Jalebi, Sprouts, Milk/Tea", Lunch: "Dal Makhani, Veg Biryani, Raita, Papad", Snacks: "Bread Pakora, Tomato Ketchup, Coffee", Dinner: "Matar Paneer / Egg Curry, Roti, Rice" },
    Thursday: { Breakfast: "Masala Dosa, Sambhar, Chutney, Tea", Lunch: "Kadi Pakoda, Aloo Jeera, Rice, Roti", Snacks: "Macaroni Pasta, Cold Coffee", Dinner: "Malai Kofta, Yellow Dal, Jeera Rice, Ice Cream" },
    Friday: { Breakfast: "Paneer Bhurji, Toast, Omelette, Tea", Lunch: "Veg Kofta, Arhar Dal, Rice, Roti, Salad", Snacks: "Aloo Tikki Chaat, Ginger Tea", Dinner: "Shahi Paneer, Dal Panchratna, Naan/Roti" },
    Saturday: { Breakfast: "Chole Kulche, Lassi, Tea", Lunch: "Khichdi, Aloo Chokha, Papad, Pickle", Snacks: "Spring Rolls, Schezwan Sauce, Tea", Dinner: "Paneer Butter Masala, Pulao, Rasgulla" },
    Sunday: { Breakfast: "Puri Sabzi, Halwa, Coffee", Lunch: "Special Veg Thali, Paneer Tikka, Sweet Lassi", Snacks: "Bhel Puri, Nimbu Pani", Dinner: "Veg Hakka Noodles, Manchurian, Fried Rice" }
  },
  messFeedback: [
    { meal: "Dinner", rating: 4, comment: "Kadhai Paneer and Gulab Jamun were super fresh today!", time: "Yesterday" },
    { meal: "Breakfast", rating: 5, comment: "Hot Aloo Parathas with curd hit the spot before 9 AM lab.", time: "2 days ago" }
  ],
  attendance: [
    { id: 1, subject: "Database Management (DBMS)", attended: 22, total: 26 },
    { id: 2, subject: "Web Dev & App Design (WDA)", attended: 19, total: 22 },
    { id: 3, subject: "System Programming (SPS)", attended: 15, total: 21 },
    { id: 4, subject: "C Programming Language", attended: 24, total: 28 },
    { id: 5, subject: "Professional Conversation", attended: 14, total: 16 }
  ],
  expenses: [
    { id: 1, title: "Night Canteen Maggi & Cold Coffee", amount: 140, category: "Food", date: "Dec 05" },
    { id: 2, title: "SPS & DBMS Lab File Spiral Binding", amount: 220, category: "Books", date: "Dec 04" },
    { id: 3, title: "Auto to Lulu Mall & Gomti Nagar", amount: 340, category: "Travel", date: "Dec 02" },
    { id: 4, title: "Hostel Room Extension Board & Detergents", amount: 650, category: "Hostel", date: "Dec 01" },
    { id: 5, title: "Fruit Juice & Evening Snacks", amount: 1100, category: "Food", date: "Nov 28" }
  ],
  tasks: [
    { id: 1, title: "Build CampusHub Frontend Prototype", course: "WDA", due: "2026-12-10", status: "progress" },
    { id: 2, title: "ER Diagram & Normalization Assignment 3", course: "DBMS", due: "2026-12-08", status: "todo" },
    { id: 3, title: "CLI Digital Study Locker Shell Wrapper", course: "SPS", due: "2026-11-28", status: "done" },
    { id: 4, title: "Pointers & Dynamic Memory Lab Record", course: "C Prog", due: "2026-12-12", status: "todo" }
  ],
  clubApplications: [
    { id: 1, name: "Robin Kumar", roll: "LCB2026033", club: "Axios — Competitive Programming", link: "codeforces.com/profile/robinkumar", status: "Under Review" }
  ]
};

function cloneObject(obj) {
  return JSON.parse(JSON.stringify(obj));
}

let registeredUsers = JSON.parse(localStorage.getItem(USERS_KEY)) || cloneObject(defaultUsers);
let activeUser = JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || cloneObject(defaultData);

let currentEventFilter = "All";
let selectedMessDay = "Monday";
let currentRating = 4;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateOverviewKPIs();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = message;
  toast.classList.remove("hidden");
  setTimeout(function () {
    toast.classList.add("hidden");
  }, 2500);
}

// ==================== 2. AUTHENTICATION LOGIC ====================
function switchAuthMode(mode) {
  const loginForm = document.getElementById("login-form");
  const regForm = document.getElementById("register-form");
  const btnLogin = document.getElementById("tab-btn-login");
  const btnReg = document.getElementById("tab-btn-register");

  if (mode === "login") {
    loginForm.classList.remove("hidden");
    regForm.classList.add("hidden");
    btnLogin.classList.add("active");
    btnReg.classList.remove("active");
  } else {
    loginForm.classList.add("hidden");
    regForm.classList.remove("hidden");
    btnReg.classList.add("active");
    btnLogin.classList.remove("active");
  }
}

function fillDemoCredentials() {
  document.getElementById("login-email").value = "lcb2026033@iiitl.ac.in";
  document.getElementById("login-password").value = "iiitl2026";
  document.getElementById("login-error").classList.add("hidden");
}

function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  input.type = input.type === "password" ? "text" : "password";
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const errBox = document.getElementById("login-error");

  const user = registeredUsers.find(function (u) {
    return u.email.toLowerCase() === email && u.password === password;
  });

  if (!user) {
    errBox.textContent = 'Invalid email or password. Click "Auto-fill Demo Student" or create an account.';
    errBox.classList.remove("hidden");
    return;
  }

  errBox.classList.add("hidden");
  activeUser = user;
  localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
  enterApp();
  showToast("Welcome back, " + activeUser.name + "!");
}

function handleRegister(event) {
  event.preventDefault();
  const newUser = {
    name: document.getElementById("reg-name").value.trim(),
    roll: document.getElementById("reg-roll").value.trim().toUpperCase(),
    branch: document.getElementById("reg-branch").value,
    email: document.getElementById("reg-email").value.trim().toLowerCase(),
    password: document.getElementById("reg-password").value
  };

  registeredUsers = registeredUsers.filter(function (u) {
    return u.email !== newUser.email;
  });
  registeredUsers.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));

  activeUser = newUser;
  localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
  enterApp();
  showToast("Account created! Welcome, " + activeUser.name);
}

function handleLogout() {
  activeUser = null;
  localStorage.removeItem(SESSION_KEY);
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("auth-screen").classList.remove("hidden");
  showToast("Signed out successfully");
}

function applyUserProfileToUI() {
  if (!activeUser) return;
  const parts = activeUser.name.split(" ");
  let initials = parts[0][0];
  if (parts.length > 1) initials += parts[1][0];

  document.getElementById("user-avatar").textContent = initials.toUpperCase();
  document.getElementById("user-display-name").textContent = activeUser.name;
  document.getElementById("user-display-meta").textContent = activeUser.branch + " • " + activeUser.roll;

  document.getElementById("res-author").value = activeUser.name + " (" + activeUser.branch + ")";
  document.getElementById("club-applicant").value = activeUser.name;
  document.getElementById("club-roll").value = activeUser.roll;
}

function enterApp() {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  applyUserProfileToUI();
  switchTab("overview");
  renderAll();
}

// ==================== 3. NAVIGATION, THEME & CLOCK ====================
const tabTitles = {
  overview: ["Dashboard Overview", "Here is your live campus snapshot for IIIT Lucknow."],
  events: ["College Event Portal & Hub", "Discover upcoming technical fests, Axios workshops, and cultural nights."],
  resources: ["Student Resource Sharing", "Download or upload PYQs, lecture notes, and lab manuals across semesters."],
  mess: ["Smart Mess & Canteen Menu", "Check daily menus, live operating hours, and submit meal ratings."],
  attendance: ["Timetable & Bunk Manager", "Track your 75% attendance margin and safely plan upcoming classes."],
  expenses: ["Hostel Expense Tracker", "Log daily canteen, travel, and stationery expenses against your monthly cap."],
  kanban: ["Assignment & Task Organizer", "Manage lab records, project deadlines, and coursework across stages."],
  campus: ["Campus Tour & Map Guide", "Explore IIIT Lucknow academic blocks, labs, library, and coordinator contacts."],
  clubs: ["Club Recruitment & Portfolio", "Explore technical & cultural societies and apply for Semester 1 inductions."]
};

function switchTab(tabId) {
  const sections = document.querySelectorAll(".tab-section");
  sections.forEach(function (sec) {
    sec.classList.add("hidden");
  });
  document.getElementById("tab-" + tabId).classList.remove("hidden");

  const buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach(function (btn) {
    if (btn.getAttribute("data-tab") === tabId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  const firstName = activeUser ? activeUser.name.split(" ")[0] : "Student";
  document.getElementById("page-title").textContent = tabTitles[tabId][0];
  document.getElementById("page-subtitle").textContent =
    tabId === "overview"
      ? "Welcome back, " + firstName + "! " + tabTitles[tabId][1]
      : tabTitles[tabId][1];

  // Close mobile sidebar if open
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar-backdrop").classList.add("hidden");
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebar-backdrop").classList.toggle("hidden");
}

function toggleTheme() {
  document.body.classList.toggle("dark-theme");
}

function resetDemoData() {
  if (confirm("Reset all CampusHub data back to default IIIT Lucknow demo state?")) {
    state = cloneObject(defaultData);
    saveState();
    renderAll();
    showToast("Demo data restored");
  }
}

function updateClock() {
  const now = new Date();
  document.getElementById("live-clock").textContent = now.toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// ==================== 4. MODULE 1: EVENTS ====================
function filterEvents(category) {
  currentEventFilter = category;
  const btns = document.querySelectorAll("#event-filters .filter-btn");
  btns.forEach(function (btn) {
    if (btn.textContent.indexOf(category) !== -1 || (category === "All" && btn.textContent === "All Events")) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  renderEvents();
}

function toggleEventRSVP(id) {
  const ev = state.events.find(function (item) {
    return item.id === id;
  });
  if (!ev) return;

  ev.registered = !ev.registered;
  ev.seats += ev.registered ? -1 : 1;
  saveState();
  renderEvents();
  showToast(ev.registered ? "Registered for " + ev.title + "!" : "Cancelled RSVP for " + ev.title);
}

function renderEvents() {
  const query = document.getElementById("event-search").value.toLowerCase();
  const filtered = state.events.filter(function (ev) {
    const matchCat = currentEventFilter === "All" || ev.category === currentEventFilter;
    const matchText = ev.title.toLowerCase().indexOf(query) !== -1 || ev.club.toLowerCase().indexOf(query) !== -1;
    return matchCat && matchText;
  });

  document.getElementById("events-grid").innerHTML = filtered.map(function (ev) {
    return `
      <div class="card">
        <div class="card-header">
          <span class="badge-soft">${ev.category}</span>
          <small class="muted-text"><strong>${ev.seats} seats left</strong></small>
        </div>
        <h3>${ev.title}</h3>
        <small><strong>${ev.club}</strong></small>
        <p class="body-text">${ev.desc}</p>
        <div class="divider"></div>
        <small class="muted-text">🕒 ${ev.date}</small>
        <small class="muted-text">📍 ${ev.venue}</small>
        <button type="button" class="${ev.registered ? "btn-secondary" : "btn-primary"}" onclick="toggleEventRSVP(${ev.id})">
          ${ev.registered ? "✓ Registered" : "RSVP Now"}
        </button>
      </div>
    `;
  }).join("");
}

// ==================== 5. MODULE 2: RESOURCES ====================
function addResource(event) {
  event.preventDefault();
  state.resources.unshift({
    id: Date.now(),
    title: document.getElementById("res-title").value,
    subject: document.getElementById("res-subject").value,
    type: document.getElementById("res-type").value,
    link: document.getElementById("res-link").value,
    author: document.getElementById("res-author").value,
    date: "Just now"
  });
  event.target.reset();
  if (activeUser) {
    document.getElementById("res-author").value = activeUser.name + " (" + activeUser.branch + ")";
  }
  saveState();
  renderResources();
  showToast("Study resource published to vault!");
}

function renderResources() {
  const query = document.getElementById("res-search").value.toLowerCase();
  const subjectFilter = document.getElementById("res-filter-subject").value;

  const filtered = state.resources.filter(function (r) {
    const matchSub = subjectFilter === "All" || r.subject === subjectFilter;
    const matchQuery = r.title.toLowerCase().indexOf(query) !== -1 || r.subject.toLowerCase().indexOf(query) !== -1;
    return matchSub && matchQuery;
  });

  document.getElementById("resources-list").innerHTML = filtered.map(function (r) {
    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="inline-row">
              <span class="badge-solid">${r.subject}</span>
              <span class="badge-soft">${r.type}</span>
            </div>
            <h4 style="margin-top: 6px;">📄 ${r.title}</h4>
            <small class="muted-text">Shared by ${r.author} • ${r.date}</small>
          </div>
          <a href="${r.link}" target="_blank" class="btn-secondary" style="text-decoration: none;">Open Drive ↗</a>
        </div>
      </div>
    `;
  }).join("");
}

// ==================== 6. MODULE 3: SMART MESS ====================
function selectMessDay(day) {
  selectedMessDay = day;
  renderMess();
}

function renderMess() {
  const days = Object.keys(state.messMenu);
  document.getElementById("mess-day-tabs").innerHTML = days.map(function (day) {
    const activeClass = selectedMessDay === day ? "active" : "";
    return `<button type="button" class="filter-btn ${activeClass}" onclick="selectMessDay('${day}')">${day}</button>`;
  }).join("");

  const menu = state.messMenu[selectedMessDay];
  const mealTimes = {
    Breakfast: "7:30 AM – 9:30 AM",
    Lunch: "12:30 PM – 2:30 PM",
    Snacks: "5:00 PM – 6:15 PM",
    Dinner: "7:30 PM – 9:30 PM"
  };

  document.getElementById("mess-menu-cards").innerHTML = Object.keys(menu).map(function (meal) {
    return `
      <div class="card">
        <div class="card-header">
          <strong>${meal}</strong>
          <small class="muted-text">${mealTimes[meal]}</small>
        </div>
        <p class="body-text">${menu[meal]}</p>
      </div>
    `;
  }).join("");

  document.getElementById("mess-feedback-list").innerHTML = state.messFeedback.map(function (f) {
    return `
      <div class="sub-item">
        <div class="card-header">
          <strong>${f.meal} • ${"★".repeat(f.rating)}</strong>
          <small class="muted-text">${f.time}</small>
        </div>
        <p class="body-text" style="margin-top: 4px;">${f.comment}</p>
      </div>
    `;
  }).join("");
}

function setRating(n) {
  currentRating = n;
  const stars = document.querySelectorAll("#star-selector .star-btn");
  stars.forEach(function (btn, index) {
    if (index < n) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function submitMessFeedback(event) {
  event.preventDefault();
  state.messFeedback.unshift({
    meal: document.getElementById("fb-meal").value,
    rating: currentRating,
    comment: document.getElementById("fb-comment").value,
    time: "Just now"
  });
  document.getElementById("fb-comment").value = "";
  saveState();
  renderMess();
  showToast("Meal rating sent to Mess Committee!");
}

// ==================== 7. MODULE 4: ATTENDANCE & BUNK MANAGER ====================
function addSubject(event) {
  event.preventDefault();
  const attended = parseInt(document.getElementById("sub-attended").value, 10);
  const total = parseInt(document.getElementById("sub-total").value, 10);

  if (attended > total) {
    showToast("Attended classes cannot exceed total classes!");
    return;
  }

  state.attendance.push({
    id: Date.now(),
    subject: document.getElementById("sub-name").value,
    attended: attended,
    total: total
  });
  event.target.reset();
  saveState();
  renderAttendance();
  showToast("Course added to tracker");
}

function markClass(id, isPresent) {
  const sub = state.attendance.find(function (item) {
    return item.id === id;
  });
  if (!sub) return;

  sub.total += 1;
  if (isPresent) sub.attended += 1;
  saveState();
  renderAttendance();
}

function renderAttendance() {
  document.getElementById("attendance-grid").innerHTML = state.attendance.map(function (s) {
    const pct = ((s.attended / s.total) * 100).toFixed(1);
    const isSafe = pct >= 75;
    const canBunk = Math.floor((s.attended - 0.75 * s.total) / 0.75);
    const mustAttend = Math.ceil((0.75 * s.total - s.attended) / 0.25);

    let statusMessage = "";
    if (isSafe) {
      statusMessage = canBunk > 0
        ? "Safe: You can bunk next " + canBunk + " class(es)."
        : "On the edge: Attend next class to stay ≥ 75%.";
    } else {
      statusMessage = "Alert: Attend next " + mustAttend + " class(es) continuously to reach 75%.";
    }

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h4>${s.subject}</h4>
            <small class="muted-text">${s.attended} / ${s.total} classes attended</small>
          </div>
          <span class="${isSafe ? "text-safe" : "text-danger"}" style="font-size: 18px;">${pct}%</span>
        </div>

        <div class="progress-track">
          <div class="progress-fill ${isSafe ? "" : "danger"}" style="width: ${Math.min(pct, 100)}%"></div>
        </div>

        <small class="${isSafe ? "muted-text" : "text-danger"}">${statusMessage}</small>

        <div class="grid-2">
          <button type="button" class="btn-primary" onclick="markClass(${s.id}, true)">+ Attended</button>
          <button type="button" class="btn-secondary" onclick="markClass(${s.id}, false)">+ Bunked</button>
        </div>
      </div>
    `;
  }).join("");
}

// ==================== 8. MODULE 5: EXPENSE TRACKER ====================
function addExpense(event) {
  event.preventDefault();
  state.expenses.unshift({
    id: Date.now(),
    title: document.getElementById("exp-title").value,
    amount: parseInt(document.getElementById("exp-amount").value, 10),
    category: document.getElementById("exp-cat").value,
    date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
  });
  event.target.reset();
  saveState();
  renderExpenses();
  showToast("Expense logged");
}

function renderExpenses() {
  const budget = 5000;
  let total = 0;
  state.expenses.forEach(function (item) {
    total += item.amount;
  });

  const rem = Math.max(budget - total, 0);
  const pct = Math.min((total / budget) * 100, 100);

  document.getElementById("budget-bar").style.width = pct + "%";
  document.getElementById("expense-total-label").textContent = "Spent: ₹" + total.toLocaleString();
  document.getElementById("expense-rem-label").textContent = "Remaining: ₹" + rem.toLocaleString();

  const categories = ["Food", "Travel", "Books", "Hostel"];
  document.getElementById("expense-category-cards").innerHTML = categories.map(function (cat) {
    let sum = 0;
    state.expenses.forEach(function (item) {
      if (item.category === cat) sum += item.amount;
    });
    return `
      <div class="card">
        <small class="kpi-label">${cat}</small>
        <strong style="font-size: 16px;">₹${sum.toLocaleString()}</strong>
      </div>
    `;
  }).join("");

  document.getElementById("expense-list").innerHTML = state.expenses.map(function (ex) {
    return `
      <div class="tx-row">
        <div>
          <strong>${ex.title}</strong>
          <div class="muted-text">${ex.category} • ${ex.date}</div>
        </div>
        <strong style="color: var(--primary);">-₹${ex.amount}</strong>
      </div>
    `;
  }).join("");
}

// ==================== 9. MODULE 6: KANBAN BOARD ====================
function addTask(event) {
  event.preventDefault();
  state.tasks.push({
    id: Date.now(),
    title: document.getElementById("task-title").value,
    course: document.getElementById("task-course").value,
    due: document.getElementById("task-due").value,
    status: "todo"
  });
  event.target.reset();
  saveState();
  renderKanban();
  showToast("Task added to To-Do");
}

function moveTask(id, nextStatus) {
  const task = state.tasks.find(function (t) {
    return t.id === id;
  });
  if (task) task.status = nextStatus;
  saveState();
  renderKanban();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(function (t) {
    return t.id !== id;
  });
  saveState();
  renderKanban();
}

function renderKanban() {
  const cols = { todo: [], progress: [], done: [] };
  state.tasks.forEach(function (t) {
    cols[t.status].push(t);
  });

  document.getElementById("count-todo").textContent = cols.todo.length;
  document.getElementById("count-progress").textContent = cols.progress.length;
  document.getElementById("count-done").textContent = cols.done.length;

  function renderTaskCard(t) {
    return `
      <div class="sub-item stack-sm">
        <div class="card-header">
          <span class="badge-solid">${t.course}</span>
          <button type="button" class="link-btn" onclick="deleteTask(${t.id})">✕</button>
        </div>
        <strong>${t.title}</strong>
        <div class="card-header">
          <small class="muted-text">📅 ${t.due}</small>
          <div class="task-actions">
            ${t.status !== "todo" ? `<button type="button" class="mini-move-btn" onclick="moveTask(${t.id}, 'todo')">To-Do</button>` : ""}
            ${t.status !== "progress" ? `<button type="button" class="mini-move-btn" onclick="moveTask(${t.id}, 'progress')">Doing</button>` : ""}
            ${t.status !== "done" ? `<button type="button" class="mini-move-btn" onclick="moveTask(${t.id}, 'done')">Done</button>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("col-todo").innerHTML = cols.todo.map(renderTaskCard).join("");
  document.getElementById("col-progress").innerHTML = cols.progress.map(renderTaskCard).join("");
  document.getElementById("col-done").innerHTML = cols.done.map(renderTaskCard).join("");
}

// ==================== 10. MODULE 7: CAMPUS TOUR & MAP ====================
const campusZones = {
  admin: {
    name: "Admin & Academic Block",
    tag: "Core Academic Zone",
    floors: [
      "Ground Floor: Registrar Office, Exam Cell, Lecture Hall 1 & 2",
      "1st Floor: CS & IT Faculty Cabins, Seminar Hall",
      "2nd Floor: Electronics & Mathematics Department"
    ],
    head: "Prof. R. K. Sharma (Dean Academics)",
    contact: "academics@iiitl.ac.in • Ext: 204"
  },
  labs: {
    name: "Computer Center & Software Labs",
    tag: "24x7 High-Speed LAN Zone",
    floors: [
      "Ground Floor: CC-1 (DBMS & WDA Programming Lab)",
      "1st Floor: CC-2 (Linux, SPS & Cloud Computing Lab)",
      "2nd Floor: AI/ML Research & High-Performance Cluster"
    ],
    head: "Dr. Neha Gupta (Lab In-Charge)",
    contact: "cc-support@iiitl.ac.in • Ext: 312"
  },
  library: {
    name: "Central Library & Digital Archive",
    tag: "Open 8:00 AM – 12:00 Midnight",
    floors: [
      "Ground Floor: Circulation Desk, Textbooks & Reference Wing",
      "1st Floor: Silent Reading Room, IEEE/ACM Digital Portal"
    ],
    head: "Mr. A. K. Verma (Chief Librarian)",
    contact: "library@iiitl.ac.in • Ext: 118"
  },
  hostel: {
    name: "Hostels, Annapurna Mess & Sports Complex",
    tag: "Residential & Recreation Zone",
    floors: [
      "Boys Hostels (BH-1, BH-2) & Girls Hostel (GH-1)",
      "Central Mess Hall & Late-Night Canteen",
      "Floodlit Cricket Ground, Volleyball, Badminton & Basketball Courts"
    ],
    head: "Dr. S. Mishra (Chief Warden)",
    contact: "warden@iiitl.ac.in • Ext: 401"
  }
};

function selectCampusZone(zoneKey) {
  const z = campusZones[zoneKey];
  document.getElementById("campus-zone-detail").innerHTML = `
    <div><span class="badge-solid">${z.tag}</span></div>
    <h3>${z.name}</h3>
    <p class="section-mini-title">Floor Directory</p>
    <ul class="floor-list">
      ${z.floors.map(function (f) {
        return `<li>🏢 ${f}</li>`;
      }).join("")}
    </ul>
    <div class="sub-item">
      <strong>${z.head}</strong>
      <div class="muted-text">${z.contact}</div>
    </div>
  `;
}

// ==================== 11. MODULE 8: CLUBS ====================
function submitClubApplication(event) {
  event.preventDefault();
  state.clubApplications.unshift({
    id: Date.now(),
    name: document.getElementById("club-applicant").value,
    roll: document.getElementById("club-roll").value,
    club: document.getElementById("club-choice").value,
    link: document.getElementById("club-link").value,
    status: "Submitted"
  });
  document.getElementById("club-pitch").value = "";
  saveState();
  renderClubs();
  showToast("Club induction application submitted!");
}

function renderClubs() {
  document.getElementById("club-applications-list").innerHTML = state.clubApplications.map(function (app) {
    return `
      <div class="sub-item card-header">
        <div>
          <strong>${app.club}</strong>
          <div class="muted-text">${app.name} (${app.roll}) • ${app.link}</div>
        </div>
        <span class="badge-solid">${app.status}</span>
      </div>
    `;
  }).join("");
}

// ==================== 12. OVERVIEW KPI SYNC & BOOT ====================
function updateOverviewKPIs() {
  let totalAtt = 0;
  let totalCls = 0;
  state.attendance.forEach(function (s) {
    totalAtt += s.attended;
    totalCls += s.total;
  });
  const avgAtt = totalCls ? ((totalAtt / totalCls) * 100).toFixed(1) : "0.0";
  document.getElementById("kpi-attendance").textContent = avgAtt + "%";

  let totalExp = 0;
  state.expenses.forEach(function (e) {
    totalExp += e.amount;
  });
  document.getElementById("kpi-expense").textContent = "₹" + totalExp.toLocaleString();

  const activeTasks = state.tasks.filter(function (t) {
    return t.status !== "done";
  }).length;
  document.getElementById("kpi-tasks").textContent = activeTasks + " Active";
  document.getElementById("kpi-events").textContent = state.events.length + " Upcoming";

  const todayMenu = state.messMenu[selectedMessDay];
  const mealKeys = Object.keys(todayMenu).slice(0, 3);
  document.getElementById("overview-mess-preview").innerHTML = mealKeys.map(function (m) {
    return `
      <div class="sub-item">
        <strong>${m}: </strong><span>${todayMenu[m]}</span>
      </div>
    `;
  }).join("");

  document.getElementById("overview-events-preview").innerHTML = state.events.slice(0, 3).map(function (ev) {
    return `
      <div class="sub-item card-header">
        <div>
          <strong>${ev.title}</strong>
          <div class="muted-text">${ev.date}</div>
        </div>
        <span class="badge-soft">${ev.category}</span>
      </div>
    `;
  }).join("");
}

function renderAll() {
  renderEvents();
  renderResources();
  renderMess();
  renderAttendance();
  renderExpenses();
  renderKanban();
  selectCampusZone("admin");
  renderClubs();
  updateOverviewKPIs();
}

// Initialize App
updateClock();
setInterval(updateClock, 30000);

if (activeUser) {
  enterApp();
} else {
  fillDemoCredentials();
}
