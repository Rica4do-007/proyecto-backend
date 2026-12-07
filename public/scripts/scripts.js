// 1. Global Configuration
const API_URL = '/app';

// 2. Authentication Functions (Register / Login)
async function register() {
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    try {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Successfully registered! Please log in.");
            toggleAuthForms();
        } else {
            alert(data.message || "Registration failed. Please try again.");
        }
    } catch (error) {
        console.error("Registration error:", error);
        alert("Could not connect to the server. Please try again.");
    }
}

async function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('token', data.token);
            showLandingView();
        } else {
            alert(data.message || "Incorrect credentials");
        }
    } catch (error) {
        console.error("Login error:", error);
        alert("Connection error while trying to log in.");
    }
}

// 3. Task Management Functions (CRUD)
async function createTask() {
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;
    const token = localStorage.getItem('token');

    const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, description, status: 'pending' })
    });

    if (res.ok) {
        document.getElementById('task-title').value = '';
        document.getElementById('task-desc').value = '';
        loadTasks();
    } else {
        const errorData = await res.json().catch(() => ({}));
        alert(`Error creating task: ${errorData.message || "Invalid input"}`);
    }
}

async function loadTasks() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const res = await fetch(`${API_URL}/tasks`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!res.ok) return;

        const data = await res.json();
        const container = document.getElementById('tasks-container');
        if (!container) return;
        container.innerHTML = '';

        const taskList = data.tasks || data.data || (Array.isArray(data) ? data : null);

        if (taskList && Array.isArray(taskList)) {
            taskList.forEach(t => {
                container.innerHTML += `
                    <div class="card">
                        <h3>${t.title}</h3>
                        <p>${t.description || 'No description'}</p>
                        <p><strong>Status:</strong> <span class="status-${t.status}">${t.status}</span></p>
                        
                        <div class="actions">
                            <button class="btn-proceso" onclick="updateTaskStatus('${t._id}', 'in_progress')">⏳ In Progress</button>
                            <button class="btn-hecho" onclick="updateTaskStatus('${t._id}', 'done')">✅ Done</button>
                            <button class="delete-btn" onclick="deleteTask('${t._id}')">🗑️ Delete</button>
                        </div>
                    </div>
                `;
            });
        }
    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

