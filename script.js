// click sound function
function playClickThenOpen(page) {

  // click sound play
  var sound = document.getElementById("clickSound");
  sound.currentTime = 0;
  sound.play();

  // open game after small delay
  setTimeout(function () {
    window.location.href = page;
  }, 200);

}