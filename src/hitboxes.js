//works 01.23
import * as THREE from "three";

export function createTVHitbox(scene) {
  const tvWidth = 18;
  const tvHeight = 12;
  const tvDepth = 3.5;

  const tvGeometry = new THREE.BoxGeometry(tvWidth, tvHeight, tvDepth);
  const tvEdges = new THREE.EdgesGeometry(tvGeometry);
  const tvLineMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00 });
  const tvOutline = new THREE.LineSegments(tvEdges, tvLineMaterial);

  tvOutline.position.set(0, 5, 8.5);
  tvOutline.visible = false; // Make the hitbox invisible
  scene.add(tvOutline);

  return tvOutline;
}

export function createCarHitbox(scene) {
  const carWidth = 2;
  const carHeight = 1;
  const carDepth = 4.6;

  const carGeometry = new THREE.BoxGeometry(carWidth, carHeight, carDepth);
  const carEdges = new THREE.EdgesGeometry(carGeometry);
  const carLineMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00 });
  const carOutline = new THREE.LineSegments(carEdges, carLineMaterial);

  carOutline.position.set(0, 10, 0);
  carOutline.visible = false; // Make the hitbox invisible
  carOutline.userData.previousPosition = carOutline.position.clone();
  scene.add(carOutline);

  return carOutline;
}

export function createRoboHitbox(scene) {
  const roboWidth = 4.5;
  const roboHeight = 8;
  const roboDepth = 2;

  const roboGeometry = new THREE.BoxGeometry(roboWidth, roboHeight, roboDepth);
  const roboEdges = new THREE.EdgesGeometry(roboGeometry);
  const roboLineMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00 });
  const roboOutline = new THREE.LineSegments(roboEdges, roboLineMaterial);

  roboOutline.position.set(-20, 2.5, -25);
  roboOutline.visible = true; // Make the hitbox invisible
  scene.add(roboOutline);

  return roboOutline;
}