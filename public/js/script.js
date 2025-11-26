// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', function() {
  initializeTheme();
  loadNotices();
  setupEventListeners();
});

// ================= THEME MANAGEMENT =================
function initializeTheme() {
  const toggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem('theme') || 'light';
  
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    toggle.innerHTML = `<i class="fas fa-sun"></i>`;
  }

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    toggle.innerHTML = isDark ? `<i class="fas fa-sun"></i>` : `<i class="fas fa-moon"></i>`;
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// ================= SMOOTH SCROLL =================
function setupSmoothScroll() {
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", function (e) {
      if (this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(this.hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          document.getElementById("navLinks").classList.remove("show");
        }
      }
    });
  });
}

// ================= MODAL MANAGEMENT =================
function setupModals() {
  const registerModal = document.getElementById("registerModal");
  const adminModal = document.getElementById("adminModal");

  const toggleBodyScroll = (disable) => {
    document.body.style.overflow = disable ? "hidden" : "auto";
  };

  const openModal = (modal) => {
    modal.style.display = "flex";
    toggleBodyScroll(true);
  };

  const closeModal = (modal) => {
    modal.style.display = "none";
    toggleBodyScroll(false);
  };

  // Registration modal events
  document.getElementById("openRegister")?.addEventListener('click', () => openModal(registerModal));
  document.getElementById("navRegister")?.addEventListener('click', () => openModal(registerModal));
  document.getElementById("closeModal")?.addEventListener('click', () => closeModal(registerModal));

  // Admin modal events
  document.getElementById("openAdminFromBox")?.addEventListener('click', () => openModal(adminModal));
  document.getElementById("adminLoginBtn")?.addEventListener('click', () => openModal(adminModal));
  document.getElementById("adminClose")?.addEventListener('click', () => closeModal(adminModal));

  // Close modals on outside click
  window.addEventListener('click', (e) => {
    if (e.target === registerModal) closeModal(registerModal);
    if (e.target === adminModal) closeModal(adminModal);
  });

  // Close modals on ESC key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(registerModal);
      closeModal(adminModal);
    }
  });
}

// ================= PARTICIPATION TYPE LOGIC =================
function setupParticipationType() {
  const participationType = document.getElementById("participationType");
  const groupSizeContainer = document.getElementById("groupSizeContainer");
  const groupSize = document.getElementById("groupSize");
  const studentNamesContainer = document.getElementById("studentNamesContainer");

  if (!participationType || !groupSizeContainer || !groupSize || !studentNamesContainer) return;

  // Handle participation type change
  participationType.addEventListener("change", function() {
    const type = this.value;
    groupSizeContainer.style.display = type === "group" ? "block" : "none";
    studentNamesContainer.innerHTML = ""; // Clear previous name fields
    
    if (type === "solo") {
      createNameField(1); // Create one name field for solo
    } else if (type === "group") {
      groupSize.value = ""; // Reset group size
    }
  });

  // Handle group size change
  groupSize.addEventListener("change", function() {
    const memberCount = parseInt(this.value);
    studentNamesContainer.innerHTML = ""; // Clear previous name fields
    
    if (memberCount >= 2 && memberCount <= 6) {
      for (let i = 1; i <= memberCount; i++) {
        createNameField(i);
      }
    }
  });
}

// ================= CREATE NAME FIELD =================
function createNameField(index) {
  const container = document.getElementById("studentNamesContainer");
  const nameField = document.createElement("input");
  nameField.type = "text";
  nameField.placeholder = `Student ${index} Name`;
  nameField.required = true;
  nameField.className = "student-name-field";
  container.appendChild(nameField);
}

// ================= FORM HANDLING =================
function setupForms() {
  // Participant registration form
  const participantForm = document.getElementById("participantForm");
  if (participantForm) {
    participantForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      // Collect all form data
      const formData = {
        participationType: document.getElementById("participationType").value,
        groupSize: document.getElementById("participationType").value === "group" ? 
                   document.getElementById("groupSize").value : "1",
        studentNames: [],
        course: document.getElementById("course").value.trim(),
        semester: document.getElementById("semester").value.trim(),
        mainEvent: document.getElementById("mainEvent").value.trim(),
        subEvent: document.getElementById("subEvent").value.trim(),
        customEvent: document.getElementById("customEvent").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim()
      };

      // Collect student names
      const nameFields = document.querySelectorAll('.student-name-field');
      nameFields.forEach(field => {
        if (field.value.trim()) {
          formData.studentNames.push(field.value.trim());
        }
      });

      // Validation
      if (!validateForm(formData)) return;

      try {
        const res = await fetch("/api/participants", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });

        if (res.ok) {
          alert("✅ Registration successful!");
          participantForm.reset();
          document.getElementById("registerModal").style.display = "none";
          document.body.style.overflow = "auto";
          // Reset dynamic fields
          document.getElementById("groupSizeContainer").style.display = "none";
          document.getElementById("studentNamesContainer").innerHTML = "";
        } else {
          const error = await res.json();
          alert("❌ Failed: " + (error.msg || "Please check your input"));
        }
      } catch (err) {
        console.error("Error submitting form:", err);
        alert("Server error. Please try again later.");
      }
    });
  }

  // Admin login
  document.getElementById("loginSubmit")?.addEventListener('click', async (e) => {
    e.preventDefault();
    const email = document.getElementById("adminLoginEmail").value;
    const password = document.getElementById("adminLoginPass").value;
    
    // Implement actual admin login logic here
    if (email && password) {
      alert("Admin login successful!");
      document.getElementById("adminModal").style.display = "none";
      document.body.style.overflow = "auto";
    } else {
      alert("Please enter admin credentials");
    }
  });
}

