const startDate = new Date("2023-06-15T00:00:00"); // CHANGE THIS 💛

function updateTime() {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  document.getElementById("time").innerText =
    `${days} days, ${hours} hours, ${minutes} minutes`;
}

setInterval(updateTime, 1000);
updateTime();
