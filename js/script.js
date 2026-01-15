const userName = prompt("Please enter your name:");
if (userName) {
  document.getElementById("welcome-text").innerText =
    "Hi " + userName + ", Welcome to Our Website";
}

document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const birthdate = document.getElementById("birthdate").value;
  const message = document.getElementById("messageText").value;
  const genderInput = document.querySelector('input[name="gender"]:checked');

  if (!name || !birthdate || !genderInput || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  const gender = genderInput.value;

  document.getElementById("resultText").innerHTML = `
    <strong>Nama:</strong> ${name}<br>
    <strong>Tanggal Lahir:</strong> ${birthdate}<br>
    <strong>Jenis Kelamin:</strong> ${gender}<br>
    <strong>Pesan:</strong> ${message}
  `;

  this.reset();
});
