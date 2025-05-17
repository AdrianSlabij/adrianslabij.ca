//working 01/23
import * as THREE from "three";

export function updateCarMovement(carModel, carOutline, keys, params) {
  const { currentSpeed, maxSpeed, maxReverseSpeed, acceleration, braking, friction, turnSpeed } = params;

  // Ensure carOutline has a previous position
  carOutline.userData.previousPosition.copy(carOutline.position);

  if (!carModel) return;

  // Initialize carDirection if it doesn't exist
  if (!carModel.userData.carDirection) {
    carModel.userData.carDirection = new THREE.Vector3(0, 0, 1); // Default forward direction
  }
  const carDirection = carModel.userData.carDirection;

 

  // Handle forward/reverse acceleration
 //console.log("Keys state in updateCarMovement:", keys);
  if (keys.w) {
    currentSpeed.value = Math.min(currentSpeed.value + acceleration, maxSpeed);
    //console.log("Accelerating forward. Current speed:", currentSpeed.value);
  }
  if (keys.s) {
    currentSpeed.value = Math.max(currentSpeed.value - acceleration, maxReverseSpeed);
  }

  // Apply friction when no acceleration keys are pressed
  if (!keys.w && !keys.s) {
    if (currentSpeed.value > 0) {
      currentSpeed.value = Math.max(currentSpeed.value - friction, 0);
    } else if (currentSpeed.value < 0) {
      currentSpeed.value = Math.min(currentSpeed.value + friction, 0);
    }
  }

  // Handle turning (affects direction based on speed)
  if (keys.a || keys.d) {
    const reverseFactor = currentSpeed.value < 0 ? -1 : 1; // Reverse factor: -1 when reversing, 1 when moving forward
    const turnAmount = turnSpeed * reverseFactor;

    if (keys.a) {
      carModel.rotation.y += turnAmount;
    }
    if (keys.d) {
      carModel.rotation.y -= turnAmount;
    }

    // Update car direction based on new rotation
    carDirection.set(0, 0, 1).applyEuler(carModel.rotation);
  }

  // Update car position based on speed and direction
  carModel.position.add(carDirection.clone().multiplyScalar(currentSpeed.value));

  // Update car outline to match car model
  carOutline.position.copy(carModel.position);

    // Create a Vector3 for the Y-axis offset
  const yOffset = new THREE.Vector3(0, 0.5, -0.1);
  // Add the offset to carOutline's position
  carOutline.position.add(yOffset);
  carOutline.rotation.copy(carModel.rotation);
}

//   //update car hitbox to match
//   carOutline.position.copy(carModel.position);
//   // Create a Vector3 for the Y-axis offset
//   const yOffset = new THREE.Vector3(0, 1, -0.1);
//   // Add the offset to carOutline's position
//   carOutline.position.add(yOffset);
//   carOutline.rotation.copy(carModel.rotation);
