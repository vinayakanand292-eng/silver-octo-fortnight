/* Bhutki — A Little Birthday World
   Static, mobile-first and GitHub Pages friendly. No paid services or server required. */
const FRIEND = 'Bhutki';
const SENDER = 'Vinayak Anand';
const photos = [
  { src: 'assets/memory-1.webp', caption: 'A little moment, kept forever' },
  { src: 'assets/memory-2.webp', caption: 'That smile deserves its own frame' },
  { src: 'assets/memory-3.webp', caption: 'One more memory to keep' },
  { src: 'assets/memory-4.webp', caption: 'The birthday girl, always' }
];
const messages = [
  'You make even ordinary days feel special.',
  'You laugh before your own joke ends.',
  'You hype up the smallest things.',
  'You know my stories and still listen.',
  'You turn random moments into memories.',
  'Case closed: you are an excellent best friend.'
];
const sceneOrder = ['intro','surprise','heart','tree','cake','name','balloons','album','letter','thread','door','flowers','final'];
let currentScene = 'intro';
let openedMessages = new Set();
let soundOn = false;
let toastTimer;
let finalFireworkTimer;
const root = document.getElementById('sceneRoot');
const toast = document.getElementById('toast');
const backBtn = document.getElementById('backBtn');
const soundBtn = document.getElementById('soundBtn');

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function setScene(id) {
  clearInterval(finalFireworkTimer);
  currentScene = id;
  root.innerHTML = scenes[id]();
  backBtn.style.visibility = id === 'intro' ? 'hidden' : 'visible';
  soundBtn.textContent = soundOn ? '♫' : '♬';
  if (id === 'heart') createHeartPetals();
  if (id === 'tree') createTreeLeaves();
  if (id === 'final') startFireworks();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function next() {
  const index = sceneOrder.indexOf(currentScene);
  if (index >= 0 && index < sceneOrder.length - 1) setScene(sceneOrder[index + 1]);
}
function back() {
  const index = sceneOrder.indexOf(currentScene);
  if (index > 0) setScene(sceneOrder[index - 1]);
}
backBtn.addEventListener('click', back);
soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? '♫' : '♬';
  if (soundOn) playChime();
  notify(soundOn ? 'Little celebration chimes are on.' : 'Sound is off.');
});

let audioContext;
function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioContext = audioContext || new AudioCtx();
    if (audioContext.state === 'suspended') audioContext.resume();
    const now = audioContext.currentTime;
    [659.25, 783.99, 987.77].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now + index * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.09, now + index * 0.11 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.11 + 0.42);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(now + index * 0.11); oscillator.stop(now + index * 0.11 + 0.45);
    });
  } catch (_) { /* Audio is optional; the experience remains fully usable without it. */ }
}

