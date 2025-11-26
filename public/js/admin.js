// ================= INITIALIZATION =================
document.addEventListener("DOMContentLoaded", function () {
  initializeAdminPanel();
  loadDashboardData();
});

// ================= ADMIN PANEL SETUP =================
function initializeAdminPanel() {
  setupNavigation();
  setupModals();
  setupEventListeners();
}

// ================= NAVIGATION =================
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all items
      navItems.forEach((nav) => nav.classList.remove("active"));

      // Add active class to clicked item
      this.classList.add("active");

      // Show corresponding section
      const sectionId = this.getAttribute("data-section");
      showSection(sectionId);
    });
  });
}

function showSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll(".content-section");
  sections.forEach((section) => section.classList.remove("active"));

  // Show selected section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add("active");

    // Load section-specific data
    switch (sectionId) {
      case "dashboard":
        loadDashboardData();
        break;
      case "events":
        loadEvents();
        break;
      case "notices":
        loadNotices();
        break;
      case "participants":
        loadParticipants();
        break;
    }
  }
}

// ================= MODAL MANAGEMENT =================
function setupModals() {
  // Event Modal
  const eventModal = document.getElementById("eventModal");
  const addEventBtn = document.getElementById("addEventBtn");
  const closeEventModal = document.getElementById("closeEventModal");
  const cancelEventBtn = document.getElementById("cancelEventBtn");

  addEventBtn?.addEventListener("click", () => openModal(eventModal));
  closeEventModal?.addEventListener("click", () => closeModal(eventModal));
  cancelEventBtn?.addEventListener("click", () => closeModal(eventModal));

  // Notice Modal
  const noticeModal = document.getElementById("noticeModal");
  const addNoticeBtn = document.getElementById("addNoticeBtn");
  const closeNoticeModal = document.getElementById("closeNoticeModal");
  const cancelNoticeBtn = document.getElementById("cancelNoticeBtn");

  addNoticeBtn?.addEventListener("click", () => openModal(noticeModal));
  closeNoticeModal?.addEventListener("click", () => closeModal(noticeModal));
  cancelNoticeBtn?.addEventListener("click", () => closeModal(noticeModal));

  // Close modals on outside click
  window.addEventListener("click", (e) => {
    if (e.target === eventModal) closeModal(eventModal);
    if (e.target === noticeModal) closeModal(noticeModal);
  });

  // Close modals on ESC key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(eventModal);
      closeModal(noticeModal);
    }
  });
}

function openModal(modal) {
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
  // Reset forms
  document.getElementById("eventForm")?.reset();
  document.getElementById("noticeForm")?.reset();
}

// ================= EVENT LISTENERS =================
function setupEventListeners() {
  // Logout button
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    if (confirm("Are you sure you want to logout?")) {
      window.location.href = "index.html";
    }
  });

  // Event form submission
  document
    .getElementById("eventForm")
    ?.addEventListener("submit", handleEventSubmit);

  // Notice form submission
  document
    .getElementById("noticeForm")
    ?.addEventListener("submit", handleNoticeSubmit);
}

// ================= DASHBOARD DATA =================
async function loadDashboardData() {
  try {
    // Load statistics
    const stats = await fetchAdminStats();
    updateDashboardStats(stats);

    // Load recent activity
    const activity = await fetchRecentActivity();
    updateRecentActivity(activity);
  } catch (error) {
    console.error("Error loading dashboard data:", error);
  }
}

async function fetchAdminStats() {
  // Mock data - replace with actual API calls
  return {
    totalParticipants: 156,
    totalEvents: 8,
    totalNotices: 12,
  };
}

function updateDashboardStats(stats) {
  document.getElementById("totalParticipants").textContent =
    stats.totalParticipants;
  document.getElementById("totalEvents").textContent = stats.totalEvents;
  document.getElementById("totalNotices").textContent = stats.totalNotices;
}

