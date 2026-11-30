var users = [
    { name: "Ramesh Kumar", email: "ramesh@farm.com", pass: "1234", role: "Farmer" }
];
var loggedInUser = null;

function openLogin() {
    document.getElementById("portalView").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("message").textContent = "";
}

function showPortal() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("portalView").style.display = "block";
}

function toggleForm() {
    var loginForm = document.getElementById("loginForm");
    var regForm = document.getElementById("registerForm");
    var title = document.getElementById("authTitle");
    var toggleText = document.getElementById("toggleText");

    if (loginForm.style.display === "none") {
        loginForm.style.display = "block";
        regForm.style.display = "none";
        title.textContent = "Welcome Back!";
        toggleText.textContent = "Create Account";
    } else {
        loginForm.style.display = "none";
        regForm.style.display = "block";
        title.textContent = "Create Account";
        toggleText.textContent = "Already have an account? Login";
    }
}

function login(event) {
    event.preventDefault();
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;
    var msg = document.getElementById("message");

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].pass === pass) {
            loggedInUser = users[i];
            msg.style.color = "green";
            msg.textContent = "Login successful!";
            document.getElementById("loginNavBtn").textContent = "Logout (" + loggedInUser.name + ")";
            if (loggedInUser.role === "Farmer") {
                document.getElementById("farmer").value = loggedInUser.name;
            }
            showPortal();
            return;
        }
    }

    msg.style.color = "red";
    msg.textContent = "Wrong email or password";
}

function registerUser(event) {
    event.preventDefault();
    var name = document.getElementById("regName").value;
    var email = document.getElementById("regEmail").value;
    var pass = document.getElementById("regPass").value;
    var role = document.getElementById("regRole").value;

    users.push({ name: name, email: email, pass: pass, role: role });
    loggedInUser = { name: name, email: email, pass: pass, role: role };
    document.getElementById("loginNavBtn").textContent = "Logout (" + name + ")";
    if (role === "Farmer") {
        document.getElementById("farmer").value = name;
    }
    alert("Account created!");
    showPortal();
}

function handleNavAuth() {
    if (loggedInUser) {
        loggedInUser = null;
        document.getElementById("loginNavBtn").textContent = "Login";
        document.getElementById("farmer").value = "";
        alert("Logged out");
    } else {
        openLogin();
    }
}
document.getElementById("loginNavBtn").onclick = handleNavAuth;

function searchProduct() {
    var input = document.getElementById("search").value.toLowerCase();
    var cards = document.getElementsByClassName("card");

    for (var i = 0; i < cards.length; i++) {
        var name = cards[i].getAttribute("data-name");
        if (name.includes(input)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function showAll() {
    var cards = document.getElementsByClassName("card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].style.display = "block";
    }
    document.getElementById("search").value = "";
}

function requestItem(product) {
    if (!loggedInUser) {
        alert("Please login first!");
        openLogin();
        return;
    }
    alert("Request for " + product + " sent by " + loggedInUser.name);
}

document.getElementById("productForm").onsubmit = function(event) {
    event.preventDefault();

    var farmer = document.getElementById("farmer").value;
    var product = document.getElementById("product").value;
    var quantity = document.getElementById("quantity").value;
    var price = document.getElementById("price").value;
    var location = document.getElementById("location").value;

    var newCard = document.createElement("div");
    newCard.className = "card";
    newCard.setAttribute("data-name", product.toLowerCase());

    newCard.innerHTML =
        "<h3>" + product + "</h3>" +
        "<p>Farmer: " + farmer + "</p>" +
        "<p>Quantity: " + quantity + " kg</p>" +
        "<p>Price: Rs. " + price + "/kg</p>" +
        "<p>Location: " + location + "</p>" +
        "<p>Not Verified</p>" +
        "<button type='button' onclick=\"requestItem('" + product + "')\">Request Product</button>";

    document.getElementById("productList").appendChild(newCard);
    alert("Product Added Successfully!");
    document.getElementById("productForm").reset();
};
