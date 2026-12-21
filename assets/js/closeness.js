(() => {
  const demo = document.getElementById('closeness-demo');
  if (!demo) return;

  // Nexus, Thm. 2.1: K = 2, curvature a = 16, C_train = 1.
  // In coordinates centered at the trained model, use RMS offsets
  // rather than a single random draw of the three task minimizers.
  const tasks = [
    { offset: -Math.sqrt(1 / 2), color: '#db8212' },
    { offset:  Math.sqrt(1 / 2), color: '#df4843' },
    { offset:  Math.sqrt(3 / 2), color: '#215bcd' }
  ];
  const width = 500;
  const unit = 220;
  const x = value => 260 + unit * value;
  const y = loss => 228 - 52 * loss;
  // Exact quadratic Bézier for 8x². All three copies move by translation.
  const parabola = `M${x(-1)} ${y(8)} Q${x(0)} ${y(-8)} ${x(1)} ${y(8)}`;

  const widget = document.createElement('div');
  widget.className = 'closeness-widget';
  widget.innerHTML = `
    <div class="closeness-header">
      <span><strong>Drag any curve</strong> to move all three minima closer together or farther apart.</span>
      <button type="button">Reset</button>
    </div>
    <div class="closeness-values">
      <span>Intrinsic loss<b class="intrinsic"></b></span>
      <span>Pretraining loss<b class="pretraining"></b></span>
      <span>Expected downstream loss<b class="downstream"></b></span>
    </div>
    <div class="closeness-key">
      <span><i class="training-tasks"></i>Pretraining tasks</span>
      <span><i></i>Unseen task</span>
    </div>
    <svg viewBox="0 0 ${width} 262" role="img" aria-label="The green dot marks pretraining loss at x = 0. The star marks expected downstream loss at the same model. The circles mark the three task minima.">
      <defs>
        <clipPath id="closeness-clip"><rect x="${x(-1)}" y="${y(4)}" width="${2 * unit}" height="218"/></clipPath>
      </defs>
      <g fill="#586679" font-size="14">
        ${[0, 1, 2, 3, 4].map(t => `
          <path d="M${x(-1)} ${y(t)}H${x(1)}" stroke="#e4e9f0"/>
          <text x="29" y="${y(t) + 5}" text-anchor="end">${t}</text>`).join('')}
        ${[-1, -0.5, 0, 0.5, 1].map(t => `
          <text x="${x(t)}" y="254" text-anchor="middle">${t}</text>`).join('')}
        <text x="492" y="254" font-style="italic">x</text>
      </g>
      <g fill="none" clip-path="url(#closeness-clip)">
        <path d="M${x(0)} ${y(4)}V${y(0)}" stroke="#8593a6" stroke-dasharray="4 3"/>
        <path d="M${x(-1)} ${y(1)}H${x(1)}" stroke="#198060" stroke-dasharray="4 3"/>
        <path class="loss-guide" d="M${x(-1)} 0H${x(1)}" stroke="#d72e35" stroke-dasharray="3 4"/>
        ${tasks.map(({ color }, index) => `
          <g class="task-curve" stroke="${color}">
            <path d="${parabola}" stroke-width="2.5" ${index < 2 ? 'stroke-dasharray="6 4"' : ''}/>
            <path d="${parabola}" stroke="transparent" stroke-width="24"/>
            <circle cx="${x(0)}" cy="${y(0)}" r="5" fill="white" stroke-width="2.5"/>
          </g>`).join('')}
      </g>
      <g pointer-events="none" stroke="white" stroke-width="1.3">
        <circle cx="${x(0)}" cy="${y(1)}" r="5.5" fill="#198060"/>
        <path class="loss-star" d="M0 -11L3 -3.5 11 -3 4.5 1.5 6.5 9 0 5 -6.5 9 -4.5 1.5 -11 -3 -3 -3.5Z"
          fill="#d72e35" stroke-linejoin="round"/>
      </g>
    </svg>
    <div class="closeness-control">
      <input type="range" min="0" max="0.5" step="0.001" value="0.4" aria-label="Spread of task minima, σ">
      <span>Closer</span>
      <b class="spread"></b>
      <span>Farther apart</span>
    </div>
    <div class="closeness-source">Values computed from <a href="https://arxiv.org/pdf/2604.09258#page=4">Theorem 2.1 in Nexus</a>.</div>`;

  const svg = widget.querySelector('svg');
  const slider = widget.querySelector('input');
  const spread = widget.querySelector('.spread');
  const curves = widget.querySelectorAll('.task-curve');
  const star = widget.querySelector('.loss-star');
  const guide = widget.querySelector('.loss-guide');
  const intrinsic = widget.querySelector('.intrinsic');
  const pretraining = widget.querySelector('.pretraining');
  const downstream = widget.querySelector('.downstream');

  function update() {
    const sigma = slider.valueAsNumber;
    const centers = tasks.map(task => task.offset * sigma);
    const floor = 1 - 4 * sigma ** 2;
    const atModel = centers.map(center => floor + 8 * center ** 2);
    curves.forEach((curve, index) => {
      curve.setAttribute('transform', `translate(${unit * centers[index]} ${y(floor) - y(0)})`);
    });
    star.setAttribute('transform', `translate(${x(0)} ${y(atModel[2])})`);
    guide.setAttribute('transform', `translate(0 ${y(atModel[2])})`);
    spread.textContent = 'σ = ' + sigma.toFixed(3);
    intrinsic.textContent = floor.toFixed(2);
    pretraining.textContent = ((atModel[0] + atModel[1]) / 2).toFixed(2);
    downstream.textContent = atModel[2].toFixed(2);
    slider.setAttribute('aria-valuetext',
      `Spread ${sigma}, intrinsic loss ${intrinsic.textContent}, pretraining loss ${pretraining.textContent}, expected downstream loss ${downstream.textContent}`);
  }

  curves.forEach((curve, index) => {
    curve.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      const start = slider.valueAsNumber;
      const scale = width / svg.getBoundingClientRect().width / unit / tasks[index].offset;
      curve.setPointerCapture(event.pointerId);
      curve.onpointermove = move => {
        if (move.pointerId !== event.pointerId) return;
        slider.value = start + (move.clientX - event.clientX) * scale;
        update();
      };
    });
    curve.onlostpointercapture = () => { curve.onpointermove = null; };
  });
  slider.addEventListener('input', update);
  widget.querySelector('button').addEventListener('click', () => {
    slider.value = slider.defaultValue;
    update();
  });
  update();
  demo.appendChild(widget);
  demo.classList.add('is-interactive');
})();
