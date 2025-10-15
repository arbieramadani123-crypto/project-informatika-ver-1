// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");

// ketika menu di klik
const menuBtn = document.querySelector("#menu");
menuBtn.onclick = () => {
  navbarNav.classList.toggle("active");
};

// klik di luar sidebar untuk menghilangkan menu
document.addEventListener("click", function (e) {
  // jika klik bukan di dalam navbar dan bukan di tombol menu
  if (!navbarNav.contains(e.target) && !menuBtn.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
