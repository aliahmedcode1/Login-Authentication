var username = prompt("Enter username");
var password = prompt("Enter password");

if (username === "" || password === "") {
    console.log("Please enter username and password");
} 
else if (username === "admin" && password === "1234") {
    console.log("Login successful");
} 
else {
    console.log("Invalid credentials");
}
