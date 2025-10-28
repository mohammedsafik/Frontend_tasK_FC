const form = document.getElementById("userForm");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("resultsContainer");
const searchResults = document.getElementById("searchResults");
const closeResults = document.getElementById("closeResults");

// Feedback utility
const showFeedback = (input, message, valid) => {
  const feedback = document.getElementById(input.id + "Feedback");
  if (valid) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    if (feedback) {
      feedback.textContent = "Looks good!";
      feedback.classList.replace("text-danger", "text-success");
    }
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    if (feedback) {
      feedback.textContent = message;
      feedback.classList.replace("text-success", "text-danger");
    }
  }
};


//validatorss
function validateName(value) {
  if (!value.trim()) return { valid: false, message: "Name is required." };
  if(/\d/.test(value)) return{
    valid: false, message: "Name must not contain numbers."
  }
  if (!/^[A-Za-z\s]+$/.test(value)) return { valid: false, message: "Name should only contain letters and spaces." };
  if (value.trim().length < 3) return { valid: false, message: "Name must be at least 3 characters long." };
  return { valid: true, message: "Looks good!" };
}

const nameInput = document.getElementById("name");
nameInput.addEventListener("input", () => {
  const { valid, message } = validateName(nameInput.value);
  showFeedback(nameInput, message, valid);
});


function validateEmail(value) {
  value = value.trim();

  // 1️⃣ Empty check
  if (value === "") {
    return { valid: false, message: "Email is required." };
  }

  // 2️⃣ No spaces allowed
  if (value.includes(" ")) {
    return { valid: false, message: "Email cannot have spaces." };
  }

  // 3️⃣ Must contain '@'
  if (!value.includes("@")) {
    return { valid: false, message: "Email must contain '@' symbol." };
  }

  // 4️⃣ Split into parts
  let parts = value.split("@");
  let beforeAt = parts[0];
  let afterAt = parts[1];

  // 5️⃣ Only one '@' allowed
  if (parts.length > 2) {
    return { valid: false, message: "Email can only have one '@' symbol." };
  }

  // 6️⃣ Text before and after '@'
  if (beforeAt === "") {
    return { valid: false, message: "Email must have text before '@'." };
  }

  if (afterAt === "") {
    return { valid: false, message: "Email must have text after '@' (like gmail.com)." };
  }

  // 7️⃣ Domain must contain a '.'
  if (!afterAt.includes(".")) {
    return { valid: false, message: "Email domain must contain a dot (like gmail.com)." };
  }

  // 8️⃣ Split domain part by '.'
  let domainParts = afterAt.split(".");
  let domainName = domainParts[0];
  let domainExt = domainParts[1];

  // 9️⃣ Check if text before and after dot exist
  if (domainName === "") {
    return { valid: false, message: "Email must have text before the dot in domain (like gmail.com)." };
  }

  if (domainExt === "" || domainExt.length < 2) {
    return { valid: false, message: "Email must have a valid domain extension (like .com, .org)." };
  }

  // ✅ All checks passed
  return { valid: true, message: "Looks good!" };
}

   

const emailInput = document.getElementById("email");
emailInput.addEventListener("input", () => {
  const { valid, message } = validateEmail(emailInput.value);
  showFeedback(emailInput, message, valid);
});



function validateContact(value) {
  value = value.trim();
  // 1️⃣ Empty check
  if (value === "") {
    return { valid: false, message: "Contact number is required." };
  }
  if (/[A-Za-z]/.test(value)) {
  return { valid: false, message: "Contact number must not contain letters." };
}

 if (!/^[6-9]/.test(value)) {
    return { valid: false, message: "Contact number must start with 6, 7, 8, or 9." };
  }
  // 2️⃣ Must be exactly 10 digits
  if (!/^\d{10}$/.test(value)) {
    return { valid: false, message: "Contact number must be exactly 10 digits." };
  }
  // 3️⃣ Must start with 6, 7, 8, or 9
 
  // ✅ All checks passed
  return { valid: true, message: "Looks good!" };
}

const contactInput = document.getElementById("contact");
contactInput.addEventListener("input", () => {
  const { valid, message } = validateContact(contactInput.value);
  showFeedback(contactInput, message, valid);
});



function validateUsername(value) {
  value = value.trim();
  // 1️⃣ Empty check
  if (value === "") {
    return { valid: false, message: "Username is required." };
  }
  // 2️⃣ Minimum length
  if (value.length < 3) {
    return { valid: false, message: "Username must be at least 3 characters long." };
  }
  // 3️⃣ Uniqueness check
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const isTaken = users.some(u => u.username.toLowerCase() === value.toLowerCase());  
  if (isTaken) {
    return { valid: false, message: "Username is already taken." };
  }
  // ✅ All checks passed
  return { valid: true, message: "Looks good!" };
} 


const usernameInput = document.getElementById("username");
usernameInput.addEventListener("input", () => {
  const { valid, message } = validateUsername(usernameInput.value);
  showFeedback(usernameInput, message, valid);
});

