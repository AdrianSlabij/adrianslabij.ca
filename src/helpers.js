// helpers.js
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

let isOrbitActive = false; // <-- This flag will track user interaction

export function addHelpers(scene, camera, renderer) {
  const orbit = new OrbitControls(camera, renderer.domElement);


  
  orbit.addEventListener('start', () => {
    isOrbitActive = true;
  });
  orbit.addEventListener('end', () => {
    isOrbitActive = false;
  });

  orbit.update();

  const axesHelper = new THREE.AxesHelper(5);
  const gridHelper = new THREE.GridHelper(1000, 100);

  scene.add(axesHelper, gridHelper);
}

// Export the orbit active flag
export function getIsOrbitActive() {
  return isOrbitActive;
}

