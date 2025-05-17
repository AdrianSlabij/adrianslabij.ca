import * as THREE from "three";

// Global references
export let roadCurve;
let roadMesh;

export function createRoad(scene, roadWidth = 5) {
  // === ROAD CURVE ===
  const originalPoints = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 10, 0),
    new THREE.Vector3(0, 20, 0),
    new THREE.Vector3(0, 30, 0),
    new THREE.Vector3(0, 40, 0),
    new THREE.Vector3(0, 50, 0),
  ];

  // Rotate points by -90 degrees around the X-axis
  const rotatedPoints = originalPoints.map((p) => 
    p.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2)
  );

  roadCurve = new THREE.CatmullRomCurve3(rotatedPoints);

  // === MAIN ROAD ===
const roadShape = new THREE.Shape();
roadShape.moveTo(-roadWidth, -1);
roadShape.lineTo(roadWidth, -1);
roadShape.lineTo(roadWidth, 0);
roadShape.lineTo(-roadWidth, 0);
roadShape.lineTo(-roadWidth, -1);


  const roadExtrudeSettings = {
    steps: 200,
    bevelEnabled: false,
    extrudePath: roadCurve,
  };

  const roadMaterial = new THREE.MeshStandardMaterial({
    color: 0x333333,
    side: THREE.DoubleSide,
  });

  const roadGeometry = new THREE.ExtrudeGeometry(roadShape, roadExtrudeSettings);
  roadMesh = new THREE.Mesh(roadGeometry, roadMaterial);

  scene.add(roadMesh); // No need to rotate mesh anymore!

  // === CENTER DASHED LINE (THICK RECTANGLES) ===
  const roadLength = roadCurve.getLength();
  const gapSize = 2.0;
  const dashWidth = 0.3; // Width across the road
  const dashLength = 1.0; // Length along the road
  const totalDashes = Math.floor(roadLength / (dashLength + gapSize));

  const centerLinePoints = roadCurve.getPoints(500); // Already rotated correctly!

  for (let i = 0; i < totalDashes; i++) {
    const t = i / totalDashes;
    const point = centerLinePoints[Math.floor(t * (centerLinePoints.length - 1))];

    let nextIndex = Math.min(
      Math.floor(t * (centerLinePoints.length - 1)) + 1,
      centerLinePoints.length - 1
    );
    const nextPoint = centerLinePoints[nextIndex];
    const tangent = new THREE.Vector3()
      .subVectors(nextPoint, point)
      .normalize();

    const dashGeometry = new THREE.PlaneGeometry(dashWidth, dashLength);
    const dashMaterial = new THREE.MeshStandardMaterial({
      color: 0xffff00,
      side: THREE.DoubleSide,
    });
    const dashMesh = new THREE.Mesh(dashGeometry, dashMaterial);

    dashMesh.position.set(point.x, point.y + 0.05, point.z);

    dashMesh.lookAt(
      point.x + tangent.x,
      point.y + tangent.y,
      point.z + tangent.z
    );

    dashMesh.rotateX(-Math.PI / 2); // Flatten onto the road

    scene.add(dashMesh);
  }
}