function validatePassword(value) {
  // 1️⃣ Empty check
  if (value === "") {
    return { valid: false, message: "Password is required." };
  }
  // 2️⃣ Length check
  if (value.length < 8 || value.length > 15) {
    return { valid: false, message: "Password must be between 8 and 15 characters." };
  }
  // 3️⃣ Uppercase letter check
  if (!/[A-Z]/.test(value)) {
    return { valid: false, message: "Password must contain at least one uppercase letter." };
  }
  // 4️⃣ Lowercase letter check
  if (!/[a-z]/.test(value)) {
    return { valid: false, message: "Password must contain at least one lowercase letter." };
  }
  // 5️⃣ Digit check
  if (!/\d/.test(value)) {
    return { valid: false, message: "Password must contain at least one digit." };
  }
  // 6️⃣ Special character check
  if (!/[\W_]/.test(value)) {
    return { valid: false, message: "Password must contain at least one special character." };
  }
  // ✅ All checks passed
  return { valid: true, message: "Looks good!" };
}





const passwordInput = document.getElementById("password");
passwordInput.addEventListener("input", () => {
  const {valid, message} = validatePassword(passwordInput.value);
  showFeedback(passwordInput, message, valid);
});


// 👁️ Toggle password visibility
const togglePassword = document.getElementById("togglePassword");
const eyeIcon = document.getElementById("eyeIcon");
const passwordField = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordField.type === "password";
  passwordField.type = isPassword ? "text" : "password";

  // Change the icon
  eyeIcon.classList.toggle("bi-eye");
  eyeIcon.classList.toggle("bi-eye-slash");
});





function validatePAN(value) {
  value = value.trim().toUpperCase(); // convert to uppercase for consistency

  // 1️⃣ Empty check
  if (value === "") {
    return { valid: false, message: "PAN number is required." };
  }

  // 2️⃣ Must be exactly 10 characters
  

  // 3️⃣ Check first 5 are alphabets
  let firstFive = value.substring(0, 5);
  if (!/^[A-Z]{5}$/.test(firstFive)) {
    return { valid: false, message: "First five characters must be letters (A-Z)." };
  }

  // 4️⃣ Check next 4 are digits
  let nextFour = value.substring(5, 9);
  if (!/^[0-9]{4}$/.test(nextFour)) {
    return { valid: false, message: "Next four characters must be digits (0-9)." };
  }

  // 5️⃣ Check last character is alphabet
  let lastChar = value.charAt(9);
  if (!/^[A-Z]$/.test(lastChar)) {
    return { valid: false, message: "Last character must be a letter (A-Z)." };
  }
  if (value.length !== 10) {
    return { valid: false, message: "PAN number must be exactly 10 characters." };
  }

  // ✅ All checks passed
  return { valid: true, message: "Looks good!" };
}


const panInput = document.getElementById("pan");
panInput.addEventListener("input", () => {
  const {valid, message} = validatePAN(panInput.value);
  showFeedback(panInput, message, valid);
});


function validateGender(value) {
  if (value === "" || value === "Select") {
    return { valid: false, message: "Please select your gender." };
  }
  return { valid: true, message: "Looks good!" };
}

const genderInput = document.getElementById("gender");
genderInput.addEventListener("change", () => {
  const { valid, message } = validateGender(genderInput.value);
  showFeedback(genderInput, message, valid);
});


function validateEducation(value) {
  if (value === "" || value === "Select") {
    return { valid: false, message: "Please select your education level." };
  }
  return { valid: true, message: "Looks good!" };
}

const educationInput = document.getElementById("education");
educationInput.addEventListener("change", () => {
  const { valid, message } = validateEducation(educationInput.value);
  showFeedback(educationInput, message, valid);
});


function validateImage(file) {
  if (!file) {
    return { valid: false, message: "Please upload an image." };
  }

  const validTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (!validTypes.includes(file.type)) {
    return { valid: false, message: "Only JPG, JPEG, or PNG files are allowed." };
  }

  const maxSize = 2 * 1024 * 1024; // 2MB
  if (file.size > maxSize) {
    return { valid: false, message: "File size must be less than 2MB." };
  }

  return { valid: true, message: "Image looks good!" };
}

const imageInput = document.getElementById("image");
imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  const { valid, message } = validateImage(file);
  showFeedback(imageInput, message, valid);
});


function validateDOB(value) {
  if (value === "") {
    return { valid: false, message: "Date of birth is required." };
  }

  const enteredDate = new Date(value);
  const minDate = new Date("1947-08-15");
  const maxDate = new Date("2010-08-15");

  // Check if valid date
  if (isNaN(enteredDate.getTime())) {
    return { valid: false, message: "Please enter a valid date." };
  }

  // Check range
  if (enteredDate < minDate || enteredDate > maxDate) {
    return { 
      valid: false, 
      message: "Date must be between 15-08-1947 and 15-08-2010." 
    };
  }

  return { valid: true, message: "Looks good!" };
}

