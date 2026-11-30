import { useEffect, useRef } from "react";

interface PlainBgPhotoProps {
  src: string;
  alt: string;
  className?: string;
  /** Hex colour to fill the background with, e.g. "#0B2A4A" */
  bgColor?: string;
  /**
   * How similar a pixel must be to the seed colour (Euclidean RGB distance)
   * to be considered background. 0 = exact match, 255 = everything.
   */
  tolerance?: number;
}

function colorDist(
  r1: number, g1: number, b1: number,
  r2: number, g2: number, b2: number
): number {
  const dr = r1 - r2, dg = g1 - g2, db = b1 - b2;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

function hexToRgb(hex: string): [number, number, number] {
  const v = parseInt(hex.replace("#", ""), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

/**
 * Renders a photo on a <canvas>, replacing the background with a solid colour
 * using an iterative flood-fill seeded from strategic edge points.
 * Works entirely in the browser — no server or external tool required.
 */
export function PlainBgPhoto({
  src,
  alt,
  className = "",
  bgColor = "#0B2A4A",
  tolerance = 52,
}: PlainBgPhotoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const img = new Image();

    img.onload = () => {
      const W = img.naturalWidth;
      const H = img.naturalHeight;
      canvas.width = W;
      canvas.height = H;

      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, W, H);
      const d = imageData.data;
      const [tr, tg, tb] = hexToRgb(bgColor);

      // visited[i] = 1 once pixel i has been processed
      const visited = new Uint8Array(W * H);

      // Iterative BFS flood fill starting from a single seed pixel
      const fill = (startIdx: number, refR: number, refG: number, refB: number) => {
        const stack: number[] = [startIdx];
        while (stack.length > 0) {
          const pos = stack.pop()!;
          if (pos < 0 || pos >= W * H || visited[pos]) continue;
          visited[pos] = 1;
          const p = pos * 4;
          const cr = d[p], cg = d[p + 1], cb = d[p + 2];
          if (colorDist(cr, cg, cb, refR, refG, refB) > tolerance) continue;
          // Replace with target colour
          d[p] = tr; d[p + 1] = tg; d[p + 2] = tb; d[p + 3] = 255;
          const x = pos % W;
          const y = Math.floor(pos / W);
          if (x > 0)     stack.push(pos - 1);
          if (x < W - 1) stack.push(pos + 1);
          if (y > 0)     stack.push(pos - W);
          if (y < H - 1) stack.push(pos + W);
        }
      };

      // Seed points: corners + mid-points along every edge
      // Spread them densely so varying background shades are all caught
      const seedCoords: [number, number][] = [];

      // Top & bottom edges — sample every 5% of width
      for (let f = 0; f <= 20; f++) {
        const x = Math.round((f / 20) * (W - 1));
        seedCoords.push([x, 0]);
        seedCoords.push([x, H - 1]);
      }
      // Left & right edges — sample every 5% of height
      for (let f = 0; f <= 20; f++) {
        const y = Math.round((f / 20) * (H - 1));
        seedCoords.push([0, y]);
        seedCoords.push([W - 1, y]);
      }

      seedCoords.forEach(([sx, sy]) => {
        const idx = sy * W + sx;
        if (visited[idx]) return;
        const pi = idx * 4;
        const sr = d[pi], sg = d[pi + 1], sb = d[pi + 2];
        // Skip pixels that are already the target colour or very dark
        // (dark = likely part of the subject or gate ironwork, not background)
        const lum = 0.299 * sr + 0.587 * sg + 0.114 * sb;
        if (lum < 55) return;
        fill(idx, sr, sg, sb);
      });

      ctx.putImageData(imageData, 0, 0);
    };

    img.src = src;
  }, [src, bgColor, tolerance]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={alt}
      role="img"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
    />
  );
}
