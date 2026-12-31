(function(){
  var canvas = document.getElementById('neuro-strip');
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var NAVY = '34,48,77';
  var W, H, nodes = [], edges = [];
  var pointer = null;
  var startTime = performance.now();

  var visible=true, frame=0, reduced=matchMedia("(prefers-reduced-motion: reduce)");
  function build(){
    var rect = canvas.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);

    // deterministic layout (pure math, no Math.random) -- dense and wide
    nodes = [];
    var count = Math.max(24, Math.round(W / 24));
    for (var i = 0; i < count; i++){
      var t = i / count;
      var x = t * W + Math.sin(i * 12.9898) * (W / count) * 0.5;
      var y = H/2 + Math.sin(i * 2.13 + i*i*0.017) * (H * 0.4);
      nodes.push({ x: x, y: Math.max(4, Math.min(H-4, y)), phase: (i * 0.9) % 6.28 });
    }
    edges = [];
    var maxDist = Math.max(30, (W / count) * 2.3);
    for (var i = 0; i < nodes.length; i++){
      for (var j = i+1; j < nodes.length; j++){
        var dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        if (Math.hypot(dx,dy) < maxDist) edges.push([i,j]);
      }
    }
  }

  function distToSegment(px,py, ax,ay, bx,by){
    var dx = bx-ax, dy = by-ay;
    var len2 = dx*dx+dy*dy;
    var t = len2 ? ((px-ax)*dx + (py-ay)*dy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    var cx = ax + t*dx, cy = ay + t*dy;
    return Math.hypot(px-cx, py-cy);
  }

  function draw(now){
    var t = (now - startTime) / 1000;
    ctx.clearRect(0,0,W,H);

    for (var i=0;i<edges.length;i++){
      var a = nodes[edges[i][0]], b = nodes[edges[i][1]];
      var base = 0.16 + 0.18 * (0.5 + 0.5*Math.sin(t*0.6 + a.phase));
      var hl = 0;
      if (pointer){
        var d = distToSegment(pointer.x,pointer.y, a.x,a.y, b.x,b.y);
        if (d < 32) hl = (1 - d/32) * 0.55;
      }
      ctx.strokeStyle = 'rgba(' + NAVY + ',' + Math.min(1, base + hl) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    for (var i=0;i<nodes.length;i++){
      var n = nodes[i];
      var base = 0.35 + 0.35 * (0.5 + 0.5*Math.sin(t*0.6 + n.phase));
      var hl = 0;
      if (pointer){
        var d = Math.hypot(pointer.x-n.x, pointer.y-n.y);
        if (d < 26) hl = (1 - d/26) * 0.65;
      }
      var a = Math.min(1, base + hl);
      ctx.beginPath();
      ctx.fillStyle = 'rgba(' + NAVY + ',' + a + ')';
      ctx.arc(n.x, n.y, hl > 0.2 ? 2.4 : 1.7, 0, Math.PI*2);
      ctx.fill();
    }

    frame = visible && !reduced.matches && !document.hidden ? requestAnimationFrame(draw) : 0;
  }

  function getPos(e){
    var rect = canvas.getBoundingClientRect();
    var p = (e.touches ? e.touches[0] : e);
    return { x: p.clientX - rect.left, y: p.clientY - rect.top };
  }

  canvas.addEventListener('mousemove', function(e){ pointer = getPos(e); });
  canvas.addEventListener('mouseleave', function(){ pointer = null; });
  canvas.addEventListener('touchstart', function(e){ pointer = getPos(e); }, {passive:true});
  canvas.addEventListener('touchmove', function(e){ pointer = getPos(e); }, {passive:true});
  canvas.addEventListener('touchend', function(){ pointer = null; });

  function refresh(){
    if(frame) cancelAnimationFrame(frame);
    frame=0;
    if(visible && !document.hidden) draw(performance.now());
  }
  build();
  refresh();
  if(window.ResizeObserver) new ResizeObserver(function(){
    if(canvas.clientWidth!==Math.round(W)||canvas.clientHeight!==Math.round(H)){build();refresh();}
  }).observe(canvas);
  if(window.IntersectionObserver) new IntersectionObserver(function(entries){
    visible=entries[0].isIntersecting;refresh();
  }).observe(canvas);
  document.addEventListener('visibilitychange',refresh);
  if(reduced.addEventListener)reduced.addEventListener('change',refresh);
})();