const scenes = {
  intro: () => `
    <section class="scene intro">
      <p class="display">pssst… ${FRIEND}! Lights!<br/>Quick!</p>
      <p class="kicker">Go on, tap the switch!</p>
      <div class="switch-wrap"><div class="switch-plate"><button class="switch-toggle" data-action="switch" aria-label="Turn on the lights"></button></div><div class="switch-finger">👆🏻</div></div>
      <p class="scene-note">A tiny surprise is waiting.</p>
    </section>`,
  surprise: () => `
    <section class="scene yellow-bg surprise">
      <div class="bunting">${[ '#f59b70','#f5c45f','#65bdb4','#89c6dd','#ec8e8b','#f1cc6b','#78b7a5' ].map(c=>`<i style="--c:${c}"></i>`).join('')}</div>
      <div class="surprise-word">${'SURPRISE'.split('').map(c=>`<span>${c}</span>`).join('')}</div>
      <h1 class="display">Happy birthday,<br/>${FRIEND}!</h1>
      <p class="body-copy">A little world made just for you.<br/>Cake is still your responsibility. 🎂</p>
      <button class="btn-primary" data-action="next" style="background:#ca8b59">Okay, show me</button>
      <div class="birthday-balloons">
        <div class="smile-balloon" style="--c:#f6a86e"><b>☺</b></div><div class="smile-balloon" style="--c:#6bc1b7"><b>☺</b></div><div class="smile-balloon" style="--c:#7ec4e5"><b>☺</b></div><div class="smile-balloon" style="--c:#f3d06c"><b>☺</b></div>
      </div>
    </section>`,
  heart: () => `
    <section class="scene paper-bg heart-scene">
      <p class="kicker heart-copy">a little something, for you</p>
      <h1 class="display heart-copy" style="font-size:25px">Made of a hundred little moments</h1>
      <div class="heart-stage" id="heartStage"><div class="petal-heart" id="petalHeart"></div>
        <svg class="bow-arrow" viewBox="0 0 190 110" aria-hidden="true"><path d="M10 72 Q85 6 176 72" fill="none" stroke="#9a6330" stroke-width="4"/><path d="M12 72 L5 64 M176 72 L184 64" stroke="#9a6330" stroke-width="4"/><path d="M92 14 L92 77" stroke="#bc8336" stroke-width="5"/><path d="M84 22 L100 22 L92 7Z" fill="#f2c14b"/></svg>
        <button class="arrow-hit" id="shootArrow" data-action="shoot" aria-label="Shoot the arrow">➶</button>
        <div class="flower-corner">🌹</div>
      </div>
      <p class="body-copy heart-copy">Pull and let go<br/><u>Or tap to shoot</u></p>
    </section>`,
  tree: () => `
    <section class="scene paper-bg tree-scene">
      <p class="kicker" style="color:#9a3152">and just like that…</p>
      <div class="tree-wrap" id="treeWrap">
        <svg class="tree-svg" viewBox="0 0 360 350" aria-hidden="true"><g fill="none" stroke="#895b45" stroke-linecap="round"><path d="M180 350 Q178 270 180 200 Q175 140 128 105 M180 215 Q206 160 246 120 M178 250 Q133 205 89 178 M182 240 Q230 204 286 180 M177 185 Q175 130 174 88 M128 105 Q105 73 83 54 M128 105 Q139 69 146 48 M246 120 Q258 77 281 57 M246 120 Q224 72 214 50 M89 178 Q59 146 48 112 M286 180 Q320 143 321 109" stroke-width="8"/><path d="M180 350 L180 210" stroke-width="18"/></g></svg>
      </div>
      <div class="birthday-copy" style="text-align:center;z-index:2">
        <p class="kicker" style="margin-bottom:2px">it's officially your day</p>
        <strong>Happy Birthday,<br/>${FRIEND} ✨</strong>
        <p class="body-copy" style="margin:8px auto">May this year be gentle, bright and full of good surprises.</p>
      </div>
      <button class="btn-primary" data-action="next">Continue →</button>
      <div class="flower-corner">🌹</div>
    </section>`,
  cake: () => `
    <section class="scene dark-bg cake-scene">
      <p class="kicker" style="color:#e8b1b5">THE CAKE</p>
      <h1 class="display">Make a wish</h1>
      <p class="scene-note">A wish is better when you keep it secret.</p>
      <div class="cake" id="cake"><div class="cake-shadow"></div><div class="cake-tier bottom"><div class="cake-icing"></div><div class="cake-dots">✿　✿　✿　✿</div></div><div class="cake-tier top"><div class="cake-icing"></div></div><div class="candle-row">${Array.from({length:7},()=>'<div class="candle"><i class="flame"></i></div>').join('')}</div></div>
      <p class="body-copy">Make a wish, then tap to blow out the candles.</p>
      <button class="btn-light" data-action="blow">Blow out the candles ✨</button>
      <button class="btn-primary hidden" id="cakeContinue" data-action="next" style="margin-top:12px">Continue →</button>
    </section>`,
  name: () => `
    <section class="scene yellow-bg">
      <p class="kicker" style="color:#9b4b1c">LOOK UP</p><h1 class="display">Your name,<br/><span style="background:linear-gradient(transparent 67%,#ffd34d 67%)">in balloons</span></h1>
      <div class="balloon-field letter-balloons" id="nameBalloons"><div class="teddy">🧸</div></div>
      <p class="body-copy">Tap below and watch your name float up.</p>
      <button class="btn-primary btn-gold" data-action="releaseName">Release the balloons ↑</button>
      <button class="btn-primary hidden" id="nameContinue" data-action="next" style="margin-top:12px">Continue →</button>
    </section>`,
  balloons: () => `
    <section class="scene yellow-bg">
      <p class="kicker" style="color:#a45a26">BIRTHDAY BALLOONS</p><h1 class="display">Proof that you're<br/><span style="background:linear-gradient(transparent 68%,#ffd452 68%)">the fun one</span></h1>
      <div class="quiz-field" id="quizField">${messages.map((_,i)=>`<button class="quiz-balloon" data-action="pop" data-index="${i}" style="--c:${['#f7a63f','#45bcb3','#ed8d83','#79c3e1','#f0c85a','#9fcf8b'][i]}"><span class="orb"></span><span class="string"></span></button>`).join('')}</div>
      <p class="body-copy">Pop each balloon to open a little note.</p>
      <button class="btn-primary btn-gold hidden" id="balloonContinue" data-action="next">Continue →</button>
      <p class="scene-note" id="balloonProgress">0 of 6 opened</p>
    </section>`,
  album: () => `
    <section class="scene yellow-bg">
      <p class="kicker" style="color:#bb7957">YOUR YEAR, IN PHOTOS</p><h1 class="display">Exhibit A:<br/><span style="background:linear-gradient(transparent 68%,#ffd452 68%)">our memories</span></h1>
      <div class="album-cover"><div class="cover-balloons">🎈🎈🎈</div><div class="age">♥</div><div class="album-label">Happy birthday, ${FRIEND}<br/>a few moments worth keeping</div></div>
      <p class="body-copy">A tiny album of moments I didn't want to forget.</p>
      <button class="btn-primary btn-gold" data-action="openAlbum">Open the album →</button>
    </section>`,
  letter: () => `
    <section class="scene peach-bg">
      <p class="kicker" style="color:#bb7868">A LITTLE NOTE</p>
      <div class="envelope" id="envelope"><div class="envelope-flap"></div><button class="bow" data-action="openLetter" aria-label="Untie the bow">♧</button><p class="envelope-caption">a little letter<br/>just for you</p></div>
      <p class="body-copy">Tap the bow to open your letter.</p>
      <div id="letterContent" class="hidden" style="width:100%;margin-top:18px">
        <article class="letter-paper"><p class="salute">Dear ${FRIEND},</p><p>Kabhi kabhi sochta hoon ki tere saath bitaye hue normal se moments itne special kaise ban jaate hain. Random baatein, hasi, chhoti si bakwaas aur woh memories jo bina plan ke ban jaati hain — sab mere liye kaafi precious hain.</p><p>I hope tera aane wala saal khushiyon, confidence, peaceful days aur naye adventures se full ho. Tu hamesha aise hi hasi-mazaak karti reh aur apne dreams chase karti reh.</p><p>Aur haan, birthday cake ka best slice mera bhi banta hai. 🎂</p><p class="signature">Your best friend,<br/>— ${SENDER}</p></article>
        <div class="btn-row"><button class="btn-light" data-action="foldLetter">Fold it back ↺</button><button class="btn-primary" data-action="next">Continue →</button></div>
      </div>
    </section>`,
  thread: () => `
    <section class="scene dark-bg">
      <p class="kicker" style="color:#efa1b6">ONE RED THREAD</p><h1 class="display">Best friends,<br/><span style="background:linear-gradient(transparent 70%,#9b3156 70%)">by heart</span></h1>
      <div class="hoop" id="hoop"><svg viewBox="0 0 320 320" aria-label="An embroidered drawing of two friends"><path class="stitch-line" d="M68 234 L68 150 Q68 117 98 117 Q128 117 128 150 L128 234 M192 234 L192 150 Q192 117 222 117 Q252 117 252 150 L252 234 M48 235 Q98 268 160 235 Q222 268 272 235 M105 100 Q160 38 215 100 M124 85 L160 113 L196 85 M132 151 Q160 175 188 151"/><path class="stitch-line" d="M145 184 C120 157 97 184 145 215 C193 184 170 157 145 184"/></svg><div class="hoop-flowers">🌸 <span>🌷</span> 🌸</div></div>
      <span class="thread-spool">🧵</span><p class="body-copy">A little reminder: good friendships are stitched together by a thousand small moments.</p>
      <p class="scene-note">Tap the hoop to watch it sew again.</p>
      <button class="btn-primary" data-action="next">Continue →</button>
    </section>`,
  door: () => `
    <section class="scene dark-bg">
      <p class="kicker" style="color:#f2c76d">A ROOM FULL OF LITTLE SURPRISES</p><h1 class="display">Knock, knock…</h1>
      <div class="door-frame" id="doorFrame"><div class="door-inside"><img src="assets/memory-2.webp" alt="A birthday memory" /></div><div class="door" id="door"></div></div>
      <p class="body-copy" id="doorCopy">There's one more memory behind this door.</p>
      <button class="btn-light" id="doorButton" data-action="openDoor">Open the door</button>
      <button class="btn-primary hidden" id="doorContinue" data-action="next">Continue →</button>
    </section>`,
  flowers: () => `
    <section class="scene teal-bg">
      <p class="kicker" style="color:#ffd35f">ONE MORE THING</p><h1 class="display">You get flowers<br/><span style="background:linear-gradient(transparent 70%,#98602f 70%)">too</span></h1>
      <div class="bouquet" id="bouquet"><div class="flower" style="--x:50;--y:19;--rot:0deg"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div><div class="flower" style="--x:29;--y:35;--rot:20deg"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div><div class="flower" style="--x:72;--y:34;--rot:-15deg"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div><div class="flower" style="--x:42;--y:49;--rot:12deg"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div><div class="flower" style="--x:62;--y:52;--rot:-10deg"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div><div class="bouquet-wrap"></div><div class="bouquet-ribbon">🎀</div><div class="bouquet-petals" id="bouquetPetals"></div></div>
      <p class="body-copy">Tap the bouquet to shake loose the petals.</p>
      <button class="btn-primary btn-gold" data-action="shakeBouquet">Shake the flowers</button>
      <button class="btn-light hidden" id="flowerContinue" data-action="next" style="margin-top:12px">One last thing →</button>
    </section>`,
  final: () => `
    <section class="scene teal-bg final-scene">
      <div class="fireworks" id="fireworks"></div>
      <h1 class="final-name">${FRIEND.toUpperCase()}</h1>
      <img class="final-photo" src="assets/memory-1.webp" alt="A favourite birthday memory" />
      <h2 class="final-sub">Happy birthday</h2>
      <p class="body-copy">Made with lots of memories by ${SENDER}.<br/>The cake is on you. 💛</p>
      <div class="btn-row" style="margin-top:15px"><button class="btn-primary btn-gold" data-action="share">Send it to ${FRIEND} 🎁</button><button class="btn-light" data-action="restart">Watch it again ↺</button></div>
      <div class="cityline"></div>
    </section>`
};

