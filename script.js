function showMessage(id, type = "success") {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("hidden");
  el.classList.remove("success", "error");
  el.classList.add(type);
  setTimeout(() => el.classList.add("hidden"), 2500);
}

function isFutureOrToday(dateStr) {
  const input = new Date(dateStr);
  const today = new Date();
  // Zero out time for comparison
  input.setHours(0,0,0,0);
  today.setHours(0,0,0,0);
  return input >= today;
}

// Patient Registration Validation
const patientForm = document.getElementById("patientForm");
if (patientForm) {
  patientForm.addEventListener("submit", (e) => {
    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const contact = document.getElementById("contact").value.trim();
    const address = document.getElementById("address").value.trim();

    const errors = [];
    if (!name) errors.push("Name is required.");
    if (!(age > 0)) errors.push("Age must be a positive number.");
    if (!gender) errors.push("Gender is required.");
    if (!/^[0-9]{10}$/.test(contact)) errors.push("Contact must be a 10-digit number.");
    if (!address) errors.push("Address is required.");

    if (errors.length) {
      alert("Please fix:\n- " + errors.join("\n- "));
      e.preventDefault();
      return;
    }
    showMessage("patientSuccess", "success");
  });
}

// Appointment Booking Validation
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", (e) => {
    const patientName = document.getElementById("patientName").value.trim();
    const doctorName = document.getElementById("doctorName").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    const errors = [];
    if (!patientName) errors.push("Patient name is required.");
    if (!doctorName) errors.push("Doctor name is required.");
    if (!date || !isFutureOrToday(date)) errors.push("Date must be today or in the future.");
    if (!time) errors.push("Time slot is required.");

    if (errors.length) {
      alert("Please fix:\n- " + errors.join("\n- "));
      e.preventDefault();
      return;
    }
    showMessage("appointmentSuccess", "success");
  });
}

// Alert Creation and Recent Alerts Listing
const alertForm = document.getElementById("alertForm");
const recentAlerts = document.getElementById("recentAlerts");
if (alertForm && recentAlerts) {
  alertForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const patient = document.getElementById("alertPatient").value.trim();
    const type = document.getElementById("alertType").value;
    const severity = document.getElementById("severity").value;
    const notes = document.getElementById("notes").value.trim();

    const errors = [];
    if (!patient) errors.push("Patient name is required.");
    if (!type) errors.push("Alert type is required.");
    if (!severity) errors.push("Severity is required.");

    if (errors.length) {
      alert("Please fix:\n- " + errors.join("\n- "));
      return;
    }

    const li = document.createElement("li");
    const timestamp = new Date().toLocaleString();
    li.textContent = `${timestamp} | ${patient} | ${type} (${severity})${notes ? " — " + notes : ""}`;
    recentAlerts.prepend(li);

    alert("Alert created successfully.");
    alertForm.reset();
  });
}

// Feedback Form
const feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", (e) => {
    const name = document.getElementById("fbName").value.trim();
    const email = document.getElementById("fbEmail").value.trim();
    const message = document.getElementById("fbMessage").value.trim();

    const errors = [];
    if (!name) errors.push("Name is required.");
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.push("Valid email is required.");
    if (!message) errors.push("Message is required.");

    if (errors.length) {
      alert("Please fix:\n- " + errors.join("\n- "));
      e.preventDefault();
      return;
    }
    showMessage("feedbackSuccess", "success");
  });
}