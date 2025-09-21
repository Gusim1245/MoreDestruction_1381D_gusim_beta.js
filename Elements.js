// Esta versão ainda está em beta.
elements.hydrophobic_bomb = {
  color: "77c1b9",
  behavior: behaviors.POWDER,
  tempHigh: 100,
  category: "weapons",
  state: "solid",
  density: 2000,
  hide: false,
  tick: function(pixel) {
      // checa os 8 vizinhos
      for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
              if (i === 0 && j === 0) continue; // ignora o próprio pixel
              let neighbor = pixelMap[pixel.x+i]?.[pixel.y+j];
              if (neighbor.element === "water") {
                  explodeAt(pixel.x, pixel.y, 40);
                  deletePixel(pixel.x, pixel.y);
                  return;
              }
          }
      }
  },
  desc: "Explode ao tocar em qualquer coisa."
  reactions: {
    "magma": { elem1: "fire", elem2: "smoke" },
  }
}
