const pages = document.querySelectorAll(".page");
let currentPage = 0;
const music = document.getElementById("bgMusic");
const ting = document.getElementById("tingSound");
const musicBtn = document.getElementById("musicBtn");
let isPlaying = false;
const PIN = "1234"; // kode login

// Update indikator halaman
function updateIndicator() {
  document.getElementById("pageIndicator").textContent =
    `Hal ${currentPage+1}/${pages.length}`;
}
function showPage(index) {
  pages.forEach((page, i) => {
    page.style.zIndex = pages.length - i;
    if (i < index) page.classList.add("flipped");
    else page.classList.remove("flipped");
  });
  updateIndicator();
}
function nextPage() {
  if (currentPage < pages.length - 1) {
    currentPage++;
    showPage(currentPage);
  }
}
function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    showPage(currentPage);
  }
}

// Musik
function toggleMusic() {
  if (isPlaying) {
    music.pause();
    musicBtn.textContent = "🎵 Putar Musik";
  } else {
    music.play();
    musicBtn.textContent = "⏸️ Jeda Musik";
  }
  isPlaying = !isPlaying;
}

// Login system
function pressNum(num) {
  ting.play();
  document.getElementById("pinInput").value += num;
}
function clearPin() {
  document.getElementById("pinInput").value = "";
}
function checkPin() {
  const input = document.getElementById("pinInput").value;
  if (input === PIN) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("bookPage").classList.remove("hidden");
    music.play();
    isPlaying = true;
    musicBtn.textContent = "⏸️ Jeda Musik";
  } else {
    alert("❌ Kode salah, coba lagi!");
    clearPin();
  }
}
function logout() {
  document.getElementById("bookPage").classList.add("hidden");
  document.getElementById("loginPage").classList.remove("hidden");
  clearPin();
  music.pause();
  isPlaying = false;
  musicBtn.textContent = "🎵 Putar Musik";
  currentPage = 0;
  showPage(currentPage);
}

// Efek hati jatuh
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 700);

showPage(currentPage);
