import * as THREE from "three";
//import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { updateCarMovement } from "./movement.js";
import { addHelpers } from "./helpers.js";
import { setupKeyHandlers, setupIntroButton, getKeyStates } from "./events.js";
import { scene, camera, renderer } from "./sceneSetup.js";
import { loadTV, loadCar, loadRobo, loadRoadSign } from "./models.js";
import {
  createTVHitbox,
  createCarHitbox,
  createRoboHitbox,
} from "./hitboxes.js";
import { detectCollisions, handleCollision } from "./collision.js";
import { updateCameraPosition } from "./updateCameraPosition.js";
import { handleTVClick } from "./handleTV.js";
import { setupHoverEffect } from "./hoverObject.js";
import { createRoad } from "./environment.js";
import {
  handleLandmarkClick,
  setupLandmarkProximityTooltip,
} from "./clickLandmark.js";

// Camera zoom and position targets for intro sequence
const initialFov = 15; // Start zoomed in
const finalFov = 45; // Regular FOV for gameplay
const initialCameraPosition = new THREE.Vector3(0, 10, 5); // Close to the TV
const targetCameraPosition = new THREE.Vector3(0, 19.6, -37); // Positioned to follow the car

//from environment.js
createRoad(scene);

//debugging camera info when pressing C.
function logCameraInfo() {
  console.log("Camera Position:", camera.position);
  console.log("Camera Rotation (in radians):", camera.rotation);
}

//add orbit controls, axes and grid helpers.
addHelpers(scene, camera, renderer);

// Variables for controlling the car
let carModel = null; // Reference to the car model
const carSpeed = 0.1; // Speed of the car
let carDirection = new THREE.Vector3(0, 0, 1); // Initial forward direction

//Load models
loadRoadSign(scene);
loadRobo(scene);
loadCar(scene, (loadedCar) => {
  carModel = loadedCar;
});
loadTV(scene);

const tvOutline = createTVHitbox(scene);
handleTVClick(tvOutline, camera, renderer, scene);
const carOutline = createCarHitbox(scene);
const roboOutline = createRoboHitbox(scene);

setupHoverEffect(tvOutline, scene, camera, renderer);
setupHoverEffect(roboOutline, scene, camera, renderer);

// Set modal IDs on your objects
roboOutline.userData.modalId = "roboModal";
roboOutline.userData.title = "Queen's Knights Robotics Team";
// Define landmark objects
const landmarks = [roboOutline];

// Click-to-open modal logic
handleLandmarkClick(landmarks, camera);

// Tooltip-on-proximity logic
setupLandmarkProximityTooltip(landmarks, carOutline);
// Pass them as an array
handleLandmarkClick([roboOutline], camera, renderer, scene);



//Close button for landmark modalswa
document.querySelectorAll(".text-close-button").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".text-modal").style.display = "none";
  });
});
window.addEventListener("click", (e) => {
  const openModal = document.querySelector(
    ".text-modal[style*='display: block']"
  );
  if (e.target === openModal) {
    openModal.style.display = "none";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "c") {
    logCameraInfo();
  }
});

// Key state tracking
const keys = getKeyStates();
let introActive = false;
let introProgress = 0; // 0 to 1 progress
const introDuration = 3; // Duration of intro sequence in seconds
// Handle intro button
setupIntroButton(() => {
  introActive = true;
  introProgress = 0; // Restart progress
});
// Set up event handlers
setupKeyHandlers();

const movementParams = {
  currentSpeed: { value: 0 },
  maxSpeed: 0.25,
  maxReverseSpeed: -0.125,
  acceleration: 0.005,
  braking: 0.1,
  friction: 0.005,
  turnSpeed: 0.035,
};

const collidableObjects = new THREE.Group();
collidableObjects.add(tvOutline);
collidableObjects.add(roboOutline);
scene.add(collidableObjects);

// Animation Loop

function animate() {
  requestAnimationFrame(animate);

  if (introActive) {
    // Progress the intro sequence
    introProgress += 1 / (60 * introDuration); // Increment progress (~60 FPS)
    document.body.style.overflow = "hidden";
    // Clamp introProgress to a maximum of 1
    if (introProgress >= 1) {
      introProgress = 1; // Ensure it doesn’t exceed 1
      introActive = false; // End the intro sequence
      console.log("Intro concluded. Switching to gameplay.");

      // Show the tutorial modal
      document.getElementById("tutorialModal").style.display = "flex";
      document.body.style.overflow = "hidden";
    }

    // Interpolate camera position and FOV
    camera.position.lerpVectors(
      initialCameraPosition,
      targetCameraPosition,
      introProgress
    );
    camera.fov = THREE.MathUtils.lerp(initialFov, finalFov, introProgress);
    camera.updateProjectionMatrix();

    // Camera looks at the target (e.g., TV)
    camera.lookAt(new THREE.Vector3(0, 7, 10));
  } else {
    // Regular gameplay logic after intro
    updateCarMovement(carModel, carOutline, keys, movementParams);
    // detectCollisions();

    detectCollisions(carOutline, collidableObjects, (object) => {
      console.log("Collision Detected");
      const targetPosition = carOutline.userData.previousPosition.clone();
      handleCollision(
        object,
        targetPosition,
        carOutline,
        carModel,
        movementParams
      );
    });

    updateCameraPosition(camera, carModel);
  }

  renderer.render(scene, camera);
}

animate();

// === Tutorial Modal Close Logic ===
window.addEventListener("DOMContentLoaded", () => {
  const tutorialModal = document.getElementById("tutorialModal");
  const closeTutorial = document.getElementById("closeTutorial");

  closeTutorial.addEventListener("click", () => {
    tutorialModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === tutorialModal) {
      tutorialModal.style.display = "none";
    }
  });
});
