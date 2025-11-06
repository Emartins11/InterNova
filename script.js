// ==========================
//  Toggle navbar transparent class onscroll
// ==========================

window.addEventListener("scroll", function () {
  let navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("transparent");
  } else {
    navbar.classList.remove("transparent");
  }
});


// ==========================
//  Hide and show 'back to top' button
// ==========================

// Get the button
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show button when user scrolls down
window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
};
// Scroll smoothly to top when clicked
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});




// ==========================
//  Hide and show success alert message
// ==========================

// When contact form is submitted
document.getElementById("contact").addEventListener("submit", function (e) {
  e.preventDefault();

  // store flag before reload
  sessionStorage.setItem("showSuccess", "true");
  location.reload();
});

// On page load, check if message should show
window.addEventListener("load", function () {
  if (sessionStorage.getItem("showSuccess") === "true") {
    const alertBox = document.getElementById("successAlert");
    alertBox.classList.remove("d-none");

    // remove flag so it doesn’t reappear on next reload
    sessionStorage.removeItem("showSuccess");

    // auto-hide after 3 seconds
    setTimeout(() => alertBox.classList.add("d-none"), 3000);
  }
});





// ==========================
// Switching and Hiding of Modals
// ==========================

const forms = document.querySelectorAll('.c-form');

Array.from(forms).forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    handleNext(form);
  }, false)
});

// Helper function: hide one modal, show another
function switchModal(hideId, showId) {
  const hideModal = bootstrap.Modal.getInstance(document.getElementById(hideId));
  hideModal.hide();
  const showModal = new bootstrap.Modal(document.getElementById(showId));
  showModal.show();
}


// Switch modals depending on which form was submitted
function handleNext(form) {
  if (form.closest('#applicationModal1')) {
    switchModal('applicationModal1', 'applicationModal2');
  } else if (form.closest('#applicationModal2')) {
    switchModal('applicationModal2', 'confirmationModal');
  } else if (form.closest('#confirmationModal')) {
    const confirmationModalEl = document.getElementById('confirmationModal');
    const confirmationModal = bootstrap.Modal.getInstance(confirmationModalEl);
    confirmationModal.hide();

    // Refresh only after the modal finishes hiding
    confirmationModalEl.addEventListener('hidden.bs.modal', () => {
      location.reload();
    }, { once: true });
  }
}

// Handle Previous button
document.getElementById('prev2').addEventListener('click', () => {
  switchModal('applicationModal2', 'applicationModal1');
});






// ==========================
// Storing and Displaying of User Entries
// ==========================

// application state
let applicationState = {};

// When "next1" button is clicked
const next1 = document.getElementById('next1');

next1.addEventListener("click", () => {
  applicationState.firstName = document.getElementById('firstName').value.trim();
  applicationState.lastName = document.getElementById('lastName').value.trim();
  applicationState.phone = document.getElementById('phone').value.trim();
  applicationState.email = document.getElementById('email').value.trim();
  applicationState.state = document.getElementById('state').value.trim();
  applicationState.dob = document.getElementById('dob').value.trim();
  applicationState.address = document.getElementById('address').value.trim();
  applicationState.gender = document.querySelector('input[name="gender"]:checked').value;


  const applicationDetails1 = document.getElementById('application-details1');


  applicationDetails1.innerHTML = `
      <h2>Personal Information</h2>
      <p>First Name: <span>${applicationState.firstName}</span></p>
      <p>Last Name: <span>${applicationState.lastName}</span></p>
      <p>Phone Number: <span>${applicationState.phone}</span></p>
      <p>Email: <span>${applicationState.email}</span></p>
      <p>State: <span>${applicationState.state}</span></p>
      <p>Date of Birth: <span>${applicationState.dob}</span></p>
      <p>Address: <span>${applicationState.address}</span></p>
      <p>Gender: <span>${applicationState.gender}</span></p>
    `;

});


// When "next2" button is clicked
const next2 = document.getElementById('next2');

next2.addEventListener("click", () => {
  applicationState.university = document.getElementById('university').value.trim();
  applicationState.level = document.getElementById('level').value.trim();
  applicationState.cgpa = document.getElementById('cgpa').value.trim();
  applicationState.department = document.getElementById('department').value.trim();
  applicationState.achievements = document.getElementById('achievements').value.trim();


  const applicationDetails2 = document.getElementById('application-details2');


  applicationDetails2.innerHTML = `
      <h2>Academic Information</h2>
      <p>University: <span>${applicationState.university}</span></p>
      <p>Department: <span>${applicationState.department}</span></p>
      <p>Level: <span>${applicationState.level}</span></p>
      <p>Cgpa: <span>${applicationState.cgpa}</span></p>
      <p>Academic Achievements: <span>${applicationState.achievements}</span></p>
    `;

});


















