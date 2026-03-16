 
const colors = ["#f0f4f8", "#fff3e0", "#e8f5e9", "#fce4ec", "#e3f2fd", "#f3e5f5"];
let colorIndex = 0;

function changeBackground() {
  colorIndex = (colorIndex + 1) % colors.length;
  document.getElementById("mainBody").style.backgroundColor = colors[colorIndex];
}

function resetBackground() {
  colorIndex = 0;
  document.getElementById("mainBody").style.backgroundColor = "#f0f4f8";
}


// ===== TASK 5: API INTEGRATION =====
function fetchPosts() {
  const container = document.getElementById("postsContainer");
  container.innerHTML = "<p style='color:#888;'>Loading posts...</p>";

  fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      container.innerHTML = "";
      data.forEach(function(post) {
        const card = document.createElement("div");
        card.className = "post-card";
        card.innerHTML = `
          <h4>${post.title}</h4>
          <p>${post.body}</p>
        `;
        container.appendChild(card);
      });
    })
    .catch(function(error) {
      container.innerHTML = "<p style='color:red;'>Failed to load posts. Check your internet connection.</p>";
    });
}


// ===== TASK 6: FORM VALIDATION =====
function validateForm() {
  let isValid = true;

  // Clear previous errors
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("phoneError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("successMessage").style.display = "none";

  // Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validate Name
  if (name === "") {
    document.getElementById("nameError").textContent = "Full name is required.";
    document.getElementById("name").className = "invalid";
    isValid = false;
  } else if (name.length < 3) {
    document.getElementById("nameError").textContent = " Name must be at least 3 characters.";
    document.getElementById("name").className = "invalid";
    isValid = false;
  } else {
    document.getElementById("name").className = "valid";
  }

  // Validate Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    document.getElementById("emailError").textContent = " Email address is required.";
    document.getElementById("email").className = "invalid";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = " Enter a valid email (e.g. name@example.com).";
    document.getElementById("email").className = "invalid";
    isValid = false;
  } else {
    document.getElementById("email").className = "valid";
  }

  // Validate Phone
  const phonePattern = /^[0-9]{10}$/;
  if (phone === "") {
    document.getElementById("phoneError").textContent = " Phone number is required.";
    document.getElementById("phone").className = "invalid";
    isValid = false;
  } else if (!phonePattern.test(phone)) {
    document.getElementById("phoneError").textContent = " Enter a valid 10-digit phone number.";
    document.getElementById("phone").className = "invalid";
    isValid = false;
  } else {
    document.getElementById("phone").className = "valid";
  }

  // Validate Message
  if (message === "") {
    document.getElementById("messageError").textContent = " Message is required.";
    document.getElementById("message").className = "invalid";
    isValid = false;
  } else if (message.length < 30) {
    document.getElementById("messageError").textContent = "Message must be at least 30 characters.";
    document.getElementById("message").className = "invalid";
    isValid = false;
  } else {
    document.getElementById("message").className = "valid";
  }

  // Show success if all valid
  if (isValid) {
    const successDiv = document.getElementById("successMessage");
    successDiv.textContent = " Message sent successfully! Thank you for contacting me.";
    successDiv.style.display = "block";

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("message").value = "";
  }
}