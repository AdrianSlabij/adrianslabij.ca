import * as THREE from "three";

export function handleTVClick(tvObject, camera, renderer, scene) {
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isLerping = false;
    let startTime;
    const duration = 1.5; // Lerp duration in seconds

    // Create a solid invisible hitbox
    const box = new THREE.Box3().setFromObject(tvObject);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const hitboxGeometry = new THREE.BoxGeometry(size.x, size.y, size.z);
    const hitboxMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ff00,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
    });

    const tvHitbox = new THREE.Mesh(hitboxGeometry, hitboxMaterial);
    tvHitbox.position.copy(center);
    scene.add(tvHitbox);

    // Target camera movement
    const targetPosition = new THREE.Vector3(0, 7, 8);
    const lookAtTarget = new THREE.Vector3(0, 7, 10);

    // Track hover state
    document.addEventListener("mousemove", (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObject(tvHitbox);

        if (intersects.length > 0) {
            document.body.style.cursor = "pointer";
        } else {
            document.body.style.cursor = "default";
        }
    });

    // Handle click
    document.addEventListener("click", (event) => {
        if (isLerping) return; // Prevent multiple clicks

        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObject(tvHitbox);

        if (intersects.length > 0) {
            document.body.style.cursor = "default"; // Reset cursor immediately
            console.log("TV clicked! Animating camera.");

            isLerping = true;
            startTime = performance.now();
            const initialPosition = camera.position.clone();

            function animateCamera(time) {
                const elapsed = (time - startTime) / 1000;
                const t = Math.min(elapsed / duration, 1);

                camera.position.lerpVectors(initialPosition, targetPosition, t);
                camera.lookAt(lookAtTarget);

                if (renderer) {
                    renderer.render(scene, camera);
                }

                if (t < 1) {
                    requestAnimationFrame(animateCamera);
                } else {
                    console.log("Camera animation finished. Showing menu.");
                    showIntroMenu();
                    isLerping = false;
                }
            }

            requestAnimationFrame(animateCamera);
        }
        introActive = false;
    });

    function showIntroMenu() {
        const introMenu = document.getElementById("intro-menu");
        if (introMenu) {
            introMenu.style.display = "flex";
        }
    }
}
