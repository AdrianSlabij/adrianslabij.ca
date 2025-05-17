//WIP, not added yet (current functionality is in the main.js file under the animation loop)
import * as THREE from "three";

export function runIntroSequence(camera, progress, initialPosition, finalPosition, introDuration) {
  progress.value = Math.min(progress.value + 1 / (60 * introDuration), 1);

  camera.fov = THREE.MathUtils.lerp(15, 45, progress.value);
  camera.updateProjectionMatrix();

  camera.position.lerpVectors(initialPosition, finalPosition, progress.value);
  camera.lookAt(new THREE.Vector3(0, 7, 10));

  return progress.value >= 1; // Return true if intro is complete
}