function createHeartPetals() {
  const holder = document.getElementById('petalHeart');
  if (!holder) return;
  const count = 76;
  for (let i=0;i<count;i++) {
    const t = Math.PI * 2 * (i/count);
    const x = 16 * Math.pow(Math.sin(t),3);
    const y = -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
    const px = 130 + x*6.7;
    const py = 100 + y*6.3;
    const petal = document.createElement('span');
    petal.className='petal';
    petal.style.left=`${px}px`; petal.style.top=`${py}px`;
    petal.style.transform=`rotate(${Math.random()*180}deg)`;
    petal.style.setProperty('--dx', `${(Math.random()-.5)*260}px`);
    petal.style.setProperty('--dy', `${100+Math.random()*260}px`);
    petal.style.setProperty('--rot', `${Math.random()*600-300}deg`);
    if (i%4===0) petal.style.background='linear-gradient(135deg,#fff9ce,#f9d56b)';
    holder.appendChild(petal);
  }
}
function createTreeLeaves() {
  const wrap = document.getElementById('treeWrap');
  if (!wrap) return;
  const canopy = [];
  for (let i=0;i<54;i++) {
    const t = Math.PI*2*i/54;
    const x=16*Math.pow(Math.sin(t),3), y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
    canopy.push({x:180+x*5.0,y:150+y*4.5});
  }
  // Fill the inside of the heart-shaped canopy with additional leaves.
  for (let row=0;row<7;row++) for (let col=0;col<8;col++) {
    const x=62+col*34+(row%2)*10, y=55+row*25;
    const nx=(x-180)/94, ny=(y-145)/88;
    if (Math.pow(nx*nx+ny*ny-.4,3)-nx*nx*Math.pow(ny,3)<=0.05) canopy.push({x,y});
  }
  canopy.forEach((p,i)=>{
    const el=document.createElement('span'); el.className='tree-leaf';
    el.style.left=`${p.x/360*100}%`; el.style.top=`${p.y/350*100}%`;
    el.style.setProperty('--r',`${Math.random()*160-80}deg`);
    el.style.animationDelay=`${i*12}ms`;
    wrap.appendChild(el);
  });
}

