(function(){
  var rod = document.getElementById('pendulum-rod');
  var bob = document.getElementById('pendulum-bob');
  var svg = document.getElementById('pendulum-svg');

  var pivot = { x: 60, y: 10 };
  var length = 70;                 // arm length (px, viewBox units)
  var maxAngle = 42 * Math.PI / 180; // keeps the bob fully inside the frame

  var theta = 24 * Math.PI / 180;  // initial swing angle (radians)
  var omega = 0;                   // angular velocity (rad/s)
  var gravity = 1400;              // px/s^2 -- tuned for a natural ~1.4s period
  var damping = 1.6;               // linear drag on angular velocity
  var dragging = false;
  var moved = 0;
  var lastTheta = theta;
  var lastTime = null;
  var running = true;

  function clampAngle(a){
    if (a > maxAngle) return maxAngle;
    if (a < -maxAngle) return -maxAngle;
    return a;
  }

  function angleFromPointer(clientX, clientY){
    var rect = svg.getBoundingClientRect();
    var scale = 120 / rect.width;
    var x = (clientX - rect.left) * scale;
    var y = (clientY - rect.top) * scale;
    var dx = x - pivot.x;
    var dy = y - pivot.y;
    return clampAngle(Math.atan2(dx, dy));
  }

  function render(){
    var x = pivot.x + length * Math.sin(theta);
    var y = pivot.y + length * Math.cos(theta);
    rod.setAttribute('x2', x);
    rod.setAttribute('y2', y);
    bob.setAttribute('cx', x);
    bob.setAttribute('cy', y);
  }

  function step(now){
    if (!lastTime) lastTime = now;
    var dt = Math.min((now - lastTime) / 1000, 0.032);
    lastTime = now;

    if (!dragging){
      var angularAcc = -(gravity / length) * Math.sin(theta) - damping * omega;
      omega += angularAcc * dt;
      theta += omega * dt;
      theta = clampAngle(theta);

      if (Math.abs(theta) < 0.002 && Math.abs(omega) < 0.01){
        theta = 0; omega = 0; running = false;
        render();
        return;
      }
    }

    render();
    requestAnimationFrame(step);
  }

  function wake(){
    if (!running){
      running = true;
      lastTime = null;
      requestAnimationFrame(step);
    }
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    theta=0;
    running=false;
  }
  render();
  if (running) requestAnimationFrame(step);

  function pointerDown(e){
    if (dragging) return;
    dragging = true;
    moved = performance.now();
    omega = 0;
    var p = (e.touches ? e.touches[0] : e);
    theta = angleFromPointer(p.clientX, p.clientY);
    lastTheta = theta;
    render();
    e.preventDefault();
  }

  function pointerMove(e){
    if (!dragging) return;
    var p = (e.touches ? e.touches[0] : e);
    var newTheta = angleFromPointer(p.clientX, p.clientY);
    var tick = performance.now();
    var dt = Math.max(12, tick - moved);
    omega = Math.max(-2.2, Math.min(2.2, (newTheta-lastTheta)*680/dt));
    moved = tick;
    lastTheta = newTheta;
    theta = newTheta;
    render();
  }

  function pointerUp(){
    if (!dragging) return;
    dragging = false;
    if(performance.now()-moved>80) omega=0;
    if (Math.abs(omega) < 0.2 && Math.abs(theta) < 0.05){
      theta = 22 * Math.PI / 180;
      omega = 0;
    }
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
