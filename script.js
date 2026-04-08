// Activities data
const activities = [
    { id: 1, name: "Review project requirements", status: "Pending" },
    { id: 2, name: "Set up development environment", status: "Pending" },
    { id: 3, name: "Create wireframes", status: "Pending" },
    { id: 4, name: "Implement HTML structure", status: "Pending" },
    { id: 5, name: "Add CSS styling", status: "Pending" },
    { id: 6, name: "Write JavaScript interactivity", status: "Pending" },
    { id: 7, name: "Test and debug application", status: "Pending" }
];

// Load from LocalStorage or default data
let activityData = JSON.parse(localStorage.getItem('activityData')) || activities;

// DOM elements
const activityListEl = document.getElementById('activity-list');
const progressBarEl = document.getElementById('progress-bar');
const progressTextEl = document.getElementById('progress-text');

// Render activities
function renderActivities() {
    activityListEl.innerHTML = '';

    activityData.forEach(activity => {
        const activityEl = document.createElement('div');
        activityEl.className = `activity ${activity.status === 'Completed' ? 'completed' : ''}`;

        activityEl.innerHTML = `
            <span>${activity.name}</span>
            <button onclick="toggleStatus(${activity.id})" class="${activity.status === 'Completed' ? 'completed' : ''}">
                ${activity.status === 'Completed' ? '✓ Completed' : 'Mark Completed'}
            </button>
        `;

        activityListEl.appendChild(activityEl);
    });

    updateProgress();
}

// Toggle status
function toggleStatus(id) {
    const activity = activityData.find(a => a.id === id);

    if (activity) {
        activity.status = activity.status === 'Pending' ? 'Completed' : 'Pending';
        localStorage.setItem('activityData', JSON.stringify(activityData));
        renderActivities();
    }
}

// Update progress
function updateProgress() {
    const completedCount = activityData.filter(a => a.status === 'Completed').length;
    const total = activityData.length;
    const percentage = (completedCount / total) * 100;

    progressBarEl.style.width = percentage + '%';
    progressTextEl.textContent = `${completedCount} out of ${total} activities completed`;

    if (completedCount === total) {
        progressTextEl.textContent += ' - Great job!';
    }
}

// Initial render
renderActivities();