root.addEventListener('click', event => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  if (action === 'next') next();
  if (action === 'switch') next();
  if (action === 'shoot') {
    const stage=document.getElementById('heartStage');
    const arrow=document.getElementById('shootArrow');
    if (stage.classList.contains('shot')) return;
    stage.classList.add('shot'); arrow.classList.add('shoot');
    setTimeout(()=>setScene('tree'),1450);
  }
  if (action === 'blow') {
    document.getElementById('cake')?.classList.add('cake-blown');
    target.classList.add('hidden');
    document.getElementById('cakeContinue')?.classList.remove('hidden');
    notify('Wish made. Candles out! ✨');
  }
  if (action === 'releaseName') {
    const holder=document.getElementById('nameBalloons');
    holder.innerHTML='';
    [...FRIEND.toUpperCase()].forEach((letter,i)=>{
      const b=document.createElement('div');b.className='letter-balloon';b.textContent=letter;
      b.style.setProperty('--c',['#f3a64b','#59c1b7','#ec9185','#7ebcda','#f1ca5f','#a5ce91'][i%6]);
      b.style.animationDelay=`${i*130}ms`;b.style.marginTop=`${(i%2)*22}px`;holder.appendChild(b);
    });
    target.classList.add('hidden');document.getElementById('nameContinue')?.classList.remove('hidden');
  }
  if (action === 'pop') {
    const index=Number(target.dataset.index);
    if (openedMessages.has(index)) return;
    openedMessages.add(index);target.classList.add('popped');target.disabled=true;
    const rect=target.getBoundingClientRect();const host=document.querySelector('.quiz-field').getBoundingClientRect();
    const card=document.createElement('div');card.className='message-card';card.textContent=messages[index];
    card.style.left=`${Math.max(0,Math.min(host.width-185,rect.left-host.left-45))}px`;
    card.style.top=`${Math.max(0,Math.min(host.height-110,rect.top-host.top+7))}px`;
    document.querySelector('.quiz-field').appendChild(card);
    document.getElementById('balloonProgress').textContent=`${openedMessages.size} of 6 opened`;
    if(openedMessages.size===6) document.getElementById('balloonContinue').classList.remove('hidden');
  }
  if (action === 'openAlbum') {
    root.innerHTML=`<section class="scene yellow-bg"><p class="kicker" style="color:#bb7957">YOUR YEAR, IN PHOTOS</p><h1 class="display">No, I won't delete these.</h1><div class="photo-grid">${photos.map((p,i)=>`<div class="photo-card" style="--tilt:${i%2?2:-2}deg"><img src="${p.src}" alt="Memory ${i+1}"/><span>${p.caption}</span></div>`).join('')}</div><p class="body-copy">Some pictures are really just little time machines.</p><button class="btn-primary btn-gold" data-action="next">Read my letter →</button></section>`;
  }
  if (action === 'openLetter') {
    document.getElementById('envelope')?.classList.add('open');
    document.getElementById('letterContent')?.classList.remove('hidden');
    document.querySelector('.peach-bg .body-copy')?.classList.add('hidden');
  }
  if (action === 'foldLetter') {
    document.getElementById('envelope')?.classList.remove('open');
    document.getElementById('letterContent')?.classList.add('hidden');
    document.querySelector('.peach-bg .body-copy')?.classList.remove('hidden');
  }
  if (action === 'openDoor') {
    document.getElementById('doorFrame')?.classList.add('door-open');
    target.classList.add('hidden');
    document.getElementById('doorCopy').textContent='A little piece of your story, saved here.';
    document.getElementById('doorContinue')?.classList.remove('hidden');
  }
  if (action === 'shakeBouquet') {
    const bouquet=document.getElementById('bouquet');bouquet.classList.remove('shake');void bouquet.offsetWidth;bouquet.classList.add('shake');
    const petals=document.getElementById('bouquetPetals');petals.innerHTML='';
    for(let i=0;i<24;i++) {const p=document.createElement('span');p.style.left=`${22+Math.random()*56}%`;p.style.top=`${15+Math.random()*48}%`;p.style.setProperty('--fallx',`${Math.random()*240-120}px`);p.style.animationDelay=`${Math.random()*.5}s`;petals.appendChild(p);}
    target.classList.add('hidden');document.getElementById('flowerContinue')?.classList.remove('hidden');
  }
  if (action === 'share') shareGift();
  if (action === 'restart') {openedMessages.clear();setScene('intro');}
});

function startFireworks() {
  const holder=document.getElementById('fireworks'); if(!holder)return;
  const colors=['#fbc94d','#2bc6b8','#e76791','#fff0a8'];
  function addBurst(){
    const b=document.createElement('span');b.className='firework';b.style.left=`${10+Math.random()*80}%`;b.style.top=`${8+Math.random()*40}%`;b.style.setProperty('--c',colors[Math.floor(Math.random()*colors.length)]);b.style.animationDelay=`${Math.random()*.2}s`;holder.appendChild(b);setTimeout(()=>b.remove(),1600);
  }
  for(let i=0;i<5;i++)setTimeout(addBurst,i*280);
  finalFireworkTimer=setInterval(addBurst,700);
}
async function shareGift() {
  const shareData={title:`A birthday surprise for ${FRIEND}`,text:`I made a little birthday world for you, ${FRIEND}. — ${SENDER}`,url:location.href};
  try {
    if(navigator.share) { await navigator.share(shareData); }
    else if(navigator.clipboard?.writeText) { await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`); notify('Share message and link copied!'); }
    else { notify('Copy this page link from your browser to share it.'); }
  } catch(error) { if(error?.name!=='AbortError') notify('You can copy this page link and send it.'); }
}

setScene('intro');
