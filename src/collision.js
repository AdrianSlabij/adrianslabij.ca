import * as THREE from "three";



export function detectCollisions(carOutline, collidableObjects, handleCollision) {
  const carBox = new THREE.Box3().setFromObject(carOutline);

  collidableObjects.children.forEach((object) => {
    const objectBox = new THREE.Box3().setFromObject(object);

    if (carBox.intersectsBox(objectBox)) {
      handleCollision(object);
    }
  });
}

export function handleCollision(object, targetPosition, carModel, carOutline, currentSpeed) {
    const positionSmoothSpeed = 1;
    //const targetPosition = carOutline.userData.previousPosition.clone();
  
    carModel.position.lerp(targetPosition, positionSmoothSpeed);
    currentSpeed.value *= 0.1; // Reduce speed after collision
    carModel.position.y = 0; // Keep car grounded
    carOutline.position.copy(carModel.position);
    carOutline.rotation.copy(carModel.rotation);
  }