async function updateTaskStatus(id, newStatus) {
    const token = localStorage.getItem('token');

    try {
        const res = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: newStatus })
        });

        if (res.ok) {
            loadTasks();
        } else {
            alert("Error updating status");
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this?")) return;

    const token = localStorage.getItem('token');

    try {
        const res = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (res.ok) {
            loadTasks();
        } else {
            alert("The task could not be deleted. Please try again.");
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

// 4. Interface Management: Show/Hide Sections
function showAuthView() {
    document.getElementById('landing-section').classList.add('hidden');
    document.getElementById('auth-section').classList.remove('hidden');
    document.getElementById('tasks-section').classList.add('hidden');
}

function showLandingView() {
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('tasks-section').classList.add('hidden');
    document.getElementById('landing-section').classList.remove('hidden');
    updateUIState();
}

function showDashboardView() {
    document.getElementById('landing-section').classList.add('hidden');
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('tasks-section').classList.remove('hidden');
    loadTasks();
}

function handleProfileClick() {
    const token = localStorage.getItem('token');
    if (token) {
        showDashboardView();
    } else {
        showAuthView();
    }
}

function toggleAuthForms(event) {
    if (event) event.preventDefault();
    document.getElementById('login-sub-section').classList.toggle('hidden');
    document.getElementById('register-sub-section').classList.toggle('hidden');
}

function logout() {
    localStorage.removeItem('token');
    updateUIState();
    showLandingView();
}

// UI State Manager

function updateUIState() {
    const token = localStorage.getItem('token');
    const profileText = document.getElementById('profile-btn-text');
    const profileImg = document.getElementById('profile-icon-img');
    const heroButtonsContainer = document.getElementById('hero-buttons-container');

    if (token) {
        // --- LOGGED IN STATE: Show ONLY the profile icon ---
        if (profileText) profileText.style.display = 'none';
        if (profileImg) profileImg.style.display = 'inline-block';
        
        if (heroButtonsContainer) {
            heroButtonsContainer.innerHTML = `
                <button onclick="showDashboardView()" class="hero-btn-orange">Build your Routine</button>
                <button onclick="alert('Opening library...')" class="hero-btn-blue">Browse Library →</button>
            `;
        }
    } else {
        // --- LOGGED OUT STATE: Show ONLY "Sign Up" text ---
        if (profileText) {
            profileText.style.display = 'inline';
            profileText.innerText = "Sign Up";
        }
        if (profileImg) profileImg.style.display = 'none';
        
        if (heroButtonsContainer) {
            heroButtonsContainer.innerHTML = `
                <button onclick="showAuthView()" class="hero-btn-orange">Get Started</button>
            `;
        }
    }
}

// 5. Initialization: Update UI state on page load
document.addEventListener("DOMContentLoaded", () => {
    updateUIState();
});

const WORKOUT_STORAGE_KEY = 'drillup_activity_workouts';
const BOARD_CATEGORIES = ['drills', 'calisthenics', 'gym', 'custom'];

function loadWorkouts() {
    try {
        const raw = localStorage.getItem(WORKOUT_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveWorkouts(workouts) {
    localStorage.setItem(WORKOUT_STORAGE_KEY, JSON.stringify(workouts));
}

function toggleFormVisibility(forceOpen = false) {
    const form = document.getElementById('create-workout-form');
    if (!form) return;
    if (forceOpen) {
        form.classList.remove('hidden');
    } else {
        form.classList.toggle('hidden');
    }
}

function toggleProgressVisibility() {
    const panel = document.getElementById('progress-summary-panel');
    if (!panel) return;
    panel.classList.toggle('hidden');
    renderProgressSummary(loadWorkouts());
}

function toggleCustomComboBox() {
    const select = document.getElementById('workout-category');
    const box = document.getElementById('custom-categories-box');
    if (!select || !box) return;
    box.classList.toggle('hidden', select.value !== 'custom');
}

function handleWorkoutSubmit(event) {
    event.preventDefault();

    const titleInput = document.getElementById('workout-title');
    const categorySelect = document.getElementById('workout-category');
    const dateInput = document.getElementById('workout-date');
    const notesInput = document.getElementById('workout-notes');

    const title = titleInput ? titleInput.value.trim() : '';
    if (!title) return;

    const category = categorySelect ? categorySelect.value : 'drills';
    const selectedCombos = Array.from(
        document.querySelectorAll('input[name="customCombo"]:checked')
    ).map(input => input.value);

    const newWorkout = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title,
        category: BOARD_CATEGORIES.includes(category) ? category : 'drills',
        customCombo: category === 'custom'
            ? (selectedCombos.length ? selectedCombos.join(' + ') : 'Custom Mix')
            : '',
        scheduleDate: dateInput ? dateInput.value.trim() : '',
        notes: notesInput ? notesInput.value.trim() : '',
        completed: false
    };

    const workouts = loadWorkouts();
    workouts.push(newWorkout);
    saveWorkouts(workouts);

    if (titleInput) titleInput.value = '';
    if (dateInput) dateInput.value = '';
    if (notesInput) notesInput.value = '';
    document.querySelectorAll('input[name="customCombo"]').forEach(cb => {
        cb.checked = false;
    });

    renderAllActivityViews();
}

function toggleWorkoutCompleted(id) {
    const workouts = loadWorkouts().map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
    );
    saveWorkouts(workouts);
    renderAllActivityViews();
}

function deleteWorkout(id) {
    const workouts = loadWorkouts().filter(item => item.id !== id);
    saveWorkouts(workouts);
    renderAllActivityViews();
}

function renderWorkoutBoard(workouts) {
    const emptyMsg = document.getElementById('empty-workouts-msg');
    const boardGrid = document.getElementById('activity-board-grid');
    if (!emptyMsg || !boardGrid) return;

    if (workouts.length === 0) {
        emptyMsg.classList.remove('hidden');
        boardGrid.classList.add('hidden');
        return;
    }

    emptyMsg.classList.add('hidden');
    boardGrid.classList.remove('hidden');

    BOARD_CATEGORIES.forEach(cat => {
        const columnEl = document.getElementById(`board-${cat}`);
        if (!columnEl) return;

        const items = workouts.filter(w => w.category === cat);
        if (items.length === 0) {
            columnEl.innerHTML = `<p class="muted-note">No items yet</p>`;
            return;
        }

        columnEl.innerHTML = items.map(item => `
            <div class="workout-card ${item.completed ? 'is-completed' : ''}">
                <h4>${escapeHtml(item.title)}</h4>
                ${item.customCombo ? `<span class="combo-pill">${escapeHtml(item.customCombo)}</span>` : ''}
                ${item.scheduleDate ? `<p class="workout-meta"><strong>When:</strong> ${escapeHtml(item.scheduleDate)}</p>` : ''}
                ${item.notes ? `<p class="workout-meta">${escapeHtml(item.notes)}</p>` : ''}
                <div class="workout-card-actions">
                    <button type="button" onclick="toggleWorkoutCompleted('${item.id}')">
                        ${item.completed ? 'Completed ✓' : 'Mark Done'}
                    </button>
                    <button type="button" onclick="deleteWorkout('${item.id}')">Delete</button>
                </div>
            </div>
        `).join('');
    });
}

function renderProgressSummary(workouts) {
    const container = document.getElementById('progress-stats-content');
    if (!container) return;

    const total = workouts.length;
    const completed = workouts.filter(w => w.completed).length;
    const countsByCategory = BOARD_CATEGORIES.reduce((acc, cat) => {
        acc[cat] = workouts.filter(w => w.category === cat).length;
        return acc;
    }, {});

    container.innerHTML = `
        <p><strong>Completed:</strong> ${completed} / ${total} workouts</p>
        <p>
            <strong>By Board:</strong>
            Drills (${countsByCategory.drills}),
            Calisthenics (${countsByCategory.calisthenics}),
            Gym (${countsByCategory.gym}),
            Custom (${countsByCategory.custom})
        </p>
    `;
}

function renderWorkoutCalendar(workouts) {
    const calContainer = document.getElementById('workout-calendar-list');
    if (!calContainer) return;

    const scheduled = workouts.filter(w => w.scheduleDate);
    if (scheduled.length === 0) {
        calContainer.innerHTML = `<p class="muted-note">Add a date or day when creating a workout to see it scheduled here.</p>`;
        return;
    }

    calContainer.innerHTML = `
        <ul class="calendar-schedule-list">
            ${scheduled.map(item => `
                <li>
                    <strong>${escapeHtml(item.scheduleDate)}</strong> — ${escapeHtml(item.title)}
                    <em>(${escapeHtml(item.customCombo || item.category)})</em>
                </li>
            `).join('')}
        </ul>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function renderAllActivityViews() {
    const workouts = loadWorkouts();
    renderWorkoutBoard(workouts);
    renderProgressSummary(workouts);
    renderWorkoutCalendar(workouts);
}

document.addEventListener('DOMContentLoaded', () => {
    const createBtn = document.getElementById('toggle-create-workout-btn');
    const progressBtn = document.getElementById('toggle-progress-btn');
    const categorySelect = document.getElementById('workout-category');
    const workoutForm = document.getElementById('create-workout-form');

    if (createBtn) createBtn.addEventListener('click', () => toggleFormVisibility(false));
    if (progressBtn) progressBtn.addEventListener('click', toggleProgressVisibility);
    if (categorySelect) categorySelect.addEventListener('change', toggleCustomComboBox);
    if (workoutForm) workoutForm.addEventListener('submit', handleWorkoutSubmit);

    renderAllActivityViews();
});