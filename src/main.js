import { initScene } from "./scene.js";
import { setupConfigurator } from "./configurator.js";

const { scene, camera, renderer, object } = initScene();

setupConfigurator(object);

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

animate();