async function fetchRecentActivity() {
  // Mock data - replace with actual API calls
  return [
    {
      type: "registration",
      message: "New participant registered for Hackathon",
      time: "2 minutes ago",
    },
    {
      type: "event",
      message: "Cultural Fest event created",
      time: "1 hour ago",
    },
    { type: "notice", message: "New notice published", time: "3 hours ago" },
    {
      type: "registration",
      message: "5 new group registrations",
      time: "5 hours ago",
    },
  ];
}

function updateRecentActivity(activities) {
  const container = document.getElementById("activityList");

  if (!activities || activities.length === 0) {
    container.innerHTML = "<p>No recent activity</p>";
    return;
  }

  container.innerHTML = activities
    .map(
      (activity) => `
        <div class="activity-item">
            <div class="activity-message">${activity.message}</div>
            <div class="activity-time">${activity.time}</div>
        </div>
    `
    )
    .join("");
}

// ================= EVENTS MANAGEMENT =================
async function loadEvents() {
  try {
    const events = await fetchEvents();
    displayEvents(events);
  } catch (error) {
    console.error("Error loading events:", error);
    document.getElementById("eventsList").innerHTML =
      "<p>Error loading events</p>";
  }
}

async function fetchEvents() {
  // Mock data - replace with actual API calls
  return [
    {
      id: 1,
      title: "Annual Hackathon",
      description: "24-hour coding competition with exciting prizes",
      date: "2025-04-20",
      venue: "Computer Lab",
      category: "hackathon",
      maxParticipants: 50,
      currentParticipants: 35,
    },
    {
      id: 2,
      title: "Cultural Fest",
      description:
        "Annual cultural festival with performances and competitions",
      date: "2025-03-15",
      venue: "College Auditorium",
      category: "cultural",
      maxParticipants: 200,
      currentParticipants: 156,
    },
  ];
}

function displayEvents(events) {
  const container = document.getElementById("eventsList");

  if (!events || events.length === 0) {
    container.innerHTML = "<p>No events found. Create your first event!</p>";
    return;
  }

  container.innerHTML = events
    .map(
      (event) => `
        <div class="event-card">
            <div class="event-header">
                <h3 class="event-title">${event.title}</h3>
                <div class="event-actions">
                    <button class="action-btn edit-btn" onclick="editEvent(${
                      event.id
                    })">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteEvent(${
                      event.id
                    })">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="event-details">
                <p>${event.description}</p>
            </div>
            <div class="event-meta">
                <span><i class="fas fa-calendar"></i> ${new Date(
                  event.date
                ).toLocaleDateString()}</span>
                <span><i class="fas fa-map-marker-alt"></i> ${
                  event.venue
                }</span>
                <span><i class="fas fa-users"></i> ${
                  event.currentParticipants
                }/${event.maxParticipants} participants</span>
                <span><i class="fas fa-tag"></i> ${event.category}</span>
            </div>
        </div>
    `
    )
    .join("");
}

async function handleEventSubmit(e) {
  e.preventDefault();

  const formData = {
    title: document.getElementById("eventTitle").value,
    description: document.getElementById("eventDescription").value,
    date: document.getElementById("eventDate").value,
    venue: document.getElementById("eventVenue").value,
    maxParticipants: document.getElementById("eventMaxParticipants").value,
    category: document.getElementById("eventCategory").value,
  };

  try {
    // Save event to backend
    await saveEvent(formData);
    alert("Event saved successfully!");
    closeModal(document.getElementById("eventModal"));
    loadEvents(); // Refresh events list
  } catch (error) {
    console.error("Error saving event:", error);
    alert("Error saving event. Please try again.");
  }
}

async function saveEvent(eventData) {
  // Mock API call - replace with actual backend integration
  console.log("Saving event:", eventData);
  return new Promise((resolve) => setTimeout(resolve, 1000));
}

function editEvent(eventId) {
  // Implement edit functionality
  alert(`Edit event ${eventId} - To be implemented`);
}

