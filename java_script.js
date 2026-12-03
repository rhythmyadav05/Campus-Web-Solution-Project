document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "collegeEventHubRegistrations";

    const searchInput = document.getElementById("search-events");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const eventCards = document.querySelectorAll(".event-card");
    const noEventsMsg = document.getElementById("no-events-msg");
    const registerButtons = document.querySelectorAll(".register-btn");

    const form = document.getElementById("registration-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const eventSelect = document.getElementById("event");
    const formMessage = document.getElementById("form-message");

    const registrationsContainer = document.getElementById("registrations-container");
    const registrationsList = document.getElementById("registrations-list");
    const clearRegistrationsBtn = document.getElementById("clear-registrations");

    let activeCategory = "all";

    function filterEvents() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        eventCards.forEach((card) => {
            const category = card.dataset.category;
            const text = card.textContent.toLowerCase();
            const matchesCategory = activeCategory === "all" || category === activeCategory;
            const matchesSearch = text.includes(query);

            const isVisible = matchesCategory && matchesSearch;
            card.hidden = !isVisible;
            if (isVisible) {
                visibleCount += 1;
            }
        });

        noEventsMsg.hidden = visibleCount > 0;
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");
            activeCategory = button.dataset.category;
            filterEvents();
        });
    });

    searchInput.addEventListener("input", filterEvents);

    registerButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            const selectedEvent = button.dataset.event;
            if (selectedEvent) {
                eventSelect.value = selectedEvent;
            }
            document.getElementById("registration").scrollIntoView({ behavior: "smooth" });
            nameInput.focus();
        });
    });

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        formMessage.hidden = false;
    }

    function loadRegistrations() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    function saveRegistrations(registrations) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
        } catch {
            // Ignore storage errors if disabled
        }
    }

    function renderRegistrations() {
        const registrations = loadRegistrations();
        registrationsList.innerHTML = "";

        if (registrations.length === 0) {
            registrationsContainer.hidden = true;
            return;
        }

        registrationsContainer.hidden = false;

        registrations.forEach((entry) => {
            const li = document.createElement("li");

            const info = document.createElement("span");
            info.textContent = `${entry.name} (${entry.email}) — ${entry.event}`;

            const time = document.createElement("small");
            time.textContent = entry.date;

            li.appendChild(info);
            li.appendChild(time);
            registrationsList.appendChild(li);
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const selectedEvent = eventSelect.value;

        if (!name) {
            showMessage("Please enter your student name.", "error");
            nameInput.focus();
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showMessage("Please enter a valid email address.", "error");
            emailInput.focus();
            return;
        }

        const registrations = loadRegistrations();
        const alreadyRegistered = registrations.some(
            (item) =>
                item.email.toLowerCase() === email.toLowerCase() &&
                item.event === selectedEvent
        );

        if (alreadyRegistered) {
            showMessage(
                `${email} is already registered for ${selectedEvent}.`,
                "error"
            );
            return;
        }

        registrations.push({
            name,
            email,
            event: selectedEvent,
            date: new Date().toLocaleDateString()
        });

        saveRegistrations(registrations);
        renderRegistrations();
        showMessage(
            `Thank you, ${name}! You have successfully registered for ${selectedEvent}.`,
            "success"
        );
        form.reset();
    });

    clearRegistrationsBtn.addEventListener("click", () => {
        saveRegistrations([]);
        renderRegistrations();
        formMessage.hidden = true;
    });

    renderRegistrations();
});
