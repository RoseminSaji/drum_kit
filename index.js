for (var i = 0; i < document.querySelectorAll(".drum").length; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    var buttonInnerHtml = this.innerHTML;
    voiceSelector(buttonInnerHtml);

    buttonAnimation(buttonInnerHtml);
  });
}

document.addEventListener("keydown", function (event) {
    var key = event.key;
    voiceSelector(key);

    buttonAnimation(key);
})


function voiceSelector(key) {
    switch (key) {
      case "w":
        var blah = new Audio("sounds/kick-bass.mp3");
        blah.play();
        break;
      case "a":
        var blah = new Audio("sounds/snare.mp3");
        blah.play();
        break;
      case "s":
        var blah = new Audio("sounds/tom-3.mp3");
        blah.play();
        break;
      case "d":
        var blah = new Audio("sounds/tom-4.mp3");
        blah.play();
        break;
      case "j":
        var blah = new Audio("sounds/tom-1.mp3");
        blah.play();
        break;
      case "k":
        var blah = new Audio("sounds/tom-2.mp3");
        blah.play();
        break;
      case "l":
        var blah = new Audio("sounds/crash.mp3");
        blah.play();
        break;

      default:
        console.log(buttonInnerHtml);
        break;
    }
}

function buttonAnimation(currentKey) {

  var activeButton = document.querySelector("." + currentKey);
  activeButton.classList.add("pressed");

  setTimeout(function() {
    activeButton.classList.remove("pressed");
  }, 100);
  
}