// 🧠 Add event listener
const dobInput = document.getElementById("dob");
dobInput.addEventListener("change", () => {
  const { valid, message } = validateDOB(dobInput.value);
  showFeedback(dobInput, message, valid);
});


form.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputs = form.querySelectorAll("input, select");
  let allValid = true;
  const data = {};

  // Collect all form values
  const validators = {
    name: validateName,
    email: validateEmail,
    contact: validateContact,
    username: validateUsername,
    password: validatePassword,
    pan: validatePAN,
    dob: validateDOB,
    gender: validateGender,
    education: validateEducation,
  };

  // Loop through all inputs (except file)
  inputs.forEach((input) => {
    if (input.type === "file") return; // skip image here
    const val = input.value.trim();
    const validateFn = validators[input.id];
    if (validateFn) {
      const { valid, message } = validateFn(val);
      showFeedback(input, message, valid);
      if (!valid) {
        allValid = false;
      } else {
        data[input.id] = val;
      }
    }
  });

  // ✅ Validate Image
  const fileInput = document.getElementById("image");
  const file = fileInput.files[0];
  const { valid, message } = validateImage(file);
  showFeedback(fileInput, message, valid);
  if (!valid) {
    allValid = false;
  }

  // ❌ Stop if any field invalid
  if (!allValid) {
    alert("Please fill the all fields before submitting.");
    return;
  }

  // ✅ If all valid — read image and store user data
  const reader = new FileReader();
  reader.onload = () => {
    data.image = reader.result;
    data.imageSize = file.size;

    // Save to localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(data);
    localStorage.setItem("users", JSON.stringify(users));

    alert("✅ User saved successfully!");
 fileInput.classList.remove("is-valid", "is-invalid");
    // Reset form and feedback
    form.reset();
    inputs.forEach((i) => {
      i.classList.remove("is-valid", "is-invalid");
      const fb = document.getElementById(i.id + "Feedback");
      if (fb) fb.textContent = "";
    });
  };
  
  reader.readAsDataURL(file);
});


searchBtn.addEventListener("click", performSearch);

function performSearch() {
  const rawQuery = searchInput.value.trim();
  if (!rawQuery) {
    alert("Please enter a search term!");
    return;
  }

  const query = rawQuery.trim();
  const users = JSON.parse(localStorage.getItem("users")) || [];
  let results = [];

// Returns all users whose image size ≤ entered size
if (/^\d+(\.\d+)?\s*(KB|MB)$/i.test(query)) {
  const match = query.match(/^(\d+(\.\d+)?)\s*(KB|MB)$/i);
  if (match) {
    let inputSizeKB = parseFloat(match[1]);
    if (match[3].toUpperCase() === "MB") inputSizeKB *= 1024; // convert MB to KB

    results = users.filter(u => {
      const imageKB = (u.imageSize || 0) / 1024;
      if (!imageKB) return false;
      return imageKB <= inputSizeKB; // ✅ less than or equal to user input
    });
  }
}


  // 2️⃣ Search by age in days
  else if (/^\d+$/.test(query)) {
    const inputDays = parseInt(query, 10);
    const inputYears = inputDays / 365.0;
    const today = new Date();
    results = users.filter(u => {
      if (!u.dob) return false;
      const dob = new Date(u.dob);
      if (isNaN(dob)) return false;
      const ageYears = (today - dob) / (365 * 24 * 60 * 60 * 1000);
      return ageYears < inputYears;
    });
  }

  // 3️⃣ Search by name / username
  else {
    const qlc = query.toLowerCase();
    results = users.filter(u =>
      (u.name && u.name.toLowerCase().includes(qlc)) ||
      (u.username && u.username.toLowerCase().includes(qlc))
    );
  }

  displayResults(results);
  searchInput.value = "";
}



function displayResults(results) {
  const resultsContainer = document.getElementById("resultsContainer");
  const searchResults = document.getElementById("searchResults");
  resultsContainer.innerHTML = "";
  searchResults.style.display = "block";


  const form = document.getElementById("userForm");
form.style.display = "none"; // hide form when showing results


  if (!Array.isArray(results) || results.length === 0) {
    resultsContainer.innerHTML = '<p class="text-danger fw-semibold">No results found.</p>';
    return;
  }

  results.forEach(user => {
    const card = document.createElement("div");
    card.className = "result-card";
    const imgSrc = user.image || "https://via.placeholder.com/150";

    card.innerHTML = `
      <img src="${imgSrc}" alt="Profile Image">
      <h5>${user.name} (${user.username})</h5>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Contact:</strong> ${user.contact}</p>
      <p><strong>DOB:</strong> ${user.dob}</p>
      <p><strong>Gender:</strong> ${user.gender}</p>
      <p><strong>Education:</strong> ${user.education}</p>
      <p><strong>PAN:</strong> ${user.pan}</p>
    `;

    resultsContainer.appendChild(card);
  });
}

// Close button
closeResults.addEventListener("click", () => {
  searchResults.style.display = "none";
  resultsContainer.innerHTML = "";
  form.style.display = "block"; 
});

