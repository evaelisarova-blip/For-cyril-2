// ---------- ASCII FLAT ----------
const ascii = document.getElementById('asciiFlat');
const statusEl = document.getElementById('status');

function setStatus(msg){ statusEl.textContent = msg; }

function buildFlat(){
  // A "keyword-symbol" apartment: recognizable rooms + objects with labels.
  // Hotspots are positioned via CSS; ASCII is the visual.
  const lines = [
"┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓",
"┃  HALLWAY / FLUR                                                      ┃",
"┃  [door]  ║                                                          ┃",
"┃         ║   LIVING ROOM / WOHNZIMMER                                 ┃",
"┃         ║   ┌───────────────────────────────┐                        ┃",
"┃         ║   │           [TV]                │   window               ┃",
"┃  [keys] ║   │        ┌────────┐            │   ║║║                 ┃",
"┃         ║   │        │  TV    │            │   ║║║                 ┃",
"┃         ║   │        └────────┘            │                        ┃",
"┃         ║   │   sofa      table            │                        ┃",
"┃         ║   │   ████      ▓▓▓▓             │                        ┃",
"┃         ║   └───────────────────────────────┘                        ┃",
"┃                                                                      ┃",
"┃  KITCHEN / KÜCHE                                                     ┃",
"┃  ┌───────────────────────────────┐       DESK AREA                  ┃",
"┃  │ [radio]   sink   stove        │       ┌───────────────────┐      ┃",
"┃  │  (♪)     [==]   [::::]        │       │   [sketchbook]    │      ┃",
"┃  │                               │       │   ┌───────────┐   │      ┃",
"┃  │          [coffee cup]         │       │   │   paper   │   │      ┃",
"┃  │             ☕                │       │   └───────────┘   │      ┃",
"┃  └───────────────────────────────┘       └───────────────────┘      ┃",
"┃                                                                      ┃",
"┃  BEDROOM / SCHLAFZIMMER                      BATH / BADZIMMER        ┃",
"┃  ┌─────────────────────────┐                ┌─────────────────┐     ┃",
"┃  │   bed   █████████       │                │  shower  ( )     │     ┃",
"┃  │         █████████       │                │  toilet  [_]     │     ┃",
"┃  │   plant  *              │                │  mirror  { }     │     ┃",
"┃  └─────────────────────────┘                └─────────────────┘     ┃",
"┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛",
  ];
  ascii.textContent = lines.join('\n');
}
buildFlat();

// ---------- MODAL ----------
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');

function openModal(title, bodyNode){
  modalTitle.textContent = title;
  modalBody.innerHTML = '';
  modalBody.appendChild(bodyNode);
  modal.setAttribute('aria-hidden', 'false');
  setStatus(`${title} opened.`);
}
function closeModal(){
  modal.setAttribute('aria-hidden', 'true');
  setStatus('Ready.');
}
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal(); });

// ---------- CAT ----------
const cat = document.getElementById('cat');
function shuffleCat(){
  // place cat within a safe region in the flat frame
  const left = 18 + Math.random()*55;
  const top = 35 + Math.random()*45;
  cat.style.left = `${left}%`;
  cat.style.top = `${top}%`;
  setStatus('Cat moved.');
}
document.getElementById('btn-randomize').addEventListener('click', shuffleCat);

