export type MeshMetrics = {
  triangles: number;
  /** Bounding box size in file units. */
  size: [number, number, number];
  /** Volume in file units³ (absolute). */
  volume: number;
  /** Surface area in file units². */
  area: number;
  /** True when the mesh looks open or inverted, so the volume is unreliable. */
  suspect: boolean;
};

/** Parse a binary or ASCII STL and measure it. Runs entirely in the browser. */
export function analyzeStl(buf: ArrayBuffer): MeshMetrics {
  const tris = readTriangles(buf);
  if (tris.length === 0) throw new Error("No triangles found. Is this a valid STL file?");
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  let vol = 0;
  let area = 0;
  const n = tris.length / 9;
  for (let i = 0; i < tris.length; i += 9) {
    const ax = tris[i], ay = tris[i + 1], az = tris[i + 2];
    const bx = tris[i + 3], by = tris[i + 4], bz = tris[i + 5];
    const cx = tris[i + 6], cy = tris[i + 7], cz = tris[i + 8];
    for (let k = 0; k < 9; k += 3) {
      for (let d = 0; d < 3; d++) {
        const v = tris[i + k + d];
        if (v < min[d]) min[d] = v;
        if (v > max[d]) max[d] = v;
      }
    }
    vol += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6;
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const vx = cx - ax, vy = cy - ay, vz = cz - az;
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    area += 0.5 * Math.sqrt(nx * nx + ny * ny + nz * nz);
  }
  const size: [number, number, number] = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
  const boxVol = size[0] * size[1] * size[2];
  const absVol = Math.abs(vol);
  const suspect = !isFinite(absVol) || absVol < boxVol * 1e-4 || absVol > boxVol * 1.001;
  return { triangles: n, size, volume: absVol, area, suspect };
}

function readTriangles(buf: ArrayBuffer): Float32Array {
  if (buf.byteLength >= 84) {
    const dv = new DataView(buf);
    const count = dv.getUint32(80, true);
    if (84 + count * 50 === buf.byteLength) {
      const out = new Float32Array(count * 9);
      let o = 84;
      for (let t = 0; t < count; t++) {
        o += 12; // skip normal
        for (let k = 0; k < 9; k++) {
          out[t * 9 + k] = dv.getFloat32(o, true);
          o += 4;
        }
        o += 2; // attribute bytes
      }
      return out;
    }
  }
  // ASCII fallback
  const text = new TextDecoder().decode(buf);
  const nums: number[] = [];
  const re = /vertex\s+([-+0-9.eE]+)\s+([-+0-9.eE]+)\s+([-+0-9.eE]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) nums.push(parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]));
  const usable = nums.length - (nums.length % 9);
  return Float32Array.from(nums.slice(0, usable));
}
