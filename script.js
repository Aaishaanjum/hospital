// ===== LOGIN =====
function login() {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;

  if (u === "admin" && p === "1234") {
    localStorage.setItem("login", "yes");
    window.location.href = "index.html";
  } else {
    document.getElementById("error").innerText = "Invalid Login";
  }
}

// Protect dashboard
if (window.location.pathname.includes("index.html")) {
  if (localStorage.getItem("login") !== "yes") {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("login");
  window.location.href = "login.html";
}

// ===== HOSPITAL LOGIC =====
let beds = 10;
let para = 20;

function bookBed() {
  if (beds > 0) {
    beds--;
    document.getElementById("beds").innerText = beds;
    alert("Bed booked");
  } else {
    alert("No beds available");
  }
}

function registerPatient() {
  let name = document.getElementById("pname").value;
  if (name === "") alert("Enter patient name");
  else alert("Patient registered successfully");
}

function bookTest() {
  alert("Blood test booked");
}

function useMedicine() {
  if (para > 0) {
    para--;
    document.getElementById("para").innerText = para;
  } else {
    alert("Medicine out of stock");
  }
}

function callNurse() {
  alert("🚨 Nurse is coming");
}

// ===== CHAT (Dummy ChatGPT) =====
function ask() {
  let input = document.getElementById("userinput").value;
  let chat = document.getElementById("chatbox");

  if (input === "") return;

  chat.innerHTML += "<p><b>You:</b> " + input + "</p>";
  chat.innerHTML += "<p><b>Assistant:</b> Please consult doctor.</p>";

  document.getElementById("userinput").value = "";
}