export function setupConfigurator(object) {

    let isBig = false;
  
    // Farbe ändern
    document.getElementById("colorBtn").addEventListener("click", () => {
      object.material.color.set(
        Math.random() * 0xffffff
      );
    });
  
    // Größe ändern
    document.getElementById("sizeBtn").addEventListener("click", () => {
      isBig = !isBig;
  
      if (isBig) {
        object.scale.set(1.5, 1.5, 1.5);
      } else {
        object.scale.set(1, 1, 1);
      }
    });
  
    // Rotation mit Maus
    let isDragging = false;
  
    window.addEventListener("mousedown", () => isDragging = true);
    window.addEventListener("mouseup", () => isDragging = false);
  
    window.addEventListener("mousemove", (e) => {
      if (isDragging) {
        object.rotation.y += e.movementX * 0.01;
        object.rotation.x += e.movementY * 0.01;
      }
    });
  
    // Zoom mit Scroll
    window.addEventListener("wheel", (e) => {
      object.scale.x += e.deltaY * -0.001;
      object.scale.y += e.deltaY * -0.001;
      object.scale.z += e.deltaY * -0.001;
    });
  }