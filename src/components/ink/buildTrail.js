const clamp = n => Math.max(0, Math.min(1, n));
const mix = (a, b, t) => a + (b - a) * t;
const point = (x, y) => ({ x, y });
const coords = p => `${p.x} ${p.y}`;

function bounds(node) {
  const rect = node.getBoundingClientRect();
  return { left: rect.left, top: rect.top + scrollY, width: rect.width, height: rect.height, bottom: rect.bottom + scrollY };
}

function measureWord(svg) {
  const { left, width, top, height } = bounds(svg);
  const em = height / .87;
  return {
    svg, left, width, top, em,
    baseline: top + .66 * em,
    underline: top + .91 * em,
  };
}

// Every stroke uses its own SVG coordinates. Measure once at layout time so the
// mask, page-length line and nib all use the same point at any scroll position.
function stroke(path) {
  const length = path.getTotalLength();
  const matrix = path.getScreenCTM();
  const y = scrollY;
  const at = fraction => {
    const p = path.getPointAtLength(length * fraction).matrixTransform(matrix);
    return point(p.x, p.y + y);
  };
  return { path, at, length: length * matrix.a };
}

export function buildTrail(container) {
  container.replaceChildren();
  const steps = [];
  const words = [];
  const cards = [];
  const charms = [];
  const height = innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  const finish = pageHeight - height;
  const width = document.documentElement.clientWidth;
  const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const seal = document.querySelector('.wax');
  const stamp = bounds(seal);
  let last;
  let time = -1; // Negative time is the opening signature. Positive time is scroll Y in pixels.

  function append(item, end) {
    end = Math.max(time + .0001, end);
    steps.push({ ...item, start: time, end });
    last = item.at(1);
    time = end;
  }

  function lift(from, to) {
    return {
      length: Math.hypot(to.x - from.x, to.y - from.y) * .66,
      at: t => point(mix(from.x, to.x, t), mix(from.y, to.y, t) - 5 * Math.sin(t * Math.PI)),
    };
  }

  function write(word, end) {
    const parts = [];
    let previous = last;
    for (const node of word.svg.querySelectorAll('mask path')) {
      const item = stroke(node);
      if (previous) parts.push(lift(previous, item.at(0)));
      parts.push(item);
      previous = item.at(1);
    }
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    const duration = end - time;
    words.push({ svg: word.svg, start: time, end });
    for (const part of parts) append(part, time + part.length / total * duration);
  }

  function line(d, end, width = 1.6) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M' + coords(last) + d);
    path.setAttribute('pathLength', '1');
    path.setAttribute('stroke-width', width);
    container.append(path);
    append(stroke(path), end);
  }

  const lines = document.querySelectorAll('.hero-name-line');
  const name = measureWord(lines[lines.length - 1].querySelector('svg') ?? lines[lines.length - 1]);
  for (const node of lines) {
    const svg = node.querySelector('svg');
    if (svg) write(measureWord(svg), node === lines[0] ? -.74 : -.14);
  }
  const x = name.left + name.width;
  const y = name.underline;
  append(lift(last ?? point(x, y), point(x - name.width * .4, y + name.em * .12)), -.09);
  line(` Q${x - name.width * .19} ${y - name.em * .05} ${x} ${y}`, 0, name.em * .026);

  const hero = bounds(document.querySelector('.hero'));
  const panels = [...document.querySelectorAll('.ink-section')];
  panels.forEach((panel, index) => {
    const svg = panel.querySelector('.ink-word svg');
    if (!svg) return;
    const word = measureWord(svg);
    const box = bounds(panel);
    const margin = Math.max(11, box.left * .55);
    const joins = { F: .21, G: .09, W: .04, P: .1, A: -.055, L: .02 };
    const initial = svg.querySelector('text').textContent[0];
    const entry = point(word.left + (joins[initial] ?? 0) * word.em, word.baseline - word.em * .065);
    // By the navigation landing position the shaft should be clear of the title.
    const written = Math.min(entry.y - height * .45, box.top - header - height * .1, finish - height * .21);
    const arrival = Math.max(time + 1, Math.min(entry.y - height * .78, written - height * .23));
    // Tie the turns to their actual page coordinates. A fixed fraction of
    // the gap lets long cards push the pen below a short landscape viewport.
    const approach = Math.max(mix(time, arrival, .45), Math.min(arrival - 32, box.top - height * .76));
    const visual = panel.querySelector('.project-pop');
    if (visual) cards.push({ visual, start: arrival, exit: box.bottom - height * .32 });

    if (index === 0) {
      // Keep the curve beside the portrait and the controls underneath it.
      const stacked = width <= 760 && height > 500;
      const lane = stacked ? width - Math.max(20, margin) : x + (width - x) * .09;
      const loop = stacked ? lane - 64 : Math.max(lane, width * .68);
      const turn = hero.bottom + 18;
      line(` C${lane} ${y} ${lane} ${y + 40} ${lane} ${(y + turn) / 2}`, arrival * .34);
      line(` C${Math.min(lane, loop + 95)} ${turn + 60} ${loop - 160} ${turn - 35} ${loop - 46} ${turn - 32}
        S${loop - 18} ${turn + 70} ${loop * .57} ${turn + 44}
        S${margin} ${turn + 6} ${margin} ${box.top}`, approach);
    } else if (panel.id === 'playground') {
      const rope = bounds(document.querySelector('.skill-string'));
      const start = time;
      const gap = arrival - start;
      const mid = rope.top + 22;
      const items = document.querySelectorAll('.skill-string span');
      const first = Math.max(start + gap * .42, mid + 10 - height * .76);
      const crossing = Math.min(gap * .23, height * .24, (approach - first) * .5);
      items.forEach((tab, i) => {
        const u = (i + .5) / items.length;
        const px = rope.left + u * rope.width;
        const py = mid + Math.sin(u * Math.PI) * 25;
        tab.style.left = (u * 100) + '%';
        tab.style.top = (py - rope.top) + 'px';
        const d = i === 0 ? ` C${margin} ${mid} ${margin} ${mid} ${px} ${py}`
          : ` C${mix(last.x, px, .45)} ${last.y} ${mix(last.x, px, .55)} ${py} ${px} ${py}`;
        line(d, first + crossing * i / Math.max(items.length - 1, 1));
        charms.push({ tab, at: time });
      });
      line(` C${width - margin} ${last.y} ${width - margin} ${box.top - 24} ${width * .72} ${box.top - 30}
        S${margin} ${box.top - 78} ${margin} ${box.top}`, approach);
    } else {
      const turn = box.top - 68;
      const loop = Math.min(170, box.width * .28);
      const bob = margin * .58;
      const startLoop = Math.max(mix(time, approach, .45), approach - 100);
      line(` C${margin - bob} ${mix(last.y, turn, .35)} ${margin + bob} ${turn - 110} ${margin} ${turn - 24}`, startLoop);
      line(` C${margin - 12} ${turn + 48} ${margin + loop} ${turn + 26} ${margin + loop} ${turn - 12}
        S${margin} ${turn - 32} ${margin} ${box.top}`, approach);
    }
    line(` C${margin} ${entry.y} ${margin + 16} ${entry.y + 10} ${coords(entry)}`, arrival);
    write(word, written);

    const right = word.left + word.width;
    const base = word.underline;
    if (panel.id === 'contact') {
      const cx = stamp.left + stamp.width / 2;
      const cy = stamp.top + stamp.height / 2;
      const radius = seal.offsetWidth * .42;
      const outside = box.left + box.width - 20;
      const tail = stamp.left < right
        ? ` C${outside} ${base + 7} ${outside} ${base + 7} ${outside} ${(base + cy) / 2}
            S${cx + radius + 40} ${cy} ${cx + radius} ${cy}`
        : ` C${right + 55} ${base + 37} ${cx - radius - 65} ${cy - 16} ${cx - radius} ${cy}`;
      line(` C${right + 52} ${base + 6} ${right - 24} ${base} ${word.left + 12} ${base + 5}
        C${word.left - 40} ${base + 8} ${right} ${base - 12} ${right + 8} ${base + 7}${tail}`, finish - 8);
    } else {
      const offset = Math.min(32, word.em * .36);
      line(` C${right + offset} ${word.baseline - 10} ${right + offset} ${base + 6} ${right - 15} ${base}
        S${margin} ${base - 8} ${margin} ${base + 44}`, time + Math.min(height * .15, 130));
    }
  });

  function sample(position) {
    const step = steps.find(s => s.end >= position) ?? steps.at(-1);
    return step.at(clamp((position - step.start) / (step.end - step.start)));
  }

  // Sample the grip across stroke boundaries. Only the tilt is averaged, so
  // the nib still meets the exact dash endpoint on every frame in either direction.
  function pose(position) {
    const distance = position < 0 ? position * 1200 : position;
    const nearby = d => sample(d < 0 ? d / 1200 : d);
    const before = nearby(distance - 18);
    const after = nearby(distance + 18);
    const dx = after.x - before.x;
    const dy = after.y - before.y;
    const length = Math.max(30, Math.hypot(dx, dy));
    return { ...sample(position), dx: dx / length, dy: dy / length };
  }

  return {
    width,
    seek(position, scroll) {
      // The mobile address bar can change the scroll limit without moving any
      // content. Adapt just the last stretch so the seal still lands at the end.
      const limit = pageHeight - innerHeight;
      const tail = Math.min(height * .65, finish);
      if (limit !== finish && position > finish - tail) {
        position = finish - tail + (position - finish + tail) * tail / Math.max(1, limit - finish + tail);
      }
      const tip = position < time ? pose(position) : null;
      for (const step of steps) {
        if (!step.path) continue;
        const value = clamp((position - step.start) / (step.end - step.start));
        if (value === step.progress) continue;
        step.progress = value;
        step.path.style.strokeDashoffset = 1 - value;
        step.path.style.visibility = value ? 'visible' : 'hidden';
      }
      for (const word of words) {
        const state = position < word.start ? 'waiting' : position < word.end ? 'drawing' : 'done';
        if (word.svg.dataset.ink !== state) word.svg.dataset.ink = state;
      }
      for (const { visual, start, exit } of cards) {
        visual.classList.toggle('in-frame', position === Infinity || (scroll >= start && scroll < exit));
      }
      for (const { tab, at } of charms) tab.classList.toggle('attached', position >= at);
      seal.classList.toggle('sealed', position >= time);
      return tip;
    },
  };
}
