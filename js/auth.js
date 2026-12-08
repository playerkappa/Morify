const message = document.getElementById("message"); function showMessage(text) {
message.textContent = text; } document.getElementById("signup
form").addEventListener("submit", async function (event) {
event.preventDefault(); const email = document.getElementById("signup
email").value; const password = document.getElementById("signup
password").value; showMessage("Creating your account..."); const { data, error }
= await morifySupabase.auth.signUp({ email: email, password: password, options:
{ emailRedirectTo: window.location.origin + "/ auth.html" } }); if (error) {
showMessage(error.message); return; } showMessage("Account created! Check your
email for a confirmation link."); }); document.getElementById("login
form").addEventListener("submit", async function (event) {
event.preventDefault(); const email = document.getElementById("login
email").value; const password = document.getElementById("login password").value;
showMessage("Logging in..."); const { data, error } = await
morifySupabase.auth.signInWithPassword({ email: email, password: password }); if
(error) { showMessage(error.message); return; } showMessage("Login successful!
Welcome to Morify."); window.location.href = "index.html"; });
