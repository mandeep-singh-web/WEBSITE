// script.js - hearts background (red & white) + helpers + celebration audio play fallback
(function(){
  // hearts canvas
  const canvas = document.getElementById('hearts');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  function resize(){ canvas.width = innerWidth; canvas.height = innerHeight; }
  addEventListener('resize', resize); resize();

  const hearts = [];
  for(let i=0;i<42;i++){
    hearts.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      size: Math.random()*18 + 8,
      speed: Math.random()*1.6 + 0.6,
      sway: Math.random()*2+1,
      phase: Math.random()*Math.PI*2,
      color: (Math.random() > 0.45) ? 'red' : 'white' // red or white hearts
    });
  }

  function drawHeart(x,y,s,color,alpha){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(s/40,s/40);
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(-12, -30, -40, -20, -40, 0);
    ctx.bezierCurveTo(-40, 26, -8, 40, 0, 56);
    ctx.bezierCurveTo(8, 40, 40, 26, 40, 0);
    ctx.bezierCurveTo(40, -20, 12, -30, 0, -10);
    ctx.closePath();
    if(color === 'red'){
      ctx.fillStyle = `rgba(216,27,96,${alpha})`; // red-ish
    } else {
      ctx.fillStyle = `rgba(255,255,255,${alpha})`; // white
    }
    ctx.fill();
    ctx.restore();
  }

  function tick(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    hearts.forEach(h => {
      h.phase += 0.02;
      h.y -= h.speed;
      h.x += Math.sin(h.phase) * 0.6 * h.sway;
      drawHeart(h.x, h.y, h.size, h.color, 0.08 + (h.size/120));
      if(h.y < -80){ h.y = canvas.height + 80; h.x = Math.random()*canvas.width; }
    });
    requestAnimationFrame(tick);
  }
  tick();

  // small helper: data-goto navigation
  document.addEventListener('click', (e)=>{
    const t = e.target;
    if(t.matches('[data-goto]')){
      e.preventDefault();
      const href = t.getAttribute('data-goto');
      if(href) window.location.href = href;
    }
  });

  // celebration page behavior
  if(document.body.id === 'celebrate'){
    // try to autoplay user's music file if present
    const audio = document.getElementById('bgMusic');
    if(audio){
      // attempt to play (click that led here usually counts as interaction)
      audio.volume = 1.0;
      audio.loop = true;
      audio.play().catch(()=> {
        // autoplay blocked — show play button if present
        const playBtn = document.getElementById('manualPlay');
        if(playBtn) playBtn.style.display = 'inline-block';
      });
    }

    // confetti (red & white)
    const colors = ['#d81b60','#ffffff','#f44336','#ffebee'];
    const pieces = 70;
    for(let i=0;i<pieces;i++){
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.background = colors[Math.floor(Math.random()*colors.length)];
      el.style.left = (Math.random()*100) + '%';
      el.style.top = (-Math.random()*30) + '%';
      el.style.width = (6 + Math.random()*16) + 'px';
      el.style.height = (8 + Math.random()*18) + 'px';
      el.style.transform = `rotate(${Math.random()*360}deg)`;
      document.body.appendChild(el);
      (function(e,i){
        const delay = Math.random()*1000;
        e.animate([
          { transform: `translateY(0) rotate(${Math.random()*360}deg)`, opacity:1 },
          { transform: `translateY(${innerHeight + 200}px) rotate(${Math.random()*720}deg)`, opacity:1 }
        ], { duration: 3000 + Math.random()*2500, delay, iterations: Infinity });
      })(el,i);
    }
  }

  // If manual play button pressed on celebration page
  document.addEventListener('click', (e)=>{
    if(e.target && e.target.id === 'manualPlay'){
      const audio = document.getElementById('bgMusic');
      if(audio){
        audio.play().catch(()=>{/* ignore */});
        e.target.style.display = 'none';
      }
    }
  });

})();
