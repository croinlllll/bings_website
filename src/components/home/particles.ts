// Use the visible SVG's layout and alpha channel so the particles meet the exact outline.
export function createWord(canvas: HTMLCanvasElement, logo: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  const width = logo.offsetWidth, height = logo.offsetHeight;
  if (!w || !h || !width || !height) return;
  const pixelRatio = Math.min(1.6, window.devicePixelRatio);
  canvas.width = w * pixelRatio;
  canvas.height = h * pixelRatio;
  ctx.scale(pixelRatio, pixelRatio);
  const mask = document.createElement('canvas');
  // A transparent one-pixel border lets edge detection look in all four directions.
  mask.width = width + 2;
  mask.height = height + 2;
  const brush = mask.getContext('2d');
  if (!brush) return;
  brush.drawImage(logo, 1, 1, width, height);
  const pixels = brush.getImageData(0, 0, mask.width, mask.height).data;
  const filled = (x: number, y: number) => pixels[(y * mask.width + x) * 4 + 3] > 110;
  const left = logo.offsetLeft - width / 2 - 1;
  const top = logo.offsetTop - height / 2 - 1;
  const random = Math.random;
  const colors = ['#33cc33', '#ff6600', '#ffffff', '#ccdfff', '#ffe2bf'];
  const glows = colors.map((color) => {
    const light = document.createElement('canvas');
    light.width = light.height = 40;
    const c = light.getContext('2d')!;
    const g = c.createRadialGradient(20, 20, 0, 20, 20, 20);
    g.addColorStop(0, color);
    g.addColorStop(0.15, color + '88');
    g.addColorStop(0.45, color + '24');
    g.addColorStop(1, color + '00');
    c.fillStyle = g;
    c.fillRect(0, 0, 40, 40);
    return light;
  });
  function point(x: number, y: number, tint: number, edge = false, star = false) {
    const angle = random() * Math.PI * 2;
    const distance = 0.58 + random() * 0.65;
    return {
      x,
      y,
      dx: Math.cos(angle) * w * distance + w / 2 - x,
      dy: Math.sin(angle) * h * distance + h / 2 - y,
      drift: (random() - 0.5) * h * 0.48,
      side: Math.sign(x - w / 2) * (0.4 + random() * 0.85) * w,
      tint,
      radius:
        (star ? 0.25 + random() ** 3 * 1.1 : (edge ? 0.72 : 0.42) + random() ** 3 * 1.3) * (w < 600 ? 0.78 : 1),
      delay: random() * 650,
      phase: angle,
      speed: 0.001 + random() * 0.003,
      star,
      edge,
    };
  }
  const dots: ReturnType<typeof point>[] = [];
  const spacing = Math.max(2.5, height / 51);
  const edgeRate = Math.min(0.85, 158 / height);
  for (let y = 1; y <= height; y++) {
    for (let x = 1; x <= width; x++) {
      if (!filled(x, y)) continue;
      const edge = !filled(x - 1, y) || !filled(x + 1, y) || !filled(x, y - 1) || !filled(x, y + 1);
      if (random() < (edge ? edgeRate : 1 / (spacing * spacing))) {
        const pixel = (y * mask.width + x) * 4;
        const leaf = pixels[pixel] > pixels[pixel + 1];
        dots.push(point(left + x + random(), top + y + random(), leaf ? 1 : 0, edge));
      }
    }
  }
  for (let i = 0; i < Math.max(150, (w * h) / 2050); i++) {
    const tint = random() < 0.7 ? 2 : random() < 0.6 ? 3 : 4;
    dots.push(point(random() * w, random() * h, tint, false, true));
  }

  // Crossfade to the SVG at rest and back to particles when scrolling away.
  let lastOpacity = -1;
  return function draw(time: number, exit: number) {
    ctx.clearRect(0, 0, w, h);
    const opacity = Math.min(1, Math.max(0, (time - 1500) / 650)) * Math.max(0, 1 - exit * 4);
    if (lastOpacity !== opacity) {
      logo.style.setProperty('--logo-opacity', String(opacity));
      lastOpacity = opacity;
    }
    const movement = exit * exit * (3 - 2 * exit) * exit;
    ctx.globalCompositeOperation = 'lighter';
    for (const p of dots) {
      if (!p.star && opacity === 1) continue;
      const travel = p.star ? 0 : 1 - Math.min(1, Math.max(0, (time - p.delay) / 1700));
      if (travel === 1) continue;
      const shimmer = Math.sin(p.phase + time * p.speed);
      const shift = travel ** 3;
      const x = p.x + shift * p.dx + (p.star ? shimmer * 2 : p.side * movement);
      const y = p.y + shift * p.dy + (p.star ? 0 : p.drift * movement + (p.edge ? 0 : shimmer));
      if (x < 0 || x >= w || y < 0 || y >= h) continue;
      ctx.globalAlpha = (1 - shift) * (0.68 + 0.3 * shimmer) * (p.edge ? 1 : 0.85) * (p.star ? 1 : 1 - opacity);
      const r = p.radius;
      if (r > 1.22) {
        const halo = r * 5.4;
        ctx.drawImage(glows[p.tint], x - halo, y - halo, 2 * halo, 2 * halo);
      }
      ctx.fillStyle = colors[p.tint];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };
}
