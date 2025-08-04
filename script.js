function updateTime() {
  const now = new Date();
  const date = now.toDateString();
  const time = now.toLocaleTimeString();
  document.getElementById("datetime").innerText = `${date} ${time}`;
}
setInterval(updateTime, 1000);
updateTime();

document.getElementById("menuToggle").addEventListener("click", () => {
  const sidebar = document.getElementById("sidebar");
  sidebar.style.display = sidebar.style.display === "block" ? "none" : "block";
});