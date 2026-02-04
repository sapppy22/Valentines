window.sayYes = function () {
  const music = document.getElementById("bgMusic");

  if (music) {
    music.volume = 0;
    music.play().catch(() => {});

    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 0.6) {
        vol += 0.02;
        music.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 100);
  }

  document.getElementById("questionBox").classList.add("hidden");
  document.getElementById("loveBox").classList.remove("hidden");
};
