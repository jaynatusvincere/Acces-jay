const tableBody = document.querySelector("#userTable tbody");
const usernameInput = document.getElementById("usernameInput");
const durationInput = document.getElementById("durationInput");

let users = JSON.parse(localStorage.getItem("users")) || [];

function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

function renderTable() {
  tableBody.innerHTML = "";
  users.forEach((u, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${u.username}</td>
      <td>${new Date(u.expire).toLocaleString()}</td>
      <td>
        <button onclick="changeDuration(${i}, 1)" class='btn green'>+ Durasi</button>
        <button onclick="changeDuration(${i}, -1)" class='btn red'>Kurangi</button>
        <button onclick="copyUser(${i})" class='btn blue'>Salin</button>
        <button onclick="deleteUser(${i})" class='btn purple'>Hapus</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

function addUser() {
  const name = usernameInput.value.trim();
  const dur = parseInt(durationInput.value) || 1;
  if (!name) return alert("Masukkan username dulu!");
  const expire = new Date();
  expire.setDate(expire.getDate() + dur);
  users.push({ username: name, expire });
  saveUsers();
  renderTable();
  usernameInput.value = "";
  durationInput.value = "";
}

function changeDuration(index, days) {
  const date = new Date(users[index].expire);
  date.setDate(date.getDate() + days);
  users[index].expire = date;
  saveUsers();
  renderTable();
}

function deleteUser(index) {
  if (confirm("Hapus user ini?")) {
    users.splice(index, 1);
    saveUsers();
    renderTable();
  }
}

function copyUser(index) {
  navigator.clipboard.writeText(users[index].username);
  alert("Username disalin: " + users[index].username);
}

document.getElementById("addUser").addEventListener("click", addUser);
document.getElementById("year").textContent = new Date().getFullYear();

renderTable();