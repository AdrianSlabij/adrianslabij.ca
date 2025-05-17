import * as THREE from "three";

/**
 * Enables click detection and modal triggering for a list of 3D objects.
 * Each object must have a userData.modalId set (e.g., "tvModal").
 *
 * @param {THREE.Object3D[]} objects - Array of clickable 3D objects.
 * @param {THREE.Camera} camera
 */
export function handleLandmarkClick(objects, camera) {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  // === Hover effect ===
  document.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(objects);

    if (intersects.length > 0) {
      document.body.style.cursor = "pointer";
    } else {
      document.body.style.cursor = "default";
    }
  });

  // === Click to open modal ===
  document.addEventListener("click", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(objects);

    if (intersects.length > 0) {
      const clickedObject = intersects[0].object;
      document.body.style.cursor = "default";

      const modalId = clickedObject.userData.modalId;
      if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
          modal.style.display = "block";
          console.log(`Opened modal: ${modalId}`);
        } else {
          console.warn(`Modal with ID '${modalId}' not found.`);
        }
      } else {
        console.warn("Clicked object does not have a modalId in userData.");
      }
    }
  });
}

/**
 * Continuously checks if the car is within a given distance of any landmark
 * and shows a tooltip with the landmark's title.
 *
 * @param {THREE.Object3D[]} landmarks - Array of landmark objects with `userData.title`.
 * @param {THREE.Object3D} carObject - The car model to track.
 * @param {number} radius - Proximity distance to trigger tooltip.
 */
export function setupLandmarkProximityTooltip(landmarks, carObject, radius = 15) {
  const tooltip = document.getElementById("landmarkTooltip");
  let activeTooltipLandmark = null;

  function checkProximity() {
    if (!carObject) return;

    const carPos = new THREE.Vector3();
    carObject.getWorldPosition(carPos);

    let foundNearby = false;

    for (const landmark of landmarks) {
      const landmarkPos = new THREE.Vector3();
      landmark.getWorldPosition(landmarkPos);

      const distance = carPos.distanceTo(landmarkPos);

      if (distance < radius) {
        console.log(
          `Car is within ${distance.toFixed(2)} units of ${landmark.userData.title}`
        );
         console.log(
          'Landmark in proximity'
        );
        if (activeTooltipLandmark !== landmark) {
          tooltip.innerText = landmark.userData.title || "Landmark Nearby";
          tooltip.style.display = "block";
          activeTooltipLandmark = landmark;
        }
        foundNearby = true;
        break;
      }
    }

    if (!foundNearby && activeTooltipLandmark) {
      tooltip.style.display = "none";
      activeTooltipLandmark = null;
    }
  }

  // Run the check periodically (every 500ms)
  setInterval(checkProximity, 500);
}
