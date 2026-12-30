document.querySelectorAll(".movie-carousel").forEach((carousel) => {
  const row = carousel.querySelector(".movie-rows");
  const backBtn = carousel.querySelector(".button-reverse");
  const nextBtn = carousel.querySelector(".button-forward");

  const updateButtons = () => {
    const hasOverflow = row.scrollWidth > row.clientWidth;
    backBtn.hidden = !hasOverflow;
    nextBtn.hidden = !hasOverflow;
  };

  backBtn.addEventListener("click", () => {
    row.scrollBy({ left: -700, behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    row.scrollBy({ left: 700, behavior: "smooth" });
  });

  row.querySelectorAll("img").forEach((image) => {
    image.addEventListener("load", updateButtons);
  });
  window.addEventListener("resize", updateButtons);
  updateButtons();
});

  const video = document.getElementById("loopVideo");
  const audiomuted = document.getElementById("muted");
  const muteIcon = document.getElementById("muteIcon"); // Fixed ID here

  const muteSvg = "../../assets/Images/volume-off.svg";
  const unmuteSvg = "../../assets/Images/volume-2.svg";

  audiomuted.addEventListener("click", () => { // Fixed variable name here
    video.muted = !video.muted;

    if (video.muted) {
      muteIcon.src = muteSvg;
    } else {
      muteIcon.src = unmuteSvg;
    }
  });

  window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      // const video = document.getElementById("loopVideo");
      video.play().catch(error => {
        console.log("Autoplay prevented by browser, waiting for user click.", error);
      });
    }, 1500); // 1500 milliseconds = 1.5 seconds
  });