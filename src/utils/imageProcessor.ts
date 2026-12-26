export async function processShoeImageDataUrl(
  rawDataUrl: string,
  removeWhiteBg = true
): Promise<string> {
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = rawDataUrl;
  });

  const maxDim = 960;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));

  const workCanvas = document.createElement('canvas');
  workCanvas.width = w;
  workCanvas.height = h;
  const wctx = workCanvas.getContext('2d');
  if (!wctx) return rawDataUrl;

  wctx.drawImage(img, 0, 0, w, h);

  if (removeWhiteBg) {
    const imgData = wctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const visited = new Uint8Array(w * h);
    const queue: number[] = [];

    const isStudioWhite = (idx4: number) => {
      const a = data[idx4 + 3];
      if (a === 0) return true;
      const r = data[idx4];
      const g = data[idx4 + 1];
      const b = data[idx4 + 2];
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      return minC >= 240 && maxC - minC <= 16;
    };

    const push = (x: number, y: number) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      visited[idx] = 1;
      if (isStudioWhite(idx * 4)) {
        queue.push(x, y);
      }
    };

    for (let x = 0; x < w; x++) {
      push(x, 0);
      push(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      push(0, y);
      push(w - 1, y);
    }

    let head = 0;
    while (head < queue.length) {
      const cx = queue[head++];
      const cy = queue[head++];
      data[(cy * w + cx) * 4 + 3] = 0;

      if (cx > 0) push(cx - 1, cy);
      if (cx < w - 1) push(cx + 1, cy);
      if (cy > 0) push(cx, cy - 1);
      if (cy < h - 1) push(cx, cy + 1);
    }

    wctx.putImageData(imgData, 0, 0);
  }

  // Find non-transparent bounding box and center into 900x675
  const finalData = wctx.getImageData(0, 0, w, h).data;
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (finalData[(y * w + x) * 4 + 3] > 10) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const outCanvas = document.createElement('canvas');
  outCanvas.width = 900;
  outCanvas.height = 675;
  const octx = outCanvas.getContext('2d');
  if (!octx) return rawDataUrl;

  if (maxX > minX && maxY > minY) {
    const cropW = maxX - minX + 1;
    const cropH = maxY - minY + 1;
    const pad = 48;
    const fitScale = Math.min(
      (outCanvas.width - pad * 2) / cropW,
      (outCanvas.height - pad * 2) / cropH
    );
    const drawW = cropW * fitScale;
    const drawH = cropH * fitScale;
    octx.drawImage(
      workCanvas,
      minX,
      minY,
      cropW,
      cropH,
      (outCanvas.width - drawW) / 2,
      (outCanvas.height - drawH) / 2,
      drawW,
      drawH
    );
  } else {
    octx.drawImage(workCanvas, 0, 0, outCanvas.width, outCanvas.height);
  }

  return outCanvas.toDataURL('image/png');
}
