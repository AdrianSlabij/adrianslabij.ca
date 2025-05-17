//working 01.23
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const loader = new GLTFLoader();

export function loadTV(scene) {
  loader.load(
    "/blender-assets/tv_scene/tv.glb",
    (gltf) => {
      const tvModel = gltf.scene;
      tvModel.position.set(0, 0, 10);
      tvModel.scale.set(10, 10, 10);
      tvModel.rotateY(Math.PI);
      scene.add(tvModel);
    },
    undefined,
    (error) => console.error("Failed to load TV model:", error)
  );
}

export function loadCar(scene, onCarLoad) {
  loader.load(
    "/blender-assets/lowpolycar/lowpolycar.glb",
    (gltf) => {
      const carModel = gltf.scene;
      carModel.position.set(0, 0, -8);
      carModel.scale.set(1, 1, 1);
      scene.add(carModel);
      onCarLoad(carModel);
    },
    undefined,
    (error) => console.error("Failed to load car model:", error)
  );
}

export function loadRobo(scene) {
  loader.load(
    "/blender-assets/robomasters/robomasters.glb",
    (gltf) => {
      const roboModel = gltf.scene;
      roboModel.position.set(-20, 0, -25);
      roboModel.scale.set(6, 6, 6);
      //roboModel.rotateY(Math.PI);
      scene.add(roboModel);
    },
    undefined,
    (error) => console.error("Failed to load TV model:", error)
  );
}

export function loadRoadSign(scene) {
  loader.load(
    "/blender-assets/roadsign/roadsign.glb",
    (gltf) => {
      const roadSign = gltf.scene;
      roadSign.position.set(15, 0, -60);
      roadSign.scale.set(0.1, 0.1, 0.1);
      roadSign.rotateY(Math.PI);
      scene.add(roadSign);
    },
    undefined,
    (error) => console.error("Failed to road sign model:", error)
  );
}