function deleteEvent(eventId) {
  if (confirm("Are you sure you want to delete this event?")) {
    // Implement delete functionality
    console.log("Deleting event:", eventId);
    alert("Event deleted successfully!");
    loadEvents(); // Refresh events list
  }
}

// ================= NOTICES MANAGEMENT =================
async function loadNotices() {
  try {
    const notices = await fetchNotices();
    displayNotices(notices);
  } catch (error) {
    console.error("Error loading notices:", error);
    document.getElementById("noticesList").innerHTML =
      "<p>Error loading notices</p>";
  }
}

async function fetchNotices() {
  // Mock data - replace with actual API calls
  return [
    {
      id: 1,
      title: "Hackathon Registration Open",
      content:
        "Registration for the annual hackathon is now open. Last date: March 30, 2025.",
      date: "2025-03-01",
      venue: "Online",
    },
    {
      id: 2,
      title: "Cultural Fest Schedule",
      content:
        "The detailed schedule for the cultural fest has been published. Check the events page for more details.",
      date: "2025-03-10",
      venue: "College Campus",
    },
  ];
}

function displayNotices(notices) {
  const container = document.getElementById("noticesList");

  if (!notices || notices.length === 0) {
    container.innerHTML = "<p>No notices found. Create your first notice!</p>";
    return;
  }

  container.innerHTML = notices
    .map(
      (notice) => `
        <div class="notice-card">
            <div class="notice-header">
                <h3 class="notice-title">${notice.title}</h3>
                <div class="notice-actions">
                    <button class="action-btn edit-btn" onclick="editNotice(${
                      notice.id
                    })">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteNotice(${
                      notice.id
                    })">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="notice-details">
                <p>${notice.content}</p>
            </div>
            <div class="notice-meta">
                <span><i class="fas fa-calendar"></i> ${new Date(
                  notice.date
                ).toLocaleDateString()}</span>
                <span><i class="fas fa-map-marker-alt"></i> ${
                  notice.venue
                }</span>
            </div>
        </div>
    `
    )
    .join("");
}

async function handleNoticeSubmit(e) {
  e.preventDefault();

  const formData = {
    title: document.getElementById("noticeTitle").value,
    content: document.getElementById("noticeContent").value,
    date: document.getElementById("noticeDate").value,
    venue: document.getElementById("noticeVenue").value,
  };

  try {
    // Save notice to backend
    await saveNotice(formData);
    alert("Notice published successfully!");
    closeModal(document.getElementById("noticeModal"));
    loadNotices(); // Refresh notices list
  } catch (error) {
    console.error("Error saving notice:", error);
    alert("Error publishing notice. Please try again.");
  }
}

async function saveNotice(noticeData) {
  // Mock API call - replace with actual backend integration
  console.log("Saving notice:", noticeData);
  return new Promise((resolve) => setTimeout(resolve, 1000));
}

function editNotice(noticeId) {
  // Implement edit functionality
  alert(`Edit notice ${noticeId} - To be implemented`);
}

function deleteNotice(noticeId) {
  if (confirm("Are you sure you want to delete this notice?")) {
    // Implement delete functionality
    console.log("Deleting notice:", noticeId);
    alert("Notice deleted successfully!");
    loadNotices(); // Refresh notices list
  }
}

// ================= PARTICIPANTS MANAGEMENT =================
async function loadParticipants() {
  try {
    const participants = await fetchParticipants();
    const stats = await fetchParticipantStats();

    displayParticipantStats(stats);
    displayParticipantsTable(participants);
  } catch (error) {
    console.error("Error loading participants:", error);
  }
}

