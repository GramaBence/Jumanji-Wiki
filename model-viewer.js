/*
  A Blenderben készült modell megjelenítése. Valódi 3D koordinátákat vetítünk
  a kétdimenziós canvasra. Internet és külső könyvtár nélkül működik.
*/
function paintBoard(ctx, model, yaw, pitch) {
  const { width, height } = ctx.canvas;
  const scale = Math.min(width / 5.95, height / 5.0);
  const distance = 11;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);

  // Elforgatás először a függőleges, majd a vízszintes tengely körül.
  const projected = model.vertices.map(([x, y, z]) => {
    const rx = x * c + z * s;
    const rz = z * c - x * s;
    const ry = y * cp - rz * sp;
    const depth = y * sp + rz * cp;
    const zoom = scale * distance / (distance - depth);
    return {
      x: rx, y: ry, z: depth, iz: 1 / (distance - depth),
      sx: width / 2 + rx * zoom,
      sy: height / 2 - ry * zoom
    };
  });

  // Csak a kamera felé forduló háromszögek kerülnek a vászonra.
  const polygons = [];
  for (const [ia, ib, ic, material] of model.faces) {
    const a = projected[ia], b = projected[ib], c = projected[ic];
    const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
    const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    const length = Math.hypot(nx, ny, nz);
    if (length < 0.000001) continue;
    const cx = (a.x + b.x + c.x) / 3;
    const cy = (a.y + b.y + c.y) / 3;
    const cz = (a.z + b.z + c.z) / 3;
    if (nx * -cx + ny * -cy + nz * (distance - cz) <= 0) continue;

    // A lap normálvektorának és a fény irányának szorzata adja az árnyalást.
    const diffuse = Math.max(0, (nx * -.42 + ny * .59 + nz * .69) / length);
    const rim = Math.max(0, (nx * .76 + ny * .24 - nz * .60) / length);
    const intensity = .39 + diffuse * .83 + rim * .13;
    const rgb = model.colors[material].map(channel =>
      Math.min(255, Math.round(255 * Math.pow(channel, .67) * intensity))
    );
    polygons.push({ a, b, c, rgb });
  }

  // Z-buffer: pixelenként megjegyezzük, melyik felület van legközelebb.
  // Így a díszítés és a felirat nem tűnik el a nagyobb falapok mögött.
  const image = ctx.createImageData(width, height);
  const pixels = image.data;
  const zbuffer = new Float32Array(width * height);

  for (const { a, b, c, rgb } of polygons) {
    const minX = Math.max(0, Math.floor(Math.min(a.sx, b.sx, c.sx)));
    const maxX = Math.min(width - 1, Math.ceil(Math.max(a.sx, b.sx, c.sx)));
    const minY = Math.max(0, Math.floor(Math.min(a.sy, b.sy, c.sy)));
    const maxY = Math.min(height - 1, Math.ceil(Math.max(a.sy, b.sy, c.sy)));
    const denominator = (b.sy - c.sy) * (a.sx - c.sx)
                      + (c.sx - b.sx) * (a.sy - c.sy);
    if (Math.abs(denominator) < .00001) continue;

    // Baricentrikus koordináták: a három csúcs közötti súlyok.
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const px = x + .5, py = y + .5;
        const u = ((b.sy - c.sy) * (px - c.sx) + (c.sx - b.sx) * (py - c.sy)) / denominator;
        const v = ((c.sy - a.sy) * (px - c.sx) + (a.sx - c.sx) * (py - c.sy)) / denominator;
        const w = 1 - u - v;
        if (u < -.000001 || v < -.000001 || w < -.000001) continue;
        const depth = u * a.iz + v * b.iz + w * c.iz;
        const index = y * width + x;
        if (depth <= zbuffer[index]) continue;
        zbuffer[index] = depth;
        const i = index * 4;
        pixels[i] = rgb[0];
        pixels[i + 1] = rgb[1];
        pixels[i + 2] = rgb[2];
        pixels[i + 3] = 255;
      }
    }
  }
  ctx.putImageData(image, 0, 0);
}

function startBoardViewer() {
  const canvas = document.querySelector("#board-canvas");
  const preview = document.querySelector("#board-preview");
  const button = document.querySelector("#rotate-button");
  if (!canvas || typeof boardModel === "undefined") return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let yaw = -.35, pitch = -.22;
  let paused = media.matches;
  let dragging = false;
  let startX = 0, startYaw = 0;
  let previousDraw = 0;

  function resize() {
    // Limitáljuk a felbontást, hogy mobilon se terhelje túl a böngészőt.
    const w = Math.min(850, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.35)));
    canvas.width = Math.max(320, w);
    canvas.height = Math.round(canvas.width * .76);
    paintBoard(ctx, boardModel, yaw, pitch);
  }
  function updateButton() {
    button.textContent = paused ? "Forgatás indítása" : "Megállítás";
    button.setAttribute("aria-pressed", String(paused));
  }

  canvas.hidden = false;
  preview.hidden = true;
  button.hidden = false;
  resize();
  updateButton();

  // Folyamatos, időalapú forgatás (kb. egy kör 26 másodperc alatt).
  function frame(time) {
    if (!paused && !dragging && time - previousDraw > 33) {
      // A sebesség a megjelenítés gyakoriságától független.
      yaw += Math.min(time - (previousDraw || time), 80) * .00024;
      paintBoard(ctx, boardModel, yaw, pitch);
      previousDraw = time;
    } else if (paused || dragging) {
      previousDraw = time;
    }
    requestAnimationFrame(frame);
  }

  button.addEventListener("click", () => {
    paused = !paused;
    updateButton();
  });

  canvas.addEventListener("pointerdown", event => {
    dragging = true;
    startX = event.clientX;
    startYaw = yaw;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", event => {
    if (!dragging) return;
    yaw = startYaw + (event.clientX - startX) * .008;
    paintBoard(ctx, boardModel, yaw, pitch);
  });
  function stopDrag() { dragging = false; }
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);
  canvas.addEventListener("lostpointercapture", stopDrag);
  window.addEventListener("resize", resize);
  media.addEventListener("change", event => {
    paused = event.matches;
    updateButton();
  });
  requestAnimationFrame(frame);
}

if (typeof document !== "undefined") startBoardViewer();
