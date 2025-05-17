import * as THREE from "three";

export function setupHoverEffect(targetObject, scene, camera, renderer) {
  // === 1. Create an invisible hitbox around the target object ===
  const box = new THREE.Box3().setFromObject(targetObject);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const hitboxGeometry = new THREE.BoxGeometry(size.x, size.y, size.z);
  const hitboxMaterial = new THREE.MeshBasicMaterial({
    color: 0x00ff00, // Green for debug, can make transparent
    transparent: true,
    opacity: 0.0, // Invisible hitbox
    side: THREE.DoubleSide,
  });

  const hitbox = new THREE.Mesh(hitboxGeometry, hitboxMaterial);
  hitbox.position.copy(center);
  scene.add(hitbox);

  // === 2. Create the spotlight ===
  const spotlight = new THREE.SpotLight(0xffffff, 1);
  spotlight.angle = Math.PI / 2;
  spotlight.penumbra = 0.2;
  spotlight.castShadow = false; // Optimized: no shadows
  spotlight.visible = true;
  scene.add(spotlight);

  // Position the spotlight above the center
  spotlight.intensity = 500;
  spotlight.position.set(center.x, center.y + 5, center.z);
  spotlight.target.position.set(center.x, center.y, center.z);
  scene.add(spotlight.target);

  // === 3. Set up raycasting and hover detection ===
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  document.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObject(hitbox);

    if (intersects.length > 0) {
      spotlight.color.set(0xff0000); // Red when hovering
      document.body.style.cursor = "pointer";
    } else {
      spotlight.color.set(0xffffff); // White when not hovering
      document.body.style.cursor = "default";
    }
    renderer.render(scene, camera);
  });

  // === 4. Reset on mouse leave ===
  document.addEventListener("mouseleave", () => {
    document.body.style.cursor = "default";
    spotlight.color.set(0xffffff);
    renderer.render(scene, camera);
  });
}
