//works 01.23
const keys = { w: false, a: false, s: false, d: false };

export function setupKeyHandlers() {
  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase(); // Get the pressed key in lowercase
    if (keys.hasOwnProperty(key)) { // Check if the key is being tracked
      keys[key] = true;
      //console.log(`Key down: ${key}`, keys); // Debug statement
    }
  });

  document.addEventListener("keyup", (event) => {
    const key = event.key.toLowerCase(); // Get the released key in lowercase
    if (keys.hasOwnProperty(key)) { // Check if the key is being tracked
      keys[key] = false;
      //console.log(`Key up: ${key}`, keys); // Debug statement
    }
  });
}

export function setupIntroButton(callback) {
  document.getElementById("start-button").addEventListener("click", () => {
    const introMenu = document.getElementById("intro-menu");
    introMenu.style.display = "none";
    callback();
  });
}

export function getKeyStates() {
  return keys;
}
