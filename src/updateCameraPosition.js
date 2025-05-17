// updateCameraPosition.js
import * as THREE from "three";
import { getIsOrbitActive } from './helpers.js'; // Import the new function

const cameraOffset = new THREE.Vector3(0, 20, -30);

export function updateCameraPosition(camera, carModel) {
  if (!carModel) return;
  
  // If orbit controls are active, skip updating camera automatically
  if (getIsOrbitActive()) return;

  const smoothSpeed = 0.005; // Adjust for smoother or faster transitions (lower = smoother)
  const rotationSmoothSpeed = 0.05; // For smooth rotation

  // Calculate the target camera position
  const offset = cameraOffset
    .clone()
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), carModel.rotation.y);
  const targetPosition = carModel.position.clone().add(offset);

  // Smoothly interpolate the camera position toward the target position
  camera.position.lerp(targetPosition, smoothSpeed);

  // Smoothly interpolate the camera's rotation to face the car
  const targetLookAt = carModel.position.clone();
  const currentLookAt = camera.getWorldDirection(new THREE.Vector3()).add(camera.position);
  const smoothLookAt = currentLookAt.lerp(targetLookAt, rotationSmoothSpeed);

  // Update the camera to look at the smoothed lookAt position
  camera.lookAt(smoothLookAt);
}
