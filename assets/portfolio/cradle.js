(function(){
  var svg = document.getElementById('cradle-svg');
  var NS = 'http://www.w3.org/2000/svg';
  var n = 6;
  var r = 9;
  var d = r * 2;
  var pivotY = 10;
  var length = 70;
  var cx = 110;
  var pivots = [];
  for (var i = 0; i < n; i++){
    pivots.push(cx - (n/2)*d + d/2 + i*d);
  }

  var theta = new Array(n).fill(0);
  var lines = [], balls = [];
  for (var i = 0; i < n; i++){
    var line = document.createElementNS(NS,'line');
    line.setAttribute('stroke', '#c9c2ac');
    line.setAttribute('stroke-width', '2');
    svg.appendChild(line);
    lines.push(line);
  }
  for (var i = 0; i < n; i++){
    var c = document.createElementNS(NS,'circle');
    c.setAttribute('r', r);
    c.setAttribute('fill', '#22304d');
    c.classList.add('ball');
    c.dataset.idx = i;
    svg.appendChild(c);
    balls.push(c);
  }

  var maxAngle = 42 * Math.PI / 180;
  var gravity = 1900;
  var damping = 0.18;
  var restitution = 0.82;
  var stopThreshold = 0.14;

  var activeEnd = 0;
  theta[activeEnd] = -26 * Math.PI / 180;
  var omega = 0;
  var running = true;
  var dragging = false;
  var lastTime = null;
  var grabbedEnd = null;
  var moved = 0;
  var lastTheta = theta[activeEnd];

  function render(){
    for (var i = 0; i < n; i++){
      var x = pivots[i] + length * Math.sin(theta[i]);
      var y = pivotY + length * Math.cos(theta[i]);
      lines[i].setAttribute('x1', pivots[i]);
      lines[i].setAttribute('y1', pivotY);
      lines[i].setAttribute('x2', x);
      lines[i].setAttribute('y2', y);
      balls[i].setAttribute('cx', x);
      balls[i].setAttribute('cy', y);
    }
  }

  function clampForEnd(end, a){
    if (end === 0) return Math.max(-maxAngle, Math.min(0, a));
    return Math.min(maxAngle, Math.max(0, a));
  }

  function step(now){
    if (!lastTime) lastTime = now;
    var dt = Math.min((now - lastTime) / 1000, 0.032);
    lastTime = now;

    if (!dragging){
      var a = -(gravity/length) * Math.sin(theta[activeEnd]) - damping * omega;
      omega += a * dt;
      var next = theta[activeEnd] + omega * dt;

      var collided = (activeEnd === 0 && next >= 0) || (activeEnd === (n-1) && next <= 0);

      if (collided){
        theta[activeEnd] = 0;
        var transferred = Math.abs(omega) * restitution;
        var otherEnd = activeEnd === 0 ? (n-1) : 0;
        theta[otherEnd] = 0;
        activeEnd = otherEnd;
        omega = otherEnd === 0 ? -transferred : transferred;

        if (transferred < stopThreshold){
          omega = 0;
          theta[0] = 0;
          theta[n-1] = 0;
          running = false;
          render();
          return;
        }
      } else {
        theta[activeEnd] = clampForEnd(activeEnd, next);
      }
    }

    render();
    requestAnimationFrame(step);
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    theta.fill(0);
    running=false;
  }
  render();
  if (running) requestAnimationFrame(step);

  function wake(){
    if (!running){
      running = true;
      lastTime = null;
      requestAnimationFrame(step);
    }
  }

  function toViewBox(clientX, clientY){
    var rect = svg.getBoundingClientRect();
    var scale = 220 / rect.width;
    return { x: (clientX - rect.left) * scale, y: (clientY - rect.top) * scale };
  }

  function pointToAngle(end, clientX, clientY){
    var p = toViewBox(clientX, clientY);
    var dx = p.x - pivots[end];
    var dy = p.y - pivotY;
    return clampForEnd(end, Math.atan2(dx, dy));
  }

  function nearestEnd(clientX, clientY){
    var p = toViewBox(clientX, clientY);
    var ends = [0, n-1];
    var best = null, bestDist = Infinity;
    ends.forEach(function(end){
      var bx = pivots[end] + length * Math.sin(theta[end]);
      var by = pivotY + length * Math.cos(theta[end]);
      var dist = Math.hypot(p.x - bx, p.y - by);
      if (dist < bestDist){ bestDist = dist; best = end; }
    });
    return bestDist < 26 ? best : null;
  }

  function pointerDown(e){
    if (dragging) return;
    var p = (e.touches ? e.touches[0] : e);
    var end = nearestEnd(p.clientX, p.clientY);
    if (end === null) return;
    grabbedEnd = end;
    dragging = true;
    moved = performance.now();
    activeEnd = end;
    omega = 0;
    theta[end === 0 ? (n-1) : 0] = 0;
    theta[end] = pointToAngle(end, p.clientX, p.clientY);
    lastTheta = theta[end];
    render();
    e.preventDefault();
  }

  function pointerMove(e){
    if (!dragging || grabbedEnd === null) return;
    var p = (e.touches ? e.touches[0] : e);
    var a = pointToAngle(grabbedEnd, p.clientX, p.clientY);
    omega = (a - lastTheta) * 8;
    lastTheta = a;
    theta[grabbedEnd] = a;
    render();
  }

  function pointerUp(){
    if (!dragging) return;
    dragging = false;
    if(performance.now()-moved>80) omega=0;
    if (Math.abs(omega) < 0.2 && Math.abs(theta[grabbedEnd]) < 0.05){
      theta[grabbedEnd] = grabbedEnd === 0 ? (-26 * Math.PI/180) : (26 * Math.PI/180);
      omega = 0;
    }
    grabbedEnd = null;
    lastTime=null;
    wake();
  }

  svg.addEventListener('mousedown', pointerDown);
  window.addEventListener('mousemove', pointerMove);
  window.addEventListener('mouseup', pointerUp);
  svg.addEventListener('touchstart', pointerDown, {passive:false});
  window.addEventListener('touchmove', pointerMove, {passive:false});
  window.addEventListener('touchend', pointerUp);
  window.addEventListener('touchcancel', pointerUp);
  window.addEventListener('blur', pointerUp);
})();
