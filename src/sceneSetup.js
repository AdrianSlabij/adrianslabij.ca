//working 01.23
import * as THREE from "three";

// Scene and Camera
export const scene = new THREE.Scene();

export const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
//camera.position.set(0, 12, -30);

// Renderer
export const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector(".webgl") });
renderer.setSize(window.innerWidth, window.innerHeight);

// Lights
export const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
export const directionalLightTV = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLightTV.position.set(0, 10, -15);
export const directionalLightRobo = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLightTV.position.set(-20, 10, -25);


export const directionalLightTopDownSign = new THREE.DirectionalLight(0xffff00, 0.5);
directionalLightTopDownSign.position.set(14, 10, -60);
directionalLightTopDownSign.target.position.set(15, 0, -60);
// Create a directional light
const directionalLightOrthogonalSign = new THREE.DirectionalLight(0xffffff, 2); // (color, intensity)
// Position the light
directionalLightOrthogonalSign.position.set(10, 8, -50); // X, Y, Z (move it to the side)
// Make the light point at the sign
directionalLightOrthogonalSign.target.position.set(15, 0, -50); // or wherever your sign is



//add lights to scene
scene.add(directionalLightOrthogonalSign.target); // Important: must add the target to scene
scene.add(ambientLight);
scene.add(directionalLightTV);
scene.add(directionalLightRobo);