// ================= FORM VALIDATION =================
function validateForm(data) {
  // Check participation type
  if (!data.participationType) {
    alert("Please select participation type");
    return false;
  }

  // Check group size for group participation
  if (data.participationType === "group" && (!data.groupSize || data.groupSize < 2)) {
    alert("Please select number of group members (2-6)");
    return false;
  }

  // Check student names
  if (data.studentNames.length === 0) {
    alert("Please enter at least one student name");
    return false;
  }

  // Check if all names are filled for group
  if (data.participationType === "group" && data.studentNames.length !== parseInt(data.groupSize)) {
    alert("Please fill all student names for the group");
    return false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    alert("Please enter a valid email address");
    return false;
  }

  // Phone validation
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  if (!phoneRegex.test(data.phone)) {
    alert("Please enter a valid phone number");
    return false;
  }

  return true;
}

// ================= DYNAMIC EVENT CATEGORIES =================
function setupEventCategories() {
  const mainEventEl = document.getElementById("mainEvent");
  const subEventEl = document.getElementById("subEvent");
  const customEventEl = document.getElementById("customEvent");

  if (!mainEventEl || !subEventEl || !customEventEl) return;

  const eventOptions = {
    hackathon: ["Tech Tambola", "Bug Fixing", "UI/UX Design", "Coding Marathon"],
    cultural: ["Dance", "Singing", "Drama", "Fashion Show", "Art Display"]
  };

  mainEventEl.addEventListener("change", () => {
    const selected = mainEventEl.value;
    
    subEventEl.innerHTML = '<option value="">Select Sub Event</option>';
    customEventEl.style.display = "none";
    subEventEl.style.display = "block";
    customEventEl.value = "";

    if (eventOptions[selected]) {
      eventOptions[selected].forEach(event => {
        const option = document.createElement("option");
        option.value = event.toLowerCase().replace(/\s+/g, "-");
        option.textContent = event;
        subEventEl.appendChild(option);
      });
    } else if (selected === "other") {
      subEventEl.style.display = "none";
      customEventEl.style.display = "block";
    }
  });
}

// ================= NOTICES LOADING =================
async function loadNotices() {
  try {
    const container = document.getElementById("noticeContainer");
    if (!container) return;

    // For demo purposes - replace with actual API call
    const mockNotices = [
      {
        title: "Annual Cultural Fest",
        date: "2025-03-15",
        venue: "College Auditorium",
        description: "Join us for our biggest cultural event of the year!"
      },
      {
        title: "Tech Hackathon",
        date: "2025-04-20",
        venue: "Computer Lab",
        description: "24-hour coding competition with exciting prizes"
      }
    ];

    if (!Array.isArray(mockNotices) || mockNotices.length === 0) {
      container.innerHTML = "<p>No upcoming events at the moment.</p>";
      return;
    }

    container.innerHTML = mockNotices.map(notice => `
      <div class="notice-box">
        <h3>${notice.title}</h3>
        <p><strong>Date:</strong> ${new Date(notice.date).toLocaleDateString()}</p>
        <p><strong>Venue:</strong> ${notice.venue}</p>
        <p>${notice.description}</p>
        <button class="more-btn">View Details</button>
      </div>
    `).join('');

  } catch (err) {
    console.error("Error loading notices:", err);
    document.getElementById("noticeContainer").innerHTML = 
      "<p>Unable to load events. Please try again later.</p>";
  }
}

// ================= MOBILE NAVIGATION =================
function setupMobileNav() {
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
      });
    });
  }
}

// ================= INITIALIZE ALL FUNCTIONALITY =================
function setupEventListeners() {
  setupSmoothScroll();
  setupModals();
  setupParticipationType();
  setupForms();
  setupEventCategories();
  setupMobileNav();
}
// ================= ADMIN LOGIN =================
document.getElementById("loginSubmit")?.addEventListener('click', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById("adminLoginEmail").value;
  const password = document.getElementById("adminLoginPass").value;

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      // Save token to localStorage
      localStorage.setItem('adminToken', data.token);
      localStorage.setItem('adminData', JSON.stringify(data.admin));
      
      alert("✅ Admin login successful!");
      document.getElementById("adminModal").style.display = "none";
      document.body.style.overflow = "auto";
      
      // Redirect to admin panel
      window.location.href = "/admin";
    } else {
      alert("❌ Login failed: " + (data.msg || "Invalid credentials"));
    }
  } catch (err) {
    console.error("Login error:", err);
    alert("Server error during login");
  }
});