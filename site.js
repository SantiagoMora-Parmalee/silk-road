// Loads the Unity WebGL build into the framed window when the visitor presses Play.
// The build files live in Build/ and are copied there by Silk Road > Build Web Version in Unity.
(function () {
  "use strict";

  var BUILD = "Build/WebGL";
  var canvas = document.getElementById("unity-canvas");
  var frame = document.getElementById("frame");
  var cover = document.getElementById("cover");
  var play = document.getElementById("play");
  var note = document.getElementById("cover-note");
  var loading = document.getElementById("loading");
  var label = document.getElementById("loading-label");
  var barFill = document.getElementById("bar-fill");
  var bar = loading.querySelector(".bar");
  var fullscreenBtn = document.getElementById("fullscreen");
  var started = false;

  function showError(message) {
    loading.hidden = true;
    play.hidden = false;
    play.textContent = "Try again";
    note.hidden = false;
    note.textContent = message;
    note.classList.add("error");
    started = false;
  }

  function setProgress(p) {
    var pct = Math.round(p * 100);
    barFill.style.width = pct + "%";
    bar.setAttribute("aria-valuenow", String(pct));
    label.textContent = p < 0.9 ? "Loading the caravans… " + pct + "%" : "Setting out on the road…";
  }

  function start() {
    if (started) return;
    started = true;
    if (location.protocol === "file:") {
      showError("Browsers won't run the game from a file on disk. Open this page from a web server (such as GitHub Pages) instead.");
      return;
    }
    play.hidden = true;
    note.hidden = true;
    note.classList.remove("error");
    loading.hidden = false;
    setProgress(0);

    var script = document.createElement("script");
    script.src = BUILD + ".loader.js";
    script.onerror = function () { showError("The game files could not be found. Check that the Build folder was uploaded."); };
    script.onload = function () {
      createUnityInstance(canvas, {
        dataUrl: BUILD + ".data",
        frameworkUrl: BUILD + ".framework.js",
        codeUrl: BUILD + ".wasm",
        streamingAssetsUrl: "StreamingAssets",
        companyName: "Silk Road",
        productName: "The Silk Road",
        productVersion: "1.0",
        // Sharp on high-DPI screens without overworking the GPU.
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2)
      }, setProgress).then(function (instance) {
        window.silkRoad = instance;
        cover.classList.add("gone");
        fullscreenBtn.disabled = false;
        canvas.focus();
      }).catch(function (err) {
        console.error(err);
        showError("The game couldn't start in this browser: " + err);
      });
    };
    document.body.appendChild(script);
  }

  play.addEventListener("click", start);

  // Clicking the game gives it the keyboard (WASD, M, Esc).
  canvas.addEventListener("pointerdown", function () { canvas.focus(); });

  fullscreenBtn.addEventListener("click", function () {
    var request = frame.requestFullscreen || frame.webkitRequestFullscreen;
    if (request) request.call(frame);
    canvas.focus();
  });
})();
