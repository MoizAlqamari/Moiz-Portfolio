export interface Point {
  x: number;
  y: number;
}

/**
 * Calculates a smooth SVG Bezier path string through an array of Points.
 * Uses a tension parameter to determine how tightly the curve fits the points.
 */
export function getCurvePath(points: Point[], tension: number = 0.2): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  
  let d = `M ${points[0].x} ${points[0].y}`;
  
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    
    // Calculate control point 1
    const prev = points[i - 1] || curr;
    const cp1x = curr.x + (next.x - prev.x) * tension;
    const cp1y = curr.y + (next.y - prev.y) * tension;
    
    // Calculate control point 2
    const nextNext = points[i + 2] || next;
    const cp2x = next.x - (nextNext.x - curr.x) * tension;
    const cp2y = next.y - (nextNext.y - curr.y) * tension;
    
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
  }
  
  return d;
}

/**
 * Linear interpolation (lerp) helper.
 */
export function lerp(start: number, end: number, amt: number): number {
  return (1 - amt) * start + amt * end;
}

/**
 * Generates a simple pseudo-random noise value for wiggling, based on time.
 */
export function simpleNoise(time: number, speed: number, amplitude: number): number {
  return Math.sin(time * speed) * Math.cos(time * speed * 0.7) * amplitude;
}