// ---------- LEGEND ----------
document.getElementById('btn-help').addEventListener('click', ()=>{
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="small">
      Objects you can click are placed on top of the ASCII plan (hotspots):
      <div style="margin-top:10px; display:grid; gap:8px;">
        <div><span class="badge">TV</span> Film guessing game (English descriptions)</div>
        <div><span class="badge">Radio</span> Embedded Bandcamp player</div>
        <div><span class="badge">Coffee cup</span> “The Bean” catch mini-game</div>
        <div><span class="badge">Sketchbook</span> Draw on a canvas</div>
      </div>
      <hr class="sep" />
      <div>Note: browsers usually block autoplay audio. Click the player’s Play button.</div>
    </div>
  `;
  openModal('Legend', wrap);
});

// ---------- TV: FILM GUESSING GAME ----------
const FILMS = [
  {
    title: "The Matrix",
    desc: "A computer hacker learns that reality is a simulated construct and joins a rebellion against known machines.",
    accept: ["the matrix", "matrix"]
  },
  {
    title: "Inception",
    desc: "A thief who enters dreams must plant an idea inside a target’s mind during a layered heist.",
    accept: ["inception"]
  },
  {
    title: "Spirited Away",
    desc: "A girl enters a spirit world where her parents are transformed; she must work to free them and return home.",
    accept: ["spirited away", "sen to chihiro", "sen to chihiro no kamikakushi"]
  },
  {
    title: "Interstellar",
    desc: "Explorers travel through a wormhole seeking a new home for humanity as Earth becomes uninhabitable.",
    accept: ["interstellar"]
  },
  {
    title: "Parasite",
    desc: "A poor family infiltrates a wealthy household, leading to escalating tension and a violent turning point.",
    accept: ["parasite"]
  },
  {
    title: "The Grand Budapest Hotel",
    desc: "A hotel concierge and his protégé become entangled in a stolen painting, inheritance dispute, and political upheaval.",
    accept: ["the grand budapest hotel", "grand budapest hotel"]
  }
];

function normalize(s){
  return (s || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g,' ')
    .replace(/[^a-z0-9\s]/g,'');
}

function tvGameUI(){
  const root = document.createElement('div');
  root.className = 'canvasWrap';

  const desc = document.createElement('div');
  desc.className = 'small';
  desc.innerHTML = 'Guess the film title from the description. Answers are checked loosely (case/punctuation ignored).';

  const row = document.createElement('div');
  row.className = 'gameRow';

  const select = document.createElement('select');
  select.className = 'select';
  FILMS.forEach((f, i)=>{
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `Round ${i+1}`;
    select.appendChild(opt);
  });

  const btnRandom = document.createElement('button');
  btnRandom.className = 'primary';
  btnRandom.textContent = 'Random';

  const input = document.createElement('input');
  input.className = 'input';
  input.placeholder = 'Type your guess…';

  const btnCheck = document.createElement('button');
  btnCheck.className = 'primary';
  btnCheck.textContent = 'Check';

  const btnReveal = document.createElement('button');
  btnReveal.className = 'danger';
  btnReveal.textContent = 'Reveal';

  row.append(select, btnRandom, input, btnCheck, btnReveal);

  const prompt = document.createElement('div');
  prompt.style.marginTop = '10px';

  const feedback = document.createElement('div');
  feedback.style.marginTop = '10px';
  feedback.className = 'small';

  let current = 0;

  function load(i){
    current = i;
    prompt.innerHTML = `<div class="badge">Description</div><div style="margin-top:8px; font-size:14px; line-height:1.5;">${FILMS[current].desc}</div>`;
    feedback.textContent = '';
    input.value = '';
    input.focus();
  }

  btnRandom.addEventListener('click', ()=>{
    const i = Math.floor(Math.random()*FILMS.length);
    select.value = String(i);
    load(i);
  });

  select.addEventListener('change', ()=> load(Number(select.value)));

  btnCheck.addEventListener('click', ()=>{
    const guess = normalize(input.value);
    const ok = FILMS[current].accept.map(normalize).includes(guess);
    if(ok){
      feedback.innerHTML = `<span style="color:var(--good); font-weight:800;">Correct.</span> It was <b>${FILMS[current].title}</b>.`;
    }else{
      feedback.innerHTML = `<span style="color:var(--bad); font-weight:800;">Not quite.</span> Try again or reveal.`;
    }
  });

  input.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') btnCheck.click(); });

  btnReveal.addEventListener('click', ()=>{
    feedback.innerHTML = `Answer: <b>${FILMS[current].title}</b>.`;
  });

  root.append(desc, row, prompt, feedback);
  load(0);
  return root;
}

// ---------- RADIO: BANDCAMP EMBED ----------
function radioUI(){
  const root = document.createElement('div');
  root.className = 'canvasWrap';
  const p = document.createElement('div');
  p.className = 'small';
  p.textContent = 'Bandcamp player embed (click Play inside the widget).';
  const iframe = document.createElement('iframe');
  iframe.style.width = '100%';
  iframe.style.maxWidth = '820px';
  iframe.style.height = '472px';
  iframe.style.border = '1px solid var(--line)';
  iframe.style.borderRadius = '16px';
  iframe.style.background = 'rgba(0,0,0,.18)';
  iframe.loading = 'lazy';
  // Bandcamp standard embed — album page specified by user
  // If Bandcamp changes embed URLs, replace the src with the official "Share/Embed" code.
  iframe.src = "https://bandcamp.com/EmbeddedPlayer/album=0/size=large/bgcol=333333/linkcol=7dd3fc/tracklist=true/transparent=true/";
  // Fallback link
  const link = document.createElement('a');
  link.href = "https://countrysideraveartprojectrecords.bandcamp.com/album/songs2listen2onyourdayoffwork-vol-3";
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "Open album on Bandcamp";
  link.className = 'small';
  root.append(p, iframe, link);
  return root;
}

// ---------- COFFEE: "THE BEAN" CATCH GAME ----------
function beanGameUI(){
  const root = document.createElement('div');
  root.className = 'canvasWrap';

  const info = document.createElement('div');
  info.className = 'small';
  info.innerHTML = '“The Bean”: catch falling beans with the cup. Move with <b>mouse</b> (desktop) or <b>finger</b> (touch).';

  const bar = document.createElement('div');
  bar.className = 'canvasRow';

  const startBtn = document.createElement('button');
  startBtn.className = 'primary';
  startBtn.textContent = 'Start';

  const resetBtn = document.createElement('button');
  resetBtn.className = 'btn secondary';
  resetBtn.textContent = 'Reset';

  const scoreBadge = document.createElement('div');
  scoreBadge.className = 'badge';
  scoreBadge.textContent = 'Score: 0';

  const livesBadge = document.createElement('div');
  livesBadge.className = 'badge';
  livesBadge.textContent = 'Lives: 3';

  bar.append(startBtn, resetBtn, scoreBadge, livesBadge);

  const canvas = document.createElement('canvas');
  // internal resolution
  canvas.width = 900;
  canvas.height = 500;

  root.append(info, bar, canvas);

  const ctx = canvas.getContext('2d');

  // game state
  let running = false;
  let score = 0;
  let lives = 3;
  let lastTs = 0;
  let beans = [];
  let spawnT = 0;

  const cup = { x: canvas.width*0.5, y: canvas.height-50, w: 120, h: 26 };

  function reset(){
    running = false;
    score = 0;
    lives = 3;
    beans = [];
    spawnT = 0;
    lastTs = 0;
    scoreBadge.textContent = 'Score: 0';
    livesBadge.textContent = 'Lives: 3';
    draw(0);
  }

  function spawnBean(){
    const r = 8 + Math.random()*6;
    beans.push({
      x: 30 + Math.random()*(canvas.width-60),
      y: -20,
      r,
      vy: 130 + Math.random()*120
    });
  }

  function setCupX(px){
    const rect = canvas.getBoundingClientRect();
    const x = (px - rect.left) * (canvas.width / rect.width);
    cup.x = Math.max(cup.w/2 + 10, Math.min(canvas.width - cup.w/2 - 10, x));
  }

  canvas.addEventListener('mousemove', (e)=> setCupX(e.clientX));
  canvas.addEventListener('touchstart', (e)=>{ if(e.touches?.[0]) setCupX(e.touches[0].clientX); }, {passive:true});
  canvas.addEventListener('touchmove', (e)=>{ if(e.touches?.[0]) setCupX(e.touches[0].clientX); }, {passive:true});

  function intersectBean(b){
    const cx = b.x, cy = b.y;
    const left = cup.x - cup.w/2;
    const right = cup.x + cup.w/2;
    const top = cup.y - cup.h/2;
    const bottom = cup.y + cup.h/2;
    return (cx > left && cx < right && cy + b.r > top && cy - b.r < bottom);
  }

  function draw(dt){
    // background
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // subtle grid
    ctx.globalAlpha = 0.35;
    for(let x=0; x<canvas.width; x+=40){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,canvas.height); ctx.stroke(); }
    for(let y=0; y<canvas.height; y+=40){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(canvas.width,y); ctx.stroke(); }
    ctx.globalAlpha = 1;

    // cup
    ctx.beginPath();
    const cupLeft = cup.x - cup.w/2;
    const cupTop = cup.y - cup.h/2;
    ctx.roundRect(cupLeft, cupTop, cup.w, cup.h, 12);
    ctx.fill();
    // cup label
    ctx.globalAlpha = 0.85;
    ctx.fillText("THE BEAN", cupLeft + 18, cupTop + 17);
    ctx.globalAlpha = 1;

    // beans
    beans.forEach(b=>{
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
      ctx.fill();
      // bean cut line
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r*0.75, -0.8, 0.8);
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // end overlay
    if(!running && lives <= 0){
      ctx.globalAlpha = 0.9;
      ctx.fillText("Game over. Press Start to try again.", 240, 250);
      ctx.globalAlpha = 1;
    }
  }

  // patch roundRect for older browsers
  if(!CanvasRenderingContext2D.prototype.roundRect){
    CanvasRenderingContext2D.prototype.roundRect = function(x,y,w,h,r){
      const rr = Math.min(r, w/2, h/2);
      this.moveTo(x+rr,y);
      this.arcTo(x+w,y, x+w, y+h, rr);
      this.arcTo(x+w,y+h, x, y+h, rr);
      this.arcTo(x,y+h, x, y, rr);
      this.arcTo(x,y, x+w, y, rr);
      this.closePath();
    };
  }

  function tick(ts){
    if(!running){ draw(0); return; }
    const t = ts/1000;
    const dt = lastTs ? (t - lastTs) : 0;
    lastTs = t;

    spawnT += dt;
    const spawnEvery = Math.max(0.25, 0.75 - Math.min(0.45, score/80)); // ramps up
    if(spawnT >= spawnEvery){
      spawnT = 0;
      spawnBean();
    }

    // update beans
    for(let i=beans.length-1; i>=0; i--){
      const b = beans[i];
      b.y += b.vy * dt;

      if(intersectBean(b)){
        beans.splice(i,1);
        score += 1;
        scoreBadge.textContent = `Score: ${score}`;
        continue;
      }

      if(b.y - b.r > canvas.height + 8){
        beans.splice(i,1);
        lives -= 1;
        livesBadge.textContent = `Lives: ${lives}`;
        if(lives <= 0){
          running = false;
        }
      }
    }

    draw(dt);
    requestAnimationFrame(tick);
  }

  startBtn.addEventListener('click', ()=>{
    if(lives <= 0) reset();
    if(!running){
      running = true;
      lastTs = 0;
      setStatus('The Bean running.');
      requestAnimationFrame(tick);
    }
  });

  resetBtn.addEventListener('click', ()=>{
    reset();
    setStatus('The Bean reset.');
  });

  reset();
  return root;
}

// ---------- SKETCHBOOK: DRAWING CANVAS ----------
function sketchUI(){
  const root = document.createElement('div');
  root.className = 'canvasWrap';

  const info = document.createElement('div');
  info.className = 'small';
  info.textContent = 'Sketchbook: draw with mouse or touch.';

  const bar = document.createElement('div');
  bar.className = 'canvasRow';

  const color = document.createElement('input');
  color.type = 'color';
  color.value = '#d9e3f0';
  color.setAttribute('aria-label','Color');

  const size = document.createElement('input');
  size.type = 'range';
  size.min = '1';
  size.max = '24';
  size.value = '4';
  size.setAttribute('aria-label','Brush size');

  const clear = document.createElement('button');
  clear.className = 'danger';
  clear.textContent = 'Clear';

  const save = document.createElement('button');
  save.className = 'primary';
  save.textContent = 'Save PNG';

  bar.append(
    labelWrap('Color', color),
    labelWrap('Size', size),
    clear,
    save
  );

  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 500;

  const ctx = canvas.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let drawing = false;
  let last = null;

  function clearCanvas(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
  }

  function posFromEvent(e){
    const rect = canvas.getBoundingClientRect();
    const cx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const cy = (e.clientY - rect.top) * (canvas.height / rect.height);
    return {x:cx, y:cy};
  }

  function startDraw(e){
    drawing = true;
    last = posFromEvent(e);
  }
  function moveDraw(e){
    if(!drawing) return;
    const p = posFromEvent(e);
    ctx.strokeStyle = color.value;
    ctx.lineWidth = Number(size.value);
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  }
  function endDraw(){
    drawing = false;
    last = null;
  }

  canvas.addEventListener('pointerdown', (e)=>{ canvas.setPointerCapture(e.pointerId); startDraw(e); });
  canvas.addEventListener('pointermove', moveDraw);
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
  canvas.addEventListener('pointerleave', endDraw);

  clear.addEventListener('click', clearCanvas);
  save.addEventListener('click', ()=>{
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'sketchbook.png';
    a.click();
  });

  root.append(info, bar, canvas);
  return root;
}

function labelWrap(name, el){
  const wrap = document.createElement('label');
  wrap.className = 'small';
  wrap.style.display = 'flex';
  wrap.style.gap = '8px';
  wrap.style.alignItems = 'center';
  wrap.style.border = '1px solid var(--line)';
  wrap.style.borderRadius = '12px';
  wrap.style.padding = '8px 10px';
  wrap.style.background = 'rgba(0,0,0,.14)';
  const span = document.createElement('span');
  span.textContent = name;
  span.style.color = 'var(--muted)';
  wrap.append(span, el);
  el.style.margin = '0';
  return wrap;
}

// ---------- HOTSPOTS WIRING ----------
document.getElementById('hs-tv').addEventListener('click', ()=> openModal('TV — Film Guessing Game', tvGameUI()));
document.getElementById('hs-radio').addEventListener('click', ()=> openModal('Radio — Music', radioUI()));
document.getElementById('hs-coffee').addEventListener('click', ()=> openModal('Coffee Cup — The Bean', beanGameUI()));
document.getElementById('hs-sketch').addEventListener('click', ()=> openModal('Sketchbook — Canvas', sketchUI()));

// start with a small hint
setStatus('Click an object to open a mini-game.');
