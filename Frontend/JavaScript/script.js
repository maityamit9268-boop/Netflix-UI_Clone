const row = document.querySelector(".trending-row");
const backBtn = document.querySelector(".fastbutton-reverse");
const nextBtn = document.querySelector(".fastbutton");

if (row && nextBtn) {
  nextBtn.addEventListener("click", () => {
    row.scrollBy({ left: 700, behavior: "smooth" });
  });
}

if (row && backBtn) {
  backBtn.addEventListener("click", () => {
    row.scrollBy({ left: -700, behavior: "smooth" });
  });
}

document.querySelectorAll(".question").forEach((question) => {
  question.addEventListener("click", () => {
    question.parentElement.classList.toggle("open");
  });
});

/////////////////////////////////////////////////////////////
const redirect = document.getElementById("btn3");
const redirect2 = document.getElementById("btn4");

redirect.addEventListener("click", () => {
  window.location.href = "homepage.html"; 
});

redirect2.addEventListener("click", () => {
  window.location.href = "homepage.html"; 
});

//////////////////////////////////////////////////////////////