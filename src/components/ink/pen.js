// The pen's local X axis runs from the tip to the finial. Project circular
// cross-sections onto the paper, keeping (0,0,0) exactly on the ink path.
const gold = ['#68411e', '#c48838', '#fada86', '#fff6cf', '#edbc62', '#8c511d', '#fce8a9', '#b77726', '#694018'];
const lacquer = ['#041114', '#14383a', '#2a5352', '#729793', '#14363a', '#082125', '#020a10', '#051618', '#395253'];
const ebonite = ['#041014', '#0d1c22', '#30393c', '#626e70', '#192529', '#02080c', '#040a0d', '#0e1b1e', '#233536'];
const stops = [0, .085, .17, .24, .31, .49, .72, .92, 1];

export function penRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const resolution = 2;
  canvas.width = 374 * resolution;
  canvas.height = 60 * resolution;
  ctx.setTransform(resolution, 0, 0, resolution, 5 * resolution, 30 * resolution);

  let previous;
  return function render(angle, roll) {
    const pose = [angle.toFixed(2), roll.toFixed(2)].join('/');
    if (previous === pose) return;
    previous = pose;
    ctx.clearRect(-5, -30, 374, 60);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const project = (x, y, z = 0) => [
      x * cos - (z * Math.cos(roll) - y * Math.sin(roll)) * sin,
      y * Math.cos(roll) + z * Math.sin(roll),
    ];

    function polish(radius, colors, offset = 0) {
      const gradient = ctx.createLinearGradient(0, offset - radius, 0, offset + radius);
      colors.forEach((color, i) => gradient.addColorStop(stops[i], color));
      return gradient;
    }

    function barrel(start, end, r1, r2, finish) {
      ctx.beginPath();
      ctx.ellipse(start * cos, 0, r1 * sin, r1, 0, -Math.PI / 2, Math.PI / 2);
      ctx.ellipse(end * cos, 0, r2 * sin, r2, 0, Math.PI / 2, -Math.PI / 2, true);
      ctx.closePath();
      ctx.fillStyle = polish((r1 + r2) / 2, finish);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(end * cos, 0, r2 * sin, r2, 0, 0, 2 * Math.PI);
      ctx.fillStyle = polish(r2, finish);
      ctx.fill();
    }

    // Profile of the grip, resin barrel, gold trim and rounded cap.
    const stations = [
      [48, 12, ebonite], [52, 13, gold], [55, 13, ebonite], [65, 11.5, ebonite],
      [91, 13, ebonite], [95, 14, gold], [97, 14, lacquer], [100, 14, gold],
      [103, 14, lacquer], [125, 15, lacquer], [234, 14, lacquer],
      [236, 17, gold], [240, 17, lacquer], [244, 17, gold], [253, 17, lacquer],
      [325, 16, lacquer], [338, 15, lacquer], [341, 15, gold], [345, 15, lacquer],
      [351, 13, lacquer], [356, 9, lacquer], [358, 3, gold],
    ];
    let x = 42, radius = 10;
    for (const [next, r, finish] of stations) {
      barrel(x, next, radius, r, finish);
      x = next;
      radius = r;
    }

    // A raised gold pocket clip rolls around the barrel with the grip.
    const [, cy] = project(0, -6, 18);
    ctx.beginPath();
    ctx.moveTo(...project(344, -9, 13));
    ctx.bezierCurveTo(...project(337, -12, 21), ...project(281, -10, 20), ...project(268, -11, 18));
    ctx.bezierCurveTo(...project(258, -10, 19), ...project(259, -1, 20), ...project(270, -4, 18));
    ctx.lineTo(...project(343, -3, 14));
    ctx.closePath();
    ctx.fillStyle = polish(5, gold, cy - 1);
    ctx.shadowColor = '#000a';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 4;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Curved nib with two shoulders, an engraved border, slit and breather hole.
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (const side of [-1, 1]) {
      ctx.bezierCurveTo(...project(11, 2 * side, 2), ...project(22, 6 * side, 4), ...project(30, 12 * side, 3));
      ctx.lineTo(...project(51, 8 * side, 9));
      ctx.lineTo(...project(51, 0, 11));
      ctx.lineTo(0, 0);
    }
    ctx.fillStyle = polish(12, gold);
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = '#593c1c';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(...project(25, 0, 7));
    for (const side of [-1, 1]) {
      ctx.moveTo(...project(17, 2 * side, 4));
      ctx.quadraticCurveTo(...project(41, 15 * side, 9), ...project(39, 3 * side, 10));
      ctx.lineTo(...project(34, 0, 10));
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(...project(25, 0, 7), 2.1, 0, 2 * Math.PI);
    ctx.fillStyle = '#101b1e';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 1.65, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffedba';
    ctx.fill();
  };
}
