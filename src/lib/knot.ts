const { sin, cos, PI, hypot } = Math;
const tau = PI * 2;
type Point = [number, number, number];

function center(t: number, model: number): Point {
    if (model === 0) return [sin(t) + 2*sin(2*t), cos(t) - 2*cos(2*t), -sin(3*t)];
    const r = 2.2 + cos((model === 1 ? 2 : 5)*t);
    const a = (model === 1 ? 3 : 2)*t;
    return [r*cos(a), r*sin(a), sin((model === 1 ? 4 : 5)*t)];
}

// Sweep a circle along the curve in the plane normal to its tangent.
function mesh(model: number) {
    const rows = [156, 200, 210][model];
    const radius = [.79, .46, .51][model];
    return Array.from({length: rows}, (_, i) => {
        const t = tau*i/rows;
        const c = center(t, model);
        const d = center(t + .0001, model).map((v,j) => v-c[j]);
        const [x,y,z] = d.map(v => v/hypot(...d));
        const h = hypot(x,y);
        return Array.from({length: 36}, (_, j): Point => {
            const u = radius*cos(tau*j/36), v = radius*sin(tau*j/36);
            return [c[0] - (y*u+x*z*v)/h, c[1] + (x*u-y*z*v)/h, c[2]+h*v];
        });
    });
}

const models = [0,1,2].map(mesh);

export function drawKnot(canvas: HTMLCanvasElement, model: number, yaw: number, pitch: number) {
    const ctx = canvas.getContext("2d")!;
    const points = models[model].map(row => row.map(([x,y,z]): Point => {
        const depth = z*cos(yaw)-x*sin(yaw);
        return [x*cos(yaw)+z*sin(yaw), y*cos(pitch)-depth*sin(pitch), depth*cos(pitch)+y*sin(pitch)];
    }));
    const faces = points.flatMap((row,i) => {
        const next = points[(i+1)%points.length];
        return row.map((a,j) => {
            const k = (j+1)%row.length;
            const b = next[j], c = next[k], d = row[k];
            return {a,b,c,d, depth:a[2]+b[2]+c[2]+d[2]};
        });
    });
    faces.sort((a,b) => a.depth-b.depth);
    ctx.clearRect(0,0,1200,900);
    ctx.save();
    // Keep the silhouette within the plot even when turned on its side.
    const vertical = points.flat().map(([x,y]) => y*cos(.25) - x*sin(.25));
    const top = Math.min(...vertical), bottom = Math.max(...vertical);
    const scale = Math.min(model === 0 ? 119 : 109, 850/(bottom-top));
    ctx.translate(600, 450 - scale*(top+bottom)/2);
    ctx.rotate(-.25);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#faf9f5";
    ctx.strokeStyle = "#244eff";
    ctx.lineWidth = 2.25/scale;
    ctx.lineJoin = "round";
    for (const {a,b,c,d} of faces) {
        ctx.beginPath();
        ctx.moveTo(a[0],a[1]);
        ctx.lineTo(b[0],b[1]);
        ctx.lineTo(c[0],c[1]);
        ctx.lineTo(d[0],d[1]);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    ctx.restore();
}