async function fetchParticipants() {
  // Mock data - replace with actual API calls
  return [
    {
      id: 1,
      names: ["Priya Sharma"],
      course: "B.Tech CSE",
      event: "Hackathon - Coding Marathon",
      type: "Solo",
      email: "priya@example.com",
      phone: "+91 9876543210",
      date: "2025-01-15",
    },
    {
      id: 2,
      names: ["Rohan Singh", "Meena Gupta", "Arjun Verma"],
      course: "B.Tech IT",
      event: "Cultural Fest - Dance",
      type: "Group (3)",
      email: "rohan@example.com",
      phone: "+91 9876543211",
      date: "2025-01-16",
    },
  ];
}

async function fetchParticipantStats() {
  // Mock data - replace with actual API calls
  return {
    hackathon: 35,
    cultural: 156,
    workshop: 23,
    seminar: 45,
    sports: 67,
  };
}

function displayParticipantStats(stats) {
  const container = document.getElementById("statsChart");
  const total = Object.values(stats).reduce((sum, count) => sum + count, 0);

  if (total === 0) {
    container.innerHTML = "<p>No registration data available</p>";
    return;
  }

  container.innerHTML = Object.entries(stats)
    .map(([event, count]) => {
      const percentage = total > 0 ? (count / total) * 100 : 0;
      return `
            <div class="chart-bar">
                <div class="chart-label">
                    <span>${
                      event.charAt(0).toUpperCase() + event.slice(1)
                    }</span>
                    <span>${count} participants (${percentage.toFixed(
        1
      )}%)</span>
                </div>
                <div class="chart-progress">
                    <div class="chart-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
    })
    .join("");
}

function displayParticipantsTable(participants) {
  const tbody = document.getElementById("participantsTable");

  if (!participants || participants.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">No participants found</td></tr>';
    return;
  }

  tbody.innerHTML = participants
    .map(
      (participant) => `
        <tr>
            <td>${participant.names.join(", ")}</td>
            <td>${participant.course}</td>
            <td>${participant.event}</td>
            <td>${participant.type}</td>
            <td>${participant.email}</td>
            <td>${participant.phone}</td>
            <td>${new Date(participant.date).toLocaleDateString()}</td>
        </tr>
    `
    )
    .join("");
}

// ================= UTILITY FUNCTIONS =================
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function showNotification(message, type = "success") {
  // Simple notification - you can enhance this with a proper notification system
  alert(message);
}


// ================= ADMIN AUTHENTICATION =================
function checkAdminAuth() {
    const token = localStorage.getItem('adminToken');
    const adminData = localStorage.getItem('adminData');
    
    if (!token || !adminData) {
        // Redirect to main site if not authenticated
        window.location.href = '/';
        return false;
    }
    
    try {
        const admin = JSON.parse(adminData);
        document.querySelector('.admin-welcome').textContent = `Welcome, ${admin.name}`;
        return true;
    } catch (err) {
        window.location.href = '/';
        return false;
    }
}

// ================= LOGOUT FUNCTIONALITY =================
function setupLogout() {
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminData');
            window.location.href = '/';
        }
    });
}

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', function() {
    if (!checkAdminAuth()) return;
    
    initializeAdminPanel();
    loadDashboardData();
    setupLogout();
});

// Update the rest of your existing admin.js code below...
// [Keep all your existing admin panel functionality]

// ================= API CALLS WITH AUTH =================
async function makeAuthenticatedRequest(url, options = {}) {
    const token = localStorage.getItem('adminToken');
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    };
    
    const finalOptions = { ...defaultOptions, ...options };
    
    try {
        const response = await fetch(url, finalOptions);
        
        if (response.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminData');
            window.location.href = '/';
            return null;
        }
        
        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        return null;
    }
}

// Update your existing API calls to use makeAuthenticatedRequest
// For example, in loadDashboardData:
async function loadDashboardData() {
    try {
        const stats = await makeAuthenticatedRequest('/api/stats/dashboard');
        if (stats) {
            updateDashboardStats(stats);
        }
        
        const activity = await makeAuthenticatedRequest('/api/stats/activity');
        if (activity) {
            updateRecentActivity(activity);
        }
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}