function login() {
  const username = document.getElementById("loginUser").value;
  const password = document.getElementById("loginPassword").value;

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if(savedUser && username === savedUser.username && password === savedUser.password) {
    localStorage.setItem('loggedInUser', username);
    alert("Log In Successfully");
    window.location.href = "home.html";
  } else {
    alert("Invalid Credential")
  }
}

const signup = () => {
  const username = document.getElementById("signupUser").value;
  const password = document.getElementById("signupPassword").value;

  localStorage.setItem("user", JSON.stringify({username, password}));
  alert("Sign up successfully");
  window.location.href = "index.html";
}
