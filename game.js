'use strict';

/* ══════════════════════ ROCKET TYPES ══════════════════════ */
const ROCKETS = [
  {
    id: 'viper', name: 'VIPER', tag: 'Balanced & Reliable',
    color: '#7c3aed', glow: '#a78bfa', accentColor: '#c4b5fd',
    lives: 3, maxSpd: 7.5, shootDelay: 13, bulletDmg: 1,
    tripleDefault: false,
    stats: { '\u26A1 Speed': 3, '\uD83D\uDD25 Fire Rate': 3, '\uD83D\uDEE1 Armor': 3, '\uD83D\uDCA5 Power': 3 },
    desc: 'The perfect starter ship. Fast, reliable, and deadly accurate.'
  },
  {
    id: 'titan', name: 'TITAN', tag: 'Heavy Gunship',
    color: '#dc2626', glow: '#f87171', accentColor: '#fca5a5',
    lives: 5, maxSpd: 4.2, shootDelay: 21, bulletDmg: 2,
    tripleDefault: false,
    stats: { '\u26A1 Speed': 1, '\uD83D\uDD25 Fire Rate': 2, '\uD83D\uDEE1 Armor': 5, '\uD83D\uDCA5 Power': 5 },
    desc: 'Near-indestructible hull. Each shot deals double damage.'
  },
  {
    id: 'ghost', name: 'GHOST', tag: 'Stealth Fighter',
    color: '#0891b2', glow: '#22d3ee', accentColor: '#67e8f9',
    lives: 2, maxSpd: 11, shootDelay: 6, bulletDmg: 1,
    tripleDefault: false,
    stats: { '\u26A1 Speed': 5, '\uD83D\uDD25 Fire Rate': 5, '\uD83D\uDEE1 Armor': 1, '\uD83D\uDCA5 Power': 2 },
    desc: 'Blazing speed and rapid fire. One hit can end you \u2014 be careful!'
  },
  {
    id: 'nova', name: 'NOVA', tag: 'Star Cruiser',
    color: '#d97706', glow: '#fbbf24', accentColor: '#fde68a',
    lives: 3, maxSpd: 6, shootDelay: 15, bulletDmg: 1,
    tripleDefault: true,
    stats: { '\u26A1 Speed': 2, '\uD83D\uDD25 Fire Rate': 3, '\uD83D\uDEE1 Armor': 3, '\uD83D\uDCA5 Power': 4 },
    desc: 'Born with triple shot. Shreds formations like no other.'
  },
];

/* ══════════════════════ ROCKET DRAW FUNCTIONS ══════════════════════ */
/* All draw functions: ctx centered at (0,0), bounding box is w x h */

function drawViper(ctx, w, h, rkt, t) {
  t = t || 0;
  const W = w, H = h;
  const bg = ctx.createLinearGradient(-W/3, -H/2, W/3, H/2);
  bg.addColorStop(0, rkt.accentColor);
  bg.addColorStop(.5, rkt.color);
  bg.addColorStop(1, _darken(rkt.color, 40));
  ctx.shadowColor = rkt.glow; ctx.shadowBlur = 20;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(0, -H/2);
  ctx.bezierCurveTo( W/4, -H/4,  W/3,  0,  W/3, H*.28);
  ctx.lineTo( W/3, H*.33); ctx.lineTo(-W/3, H*.33); ctx.lineTo(-W/3, H*.28);
  ctx.bezierCurveTo(-W/3, 0, -W/4, -H/4, 0, -H/2);
  ctx.closePath(); ctx.fill();
  // Sheen
  ctx.fillStyle = 'rgba(255,255,255,.22)';
  ctx.beginPath(); ctx.moveTo(0,-H/2); ctx.bezierCurveTo(W/10,-H/3,W/10,-H/8,0,0); ctx.bezierCurveTo(-W/10,-H/8,-W/10,-H/3,0,-H/2); ctx.fill();
  // Fins
  ctx.fillStyle = _darken(rkt.color, 25); ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.moveTo(-W/3,H*.1); ctx.lineTo(-W*.54,H*.46); ctx.lineTo(-W/3,H*.33); ctx.fill();
  ctx.beginPath(); ctx.moveTo( W/3,H*.1); ctx.lineTo( W*.54,H*.46); ctx.lineTo( W/3,H*.33); ctx.fill();
  // Nozzle
  ctx.fillStyle = '#374151'; ctx.shadowBlur=0;
  ctx.beginPath(); ctx.roundRect(-W*.22, H*.33-2, W*.44, 9, 3); ctx.fill();
  // Window
  ctx.shadowColor = '#60a5fa'; ctx.shadowBlur = 14;
  const wg = ctx.createRadialGradient(-2,-H*.18,1,0,-H*.18,9);
  wg.addColorStop(0,'#dbeafe'); wg.addColorStop(1,'#2563eb');
  ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(0,-H*.18,9,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.5)'; ctx.shadowBlur=0;
  ctx.beginPath(); ctx.arc(-3,-H*.21,3,0,Math.PI*2); ctx.fill();
}

function drawTitan(ctx, w, h, rkt, t) {
  t = t || 0;
  const W = w*1.4, H = h*.85;
  ctx.shadowColor = rkt.glow; ctx.shadowBlur = 22;
  const bg = ctx.createLinearGradient(-W/2, -H/2, W/2, H/2);
  bg.addColorStop(0, rkt.accentColor);
  bg.addColorStop(.5, rkt.color);
  bg.addColorStop(1, _darken(rkt.color,40));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(0,-H*.44);
  ctx.bezierCurveTo(W*.22,-H*.3, W*.4,-H*.1, W*.42, H*.1);
  ctx.lineTo(W*.42, H*.32);
  ctx.bezierCurveTo(W*.42, H*.42, W*.3, H*.44, W*.18, H*.44);
  ctx.lineTo(-W*.18, H*.44);
  ctx.bezierCurveTo(-W*.3, H*.44, -W*.42, H*.42, -W*.42, H*.32);
  ctx.lineTo(-W*.42, H*.1);
  ctx.bezierCurveTo(-W*.4,-H*.1,-W*.22,-H*.3,0,-H*.44);
  ctx.closePath(); ctx.fill();
  // Armor plating lines
  ctx.strokeStyle='rgba(255,255,255,.12)'; ctx.lineWidth=2; ctx.shadowBlur=0;
  ctx.beginPath(); ctx.moveTo(-W*.3,-H*.1); ctx.lineTo(-W*.3,H*.3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo( W*.3,-H*.1); ctx.lineTo( W*.3,H*.3); ctx.stroke();
  // Cockpit
  ctx.shadowColor='#60a5fa'; ctx.shadowBlur=12;
  const wg=ctx.createRadialGradient(0,-H*.18,2,0,-H*.18,11);
  wg.addColorStop(0,'#bfdbfe'); wg.addColorStop(1,'#1d4ed8');
  ctx.fillStyle=wg; ctx.beginPath(); ctx.ellipse(0,-H*.18,11,8,0,0,Math.PI*2); ctx.fill();
  // Dual engine pods
  ctx.shadowColor=rkt.glow; ctx.shadowBlur=10;
  [-W*.27,W*.27].forEach(function(ex) {
    ctx.fillStyle='#1f2937';
    ctx.beginPath(); ctx.roundRect(ex-8,H*.3,16,14,4); ctx.fill();
    const eg=ctx.createRadialGradient(ex,H*.44,0,ex,H*.44,12);
    eg.addColorStop(0,'rgba(249,115,22,.9)'); eg.addColorStop(1,'transparent');
    ctx.fillStyle=eg; ctx.beginPath(); ctx.arc(ex,H*.44,12,0,Math.PI*2); ctx.fill();
  });
  // Front cannon
  ctx.fillStyle=_darken(rkt.color,30); ctx.shadowBlur=0;
  ctx.beginPath(); ctx.roundRect(-5,-H*.52,10,14,3); ctx.fill();
}

function drawGhost(ctx, w, h, rkt, t) {
  t = t || 0;
  const W = w*.8, H = h;
  ctx.shadowColor = rkt.glow; ctx.shadowBlur = 25;
  const bg=ctx.createLinearGradient(-W/2,-H/2,W/2,H/2);
  bg.addColorStop(0,rkt.accentColor); bg.addColorStop(.6,rkt.color); bg.addColorStop(1,_darken(rkt.color,40));
  ctx.fillStyle=bg;
  ctx.beginPath();
  ctx.moveTo(0,-H*.52);
  ctx.lineTo(W*.18,-H*.1); ctx.lineTo(W*.12,H*.32); ctx.lineTo(-W*.12,H*.32); ctx.lineTo(-W*.18,-H*.1);
  ctx.closePath(); ctx.fill();
  // Swept wings
  ctx.fillStyle=rkt.color+'cc'; ctx.shadowBlur=8;
  ctx.beginPath(); ctx.moveTo(-W*.18,-H*.05); ctx.lineTo(-W*.7,H*.25); ctx.lineTo(-W*.55,H*.32); ctx.lineTo(-W*.12,H*.1); ctx.fill();
  ctx.beginPath(); ctx.moveTo( W*.18,-H*.05); ctx.lineTo( W*.7,H*.25); ctx.lineTo( W*.55,H*.32); ctx.lineTo( W*.12,H*.1); ctx.fill();
  // Energy core (pulsing)
  const pulse=Math.sin(t*3)*.15+.85;
  ctx.shadowColor=rkt.glow; ctx.shadowBlur=20*pulse;
  const eg=ctx.createRadialGradient(0,0,0,0,0,8*pulse);
  eg.addColorStop(0,'rgba(255,255,255,.9)'); eg.addColorStop(.5,rkt.glow+'cc'); eg.addColorStop(1,'transparent');
  ctx.fillStyle=eg; ctx.beginPath(); ctx.arc(0,0,8*pulse,0,Math.PI*2); ctx.fill();
  // Engine stripe
  ctx.fillStyle='rgba(255,255,255,.15)'; ctx.shadowBlur=0;
  ctx.beginPath(); ctx.moveTo(-W*.08,H*.2); ctx.lineTo(W*.08,H*.2); ctx.lineTo(W*.05,H*.35); ctx.lineTo(-W*.05,H*.35); ctx.fill();
  // Nozzle
  ctx.fillStyle='#1f2937';
  ctx.beginPath(); ctx.roundRect(-W*.1,H*.32,W*.2,10,3); ctx.fill();
}

function drawNova(ctx, w, h, rkt, t) {
  t = t || 0;
  const S = Math.min(w, h) * .88;
  ctx.shadowColor = rkt.glow; ctx.shadowBlur = 25;
  const bg=ctx.createRadialGradient(0,-S*.05,0,0,0,S*.5);
  bg.addColorStop(0,rkt.accentColor); bg.addColorStop(.5,rkt.color); bg.addColorStop(1,_darken(rkt.color,40));
  ctx.fillStyle=bg;
  ctx.beginPath();
  ctx.moveTo(0,-S*.52); ctx.lineTo(S*.32,-S*.1); ctx.lineTo(S*.18,S*.38); ctx.lineTo(-S*.18,S*.38); ctx.lineTo(-S*.32,-S*.1);
  ctx.closePath(); ctx.fill();
  // 4 wing spikes
  ctx.fillStyle=rkt.color+'bb'; ctx.shadowBlur=10;
  var spikes=[[-S*.32,-S*.1,-S*.65,S*.05,-S*.35,S*.1],[S*.32,-S*.1,S*.65,S*.05,S*.35,S*.1]];
  spikes.forEach(function(sp){ ctx.beginPath(); ctx.moveTo(sp[0],sp[1]); ctx.lineTo(sp[2],sp[3]); ctx.lineTo(sp[4],sp[5]); ctx.fill(); });
  // Glowing crystal core
  const pulse=Math.sin(t*2)*.2+.8;
  ctx.shadowColor=rkt.glow; ctx.shadowBlur=30*pulse;
  const cg=ctx.createRadialGradient(0,-S*.05,0,0,-S*.05,S*.22*pulse);
  cg.addColorStop(0,'rgba(255,255,255,.95)'); cg.addColorStop(.4,rkt.glow+'dd'); cg.addColorStop(1,'transparent');
  ctx.fillStyle=cg; ctx.beginPath(); ctx.arc(0,-S*.05,S*.22*pulse,0,Math.PI*2); ctx.fill();
  // Star lines
  ctx.strokeStyle='rgba(255,255,255,.25)'; ctx.lineWidth=1.5; ctx.shadowBlur=0;
  for(var i=0;i<4;i++){
    var a=(i/4)*Math.PI*2-Math.PI/4;
    ctx.beginPath(); ctx.moveTo(0,-S*.05); ctx.lineTo(Math.cos(a)*S*.3,Math.sin(a)*S*.3+(-S*.05)); ctx.stroke();
  }
  // Engine at bottom
  ctx.fillStyle='#1f2937'; ctx.beginPath(); ctx.roundRect(-S*.12,S*.3,S*.24,12,4); ctx.fill();
  const eg=ctx.createRadialGradient(0,S*.38,0,0,S*.38,S*.18);
  eg.addColorStop(0,'rgba(253,230,138,.9)'); eg.addColorStop(.5,'rgba(245,158,11,.4)'); eg.addColorStop(1,'transparent');
  ctx.fillStyle=eg; ctx.beginPath(); ctx.arc(0,S*.38,S*.18,0,Math.PI*2); ctx.fill();
}

function _darken(hex, amt) {
  const n=parseInt(hex.replace('#',''),16);
  return 'rgb('+Math.max(0,(n>>16)-amt)+','+Math.max(0,((n>>8)&0xff)-amt)+','+Math.max(0,(n&0xff)-amt)+')';
}

function _lighten(hex, amt) {
  const n=parseInt(hex.replace('#',''),16);
  return 'rgb('+Math.min(255,Math.max(0,(n>>16)+amt))+','+Math.min(255,Math.max(0,((n>>8)&0xff)+amt))+','+Math.min(255,Math.max(0,(n&0xff)+amt))+')';
}

const DRAW_FNS = { viper:drawViper, titan:drawTitan, ghost:drawGhost, nova:drawNova };

/* ══════════════════════ AUDIO ══════════════════════ */
class AudioManager {
  constructor() {
    this.ctx = null;
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(_) {}
  }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }
  _osc(type,f0,f1,dur,vol) {
    vol = vol || 0.13;
    if(!this.ctx) return;
    const o=this.ctx.createOscillator(),g=this.ctx.createGain();
    o.connect(g);g.connect(this.ctx.destination);
    o.type=type; o.frequency.setValueAtTime(f0,this.ctx.currentTime);
    if(f1!==f0) o.frequency.exponentialRampToValueAtTime(f1,this.ctx.currentTime+dur);
    g.gain.setValueAtTime(vol,this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001,this.ctx.currentTime+dur);
    o.start();o.stop(this.ctx.currentTime+dur);
  }
  _noise(dur,cutoff,vol) {
    cutoff = cutoff || 400; vol = vol || 0.25;
    if(!this.ctx) return;
    const sr=this.ctx.sampleRate,buf=this.ctx.createBuffer(1,sr*dur,sr),d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,1.5);
    const src=this.ctx.createBufferSource(),filt=this.ctx.createBiquadFilter(),g=this.ctx.createGain();
    filt.type='lowpass';filt.frequency.value=cutoff;
    src.buffer=buf;src.connect(filt);filt.connect(g);g.connect(this.ctx.destination);
    g.gain.setValueAtTime(vol,this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001,this.ctx.currentTime+dur);
    src.start();src.stop(this.ctx.currentTime+dur);
  }
  shoot()     { this._osc('square',820,320,0.09,0.07); }
  explosion() { this._noise(0.38,260,0.28); }
  hit()       { this._osc('sawtooth',150,45,0.24,0.18); }
  powerup()   { [350,550,820].forEach((f,i)=>setTimeout(()=>this._osc('sine',f,f,0.15,0.12),i*90)); }
  levelup()   { [280,380,500,720].forEach((f,i)=>setTimeout(()=>this._osc('sine',f,f,0.2,0.17),i*120)); }
  boss()      { this._noise(0.6,180,0.35); this._osc('sawtooth',80,60,0.6,0.2); }
}

/* ══════════════════════ PARTICLE ══════════════════════ */
class Particle {
  constructor(x,y,opts) {
    opts = opts || {};
    const speed   = opts.speed   !== undefined ? opts.speed   : 5;
    const upBias  = opts.upBias  !== undefined ? opts.upBias  : 0;
    const decay   = opts.decay   !== undefined ? opts.decay   : 0.025;
    const size    = opts.size    !== undefined ? opts.size    : 3;
    const color   = opts.color   !== undefined ? opts.color   : '#f97316';
    const gravity = opts.gravity !== undefined ? opts.gravity : 0.08;
    const glow    = opts.glow    !== undefined ? opts.glow    : false;
    this.x=x; this.y=y;
    this.vx=(Math.random()-.5)*speed;
    this.vy=(Math.random()-.5)*speed-upBias;
    this.life=1; this.decay=decay+Math.random()*.02;
    this.size=size; this.color=color; this.gravity=gravity; this.glow=glow;
  }
  update() { this.x+=this.vx; this.y+=this.vy; this.vy+=this.gravity; this.vx*=.97; this.life-=this.decay; }
  draw(ctx) {
    if(this.life<=0) return;
    ctx.save(); ctx.globalAlpha=Math.max(0,this.life);
    if(this.glow){ctx.shadowColor=this.color;ctx.shadowBlur=8;}
    ctx.fillStyle=this.color;
    ctx.beginPath(); ctx.arc(this.x,this.y,Math.max(.1,this.size*this.life),0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  dead() { return this.life<=0; }
}

/* ══════════════════════ STAR ══════════════════════ */
class Star {
  constructor(W,H){ this.W=W;this.H=H;this.reset();this.y=Math.random()*H; }
  reset(){ this.x=Math.random()*this.W; this.y=-4; this.spd=Math.random()*1.3+.2; this.r=Math.random()*1.5+.3; this.bri=Math.random()*.8+.2; this.tw=Math.random()*Math.PI*2; this.tws=Math.random()*.04+.01; }
  update(){ this.y+=this.spd; this.tw+=this.tws; if(this.y>this.H+4)this.reset(); }
  draw(ctx){
    const a=this.bri*(.65+.35*Math.sin(this.tw));
    ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='#c8d8ff';
    ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fill();
    if(this.r>1.2){ ctx.strokeStyle='#c8d8ff'; ctx.lineWidth=.5; ctx.beginPath(); ctx.moveTo(this.x-this.r*2,this.y); ctx.lineTo(this.x+this.r*2,this.y); ctx.moveTo(this.x,this.y-this.r*2); ctx.lineTo(this.x,this.y+this.r*2); ctx.stroke(); }
    ctx.restore();
  }
}

/* ══════════════════════ ROCKET (PLAYER) ══════════════════════ */
class Rocket {
  constructor(W,H,rktConfig) {
    this.W=W; this.H=H; this.cfg=rktConfig;
    this.w=48; this.h=64;
    this.x=W/2; this.y=H-95;
    this.vx=0; this.maxSpd=rktConfig.maxSpd;
    this.tilt=0;
    this.lives=rktConfig.lives; this.maxLives=rktConfig.lives;
    this.invuln=false; this.invTimer=0;
    this.shield=false; this.shieldTimer=0;
    this.triple=rktConfig.tripleDefault||false; this.tripleTimer=0;
    this.rapid=false; this.rapidTimer=0;
    this.cooldown=0; this.shootDelay=rktConfig.shootDelay;
    this.bulletDmg=rktConfig.bulletDmg||1;
    this.thruster=[]; this.shieldAngle=0;
  }

  update(keys,mob) {
    const left  = keys['ArrowLeft'] ||keys['a']||keys['A']||mob.left;
    const right = keys['ArrowRight']||keys['d']||keys['D']||mob.right;
    const analog = mob.analog || 0;

    const dir = left ? -1 : right ? 1 : analog;
    if(dir !== 0) { this.vx=Math.max(-this.maxSpd,Math.min(this.maxSpd,this.vx+dir*.8)); this.tilt=Math.max(-20,Math.min(20,this.tilt+dir*2.5)); }
    else { this.vx*=.82; this.tilt*=.87; }

    this.x=Math.max(this.w/2,Math.min(this.W-this.w/2,this.x+this.vx));
    if(this.invuln&&--this.invTimer<=0) this.invuln=false;
    if(this.shield&&--this.shieldTimer<=0) this.shield=false;
    if(this.triple&&!this.cfg.tripleDefault&&--this.tripleTimer<=0) this.triple=false;
    if(this.rapid&&--this.rapidTimer<=0){ this.rapid=false; this.shootDelay=this.cfg.shootDelay; }
    if(this.cooldown>0) this.cooldown--;
    this.shieldAngle+=.04;

    if(Math.random()<.55){
      const cols=['#f97316','#fbbf24','#ef4444','rgba(255,255,255,.5)'];
      this.thruster.push(new Particle(this.x+(Math.random()-.5)*13,this.y+this.h/2-5,
        {speed:2.5,upBias:-3.5,decay:.045+Math.random()*.04,size:Math.random()*5+2,
         color:cols[Math.floor(Math.random()*cols.length)],gravity:.04,glow:true}));
    }
    this.thruster=this.thruster.filter(function(p){p.update();return !p.dead();});
  }

  shoot() {
    if(this.cooldown>0) return null;
    this.cooldown=this.rapid?7:this.shootDelay;
    const bullets=[];
    if(this.triple){
      bullets.push(new Bullet(this.x-17,this.y-this.h/2,-.27,this.bulletDmg,this.cfg));
      bullets.push(new Bullet(this.x,   this.y-this.h/2, 0,  this.bulletDmg,this.cfg));
      bullets.push(new Bullet(this.x+17,this.y-this.h/2, .27,this.bulletDmg,this.cfg));
    } else {
      bullets.push(new Bullet(this.x,this.y-this.h/2,0,this.bulletDmg,this.cfg));
    }
    return bullets;
  }

  hit() {
    if(this.invuln) return false;
    if(this.shield){this.shield=false;this.shieldTimer=0;return false;}
    this.lives--;
    this.invuln=true; this.invTimer=115;
    return true;
  }

  draw(ctx) {
    this.thruster.forEach(function(p){p.draw(ctx);});
    if(this.invuln&&Math.floor(Date.now()/85)%2===0) return;
    ctx.save();
    ctx.translate(this.x,this.y);
    ctx.rotate(this.tilt*Math.PI/180);

    if(this.shield){
      ctx.save();
      const sg=ctx.createRadialGradient(0,0,20,0,0,50);
      sg.addColorStop(0,'rgba(96,165,250,0)'); sg.addColorStop(.75,'rgba(96,165,250,.18)'); sg.addColorStop(1,'rgba(96,165,250,.65)');
      ctx.fillStyle=sg; ctx.beginPath(); ctx.arc(0,0,50,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='rgba(96,165,250,.85)'; ctx.lineWidth=2; ctx.shadowColor='#60a5fa'; ctx.shadowBlur=18;
      ctx.beginPath(); ctx.arc(0,0,50,0,Math.PI*2); ctx.stroke();
      const sx=Math.cos(this.shieldAngle)*50,sy=Math.sin(this.shieldAngle)*50;
      ctx.fillStyle='#93c5fd'; ctx.shadowBlur=12; ctx.beginPath(); ctx.arc(sx,sy,4,0,Math.PI*2); ctx.fill();
      ctx.restore();
    }

    const drawFn = DRAW_FNS[this.cfg.id] || drawViper;
    ctx.shadowBlur=0;
    drawFn(ctx, this.w, this.h, this.cfg, Date.now()*.001);

    ctx.restore();
  }

  hitbox() { return {x:this.x-this.w/3,y:this.y-this.h/2,w:this.w*.67,h:this.h}; }
}

/* ══════════════════════ BULLET ══════════════════════ */
class Bullet {
  constructor(x,y,angle,dmg,cfg) {
    angle = angle || 0; dmg = dmg || 1;
    this.x=x; this.y=y; this.vx=(angle||0)*10; this.vy=-13;
    this.dmg=dmg; this.trail=[];
    this.color=(cfg && cfg.glow)||'#a78bfa';
    this.size=dmg>1?3.5:2.5;
  }
  update() { this.trail.push({x:this.x,y:this.y}); if(this.trail.length>9)this.trail.shift(); this.x+=this.vx; this.y+=this.vy; }
  draw(ctx) {
    const color=this.color;
    this.trail.forEach(function(p,i){
      ctx.save(); ctx.globalAlpha=(i/9)*.4; ctx.fillStyle=color; ctx.shadowColor=color; ctx.shadowBlur=5;
      ctx.fillRect(p.x-1.5,p.y-3,3,6); ctx.restore();
    });
    ctx.save(); ctx.shadowColor=this.color; ctx.shadowBlur=18;
    const g=ctx.createLinearGradient(this.x,this.y+12,this.x,this.y-12);
    g.addColorStop(0,'#4c1d95'); g.addColorStop(.5,this.color); g.addColorStop(1,'#ede9fe');
    ctx.fillStyle=g;
    const h=this.size>2.5?22:18;
    ctx.beginPath(); ctx.roundRect(this.x-this.size,this.y-h/2,this.size*2,h,this.size); ctx.fill();
    ctx.restore();
  }
  offscreen(W) { return this.y<-25||this.x<-25||this.x>W+25; }
  hitbox() { return {x:this.x-3,y:this.y-10,w:6,h:20}; }
}

/* ══════════════════════ METEOR ══════════════════════ */
const MT = {
  sm:{ r:13,hp:1,score:10,col:'#9e7a52',spd:2.8 },
  md:{ r:23,hp:2,score:25,col:'#7a4f34',spd:2.0 },
  lg:{ r:40,hp:4,score:50,col:'#4a2e1e',spd:1.3 },
  gn:{ r:60,hp:8,score:100,col:'#2d1a0e',spd:.85 },
};

class Meteor {
  constructor(W,H,level,forceType) {
    this.W=W; this.H=H;
    const r=Math.random();
    let type;
    if(forceType) type=forceType;
    else if(level<3)  type=r<.72?'sm':'md';
    else if(level<6)  type=r<.38?'sm':r<.78?'md':'lg';
    else if(level<10) type=r<.18?'sm':r<.55?'md':r<.88?'lg':'gn';
    else              type=r<.1?'sm':r<.4?'md':r<.75?'lg':'gn';
    this.type=type;
    const t=MT[type];
    this.radius=t.r+Math.random()*t.r*.35;
    this.hp=t.hp; this.maxHp=t.hp; this.score=t.score; this.baseCol=t.col;
    this.spd=t.spd*(1+(level-1)*.07);
    this.x=Math.random()*(W-this.radius*2)+this.radius;
    this.y=-this.radius-12;
    this.vx=(Math.random()-.5)*1.8; this.vy=this.spd;
    this.angle=Math.random()*Math.PI*2; this.rotSpd=(Math.random()-.5)*.05;
    this.pts=this._shape(); this.fireTrail=[]; this.hitFlash=0;
    this.isBoss=false;
  }
  _shape() {
    const n=8+Math.floor(Math.random()*5);
    const rad=this.radius;
    return Array.from({length:n},function(_,i){ const a=(i/n)*Math.PI*2,v=.55+Math.random()*.45; return{x:Math.cos(a)*rad*v,y:Math.sin(a)*rad*v}; });
  }
  update() {
    this.x+=this.vx; this.y+=this.vy; this.angle+=this.rotSpd;
    if(this.x-this.radius<0||this.x+this.radius>this.W) this.vx*=-1;
    if(this.hitFlash>0) this.hitFlash--;
    if(Math.random()<.32){
      this.fireTrail.push(new Particle(this.x+(Math.random()-.5)*this.radius*.8,this.y+this.radius*.5,
        {speed:.8,upBias:-1.5,decay:.055,size:Math.random()*3+1,color:Math.random()<.5?'#f97316':'#fbbf24',gravity:-.04,glow:true}));
    }
    this.fireTrail=this.fireTrail.filter(function(p){p.update();return !p.dead();});
  }
  hit(dmg) { dmg=dmg||1; this.hp-=dmg; this.hitFlash=10; return this.hp<=0; }
  draw(ctx) {
    this.fireTrail.forEach(function(p){p.draw(ctx);});
    ctx.save(); ctx.translate(this.x,this.y); ctx.rotate(this.angle);
    if(this.hitFlash>0){ctx.shadowColor='#ff4500';ctx.shadowBlur=28;}
    else if(this.isBoss){ctx.shadowColor='#dc2626';ctx.shadowBlur=18;}
    const g=ctx.createRadialGradient(0,0,0,0,0,this.radius);
    g.addColorStop(0,_lighten(this.baseCol,48)); g.addColorStop(.55,this.baseCol); g.addColorStop(1,_darken(this.baseCol,30));
    ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(this.pts[0].x,this.pts[0].y); this.pts.forEach(function(p){ctx.lineTo(p.x,p.y);}); ctx.closePath(); ctx.fill();
    // Craters
    ctx.shadowBlur=0; ctx.fillStyle='rgba(0,0,0,.3)';
    for(let i=0;i<Math.floor(this.radius/14);i++){ const cr=this.radius*.09+Math.random()*this.radius*.09,cx=(Math.random()-.5)*this.radius*.7,cy=(Math.random()-.5)*this.radius*.7; ctx.beginPath();ctx.arc(cx,cy,cr,0,Math.PI*2);ctx.fill(); }
    ctx.fillStyle='rgba(255,255,255,.1)'; ctx.beginPath();ctx.arc(-this.radius*.3,-this.radius*.3,this.radius*.3,0,Math.PI*2);ctx.fill();
    // HP bar
    if(this.type==='lg'||this.type==='gn'||this.isBoss){
      ctx.rotate(-this.angle);
      const bw=this.radius*2,bh=6,bx=-this.radius,by=-this.radius-15;
      ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.roundRect(bx,by,bw,bh,2);ctx.fill();
      const f=this.hp/this.maxHp,hc=f>.6?'#10b981':f>.3?'#f59e0b':'#ef4444';
      ctx.fillStyle=hc;ctx.shadowColor=hc;ctx.shadowBlur=6;ctx.beginPath();ctx.roundRect(bx,by,bw*f,bh,2);ctx.fill();
    }
    ctx.restore();
  }
  offscreen() { return this.y-this.radius>this.H+20; }
  hitbox() { const r=this.radius*.78;return{x:this.x-r,y:this.y-r,w:r*2,h:r*2}; }
}

/* ══════════════════════ POWERUP ══════════════════════ */
const PU_TYPES=[
  {id:'shield',icon:'\uD83D\uDEE1\uFE0F',color:'#60a5fa',label:'SHIELD'},
  {id:'triple',icon:'\uD83D\uDD31',color:'#f59e0b',label:'TRIPLE SHOT'},
  {id:'life',  icon:'\u2764\uFE0F',color:'#f87171',label:'EXTRA LIFE'},
  {id:'rapid', icon:'\u26A1',color:'#fde047',label:'RAPID FIRE'},
];

class PowerUp {
  constructor(x,y){
    this.x=x;this.y=y;
    const t=PU_TYPES[Math.floor(Math.random()*PU_TYPES.length)];
    Object.assign(this,t);
    this.vy=1.4;this.ang=0;this.r=20;this.life=320;
  }
  update(){ this.y+=this.vy;this.ang+=.05;this.life--; }
  draw(ctx){
    ctx.save(); ctx.translate(this.x,this.y); ctx.globalAlpha=this.life<80?this.life/80:1;
    ctx.shadowColor=this.color;ctx.shadowBlur=22;ctx.strokeStyle=this.color;ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(0,0,this.r+5+Math.sin(this.ang*2)*3,0,Math.PI*2);ctx.stroke();
    const g=ctx.createRadialGradient(0,0,0,0,0,this.r);g.addColorStop(0,this.color+'55');g.addColorStop(1,this.color+'11');
    ctx.fillStyle=g;ctx.shadowBlur=0;ctx.beginPath();ctx.arc(0,0,this.r,0,Math.PI*2);ctx.fill();
    const dx=Math.cos(this.ang)*(this.r+5),dy=Math.sin(this.ang)*(this.r+5);
    ctx.fillStyle=this.color;ctx.shadowColor=this.color;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(dx,dy,3,0,Math.PI*2);ctx.fill();
    ctx.shadowBlur=0;ctx.font=this.r+'px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(this.icon,0,1);
    ctx.restore();
  }
  offscreen(H){ return this.y>H+50||this.life<=0; }
  hitbox(){ return{x:this.x-this.r,y:this.y-this.r,w:this.r*2,h:this.r*2}; }
}

/* ══════════════════════ GAME ══════════════════════ */
class Game {
  constructor() {
    this.cvs=document.getElementById('c');
    this.ctx=this.cvs.getContext('2d');
    this.audio=new AudioManager();
    this.W=0; this.H=0;
    this.resize();
    window.addEventListener('resize',()=>this.resize());

    this.state='start';
    this.score=0; this.best=parseInt(localStorage.getItem('mb_best')||'0');
    this.level=1; this.killed=0;
    this.rocket=null;
    this.bullets=[]; this.meteors=[]; this.particles=[]; this.powerUps=[];
    this.stars=[];
    this.keys={}; this.mob={left:false,right:false,shoot:false,analog:0};
    this.frame=0; this.spawnRate=90; this.spawnTimer=0;
    this.nextLvlScore=200;
    this.combo=0; this.comboTimer=0;
    this.raf=null;

    this.boss=null; this.nextBossLevel=5;
    this.warnTimer=0;

    this.selIdx=0;
    this.prevRaf=null;
    this.prevT=0;

    this._buildStars();
    this._bindEvents();
    this._initSelect();
    this._updateBestHint();
    this._idle();
  }

  resize() {
    this.W=this.cvs.width=window.innerWidth;
    this.H=this.cvs.height=window.innerHeight;
    this._buildStars();
    if(this.rocket){this.rocket.W=this.W;this.rocket.H=this.H;this.rocket.y=this.H-95;}
  }

  _buildStars(){ this.stars=Array.from({length:165},()=>new Star(this.W,this.H)); }

  /* ── Select screen ── */
  _initSelect() {
    this._updateSelectUI();
    document.getElementById('sel-prev').addEventListener('click',()=>this._selChange(-1));
    document.getElementById('sel-next').addEventListener('click',()=>this._selChange(+1));
    document.getElementById('btn-launch').addEventListener('click',()=>this.start());
    document.getElementById('btn-back-start').addEventListener('click',()=>{ this._stopPrev(); this._showScreen('start'); });

    let sx=0;
    const pc=document.getElementById('prev-cvs');
    pc.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
    pc.addEventListener('touchend',(e)=>{
      const dx=e.changedTouches[0].clientX-sx;
      if(Math.abs(dx)>30) this._selChange(dx<0?1:-1);
    },{passive:true});
  }

  _selChange(dir) {
    this.selIdx=(this.selIdx+dir+ROCKETS.length)%ROCKETS.length;
    this._updateSelectUI();
  }

  _updateSelectUI() {
    const rkt=ROCKETS[this.selIdx];
    document.getElementById('sel-name').textContent=rkt.name;
    document.getElementById('sel-name').style.color=rkt.color;
    document.getElementById('sel-tag').textContent=rkt.tag;
    document.getElementById('prev-glow').style.boxShadow='0 0 40px '+rkt.glow+'66';
    document.getElementById('prev-glow').style.borderColor=rkt.glow+'55';

    const statsEl=document.getElementById('sel-stats');
    statsEl.innerHTML='';
    const maxStat=5;
    Object.entries(rkt.stats).forEach(([label,val])=>{
      const row=document.createElement('div');
      row.className='flex items-center gap-2';
      row.innerHTML='<span class="text-gray-400 w-28 text-xs">'+label+'</span>'
        +'<div class="flex-1 h-1.5 rounded-full" style="background:rgba(255,255,255,.08)">'
        +'<div class="stat-fill h-full rounded-full" style="width:'+((val/maxStat)*100)+'%;background:'+rkt.color+';box-shadow:0 0 8px '+rkt.glow+'"></div>'
        +'</div>'
        +'<span class="text-gray-500 text-xs w-4">'+val+'</span>';
      statsEl.appendChild(row);
    });

    const dots=document.getElementById('sel-dots');
    dots.innerHTML='';
    ROCKETS.forEach((_,i)=>{
      const d=document.createElement('div');
      d.className='w-2 h-2 rounded-full transition-all duration-300';
      d.style.background=i===this.selIdx?rkt.color:'rgba(255,255,255,.2)';
      d.style.boxShadow=i===this.selIdx?'0 0 8px '+rkt.glow:'none';
      d.style.transform=i===this.selIdx?'scale(1.3)':'scale(1)';
      dots.appendChild(d);
    });
  }

  _startPrev() {
    const pc=document.getElementById('prev-cvs');
    const pctx=pc.getContext('2d');
    const self=this;
    const animate=()=>{
      self.prevT+=0.02;
      const rkt=ROCKETS[self.selIdx];
      const W=pc.width,H=pc.height;
      pctx.clearRect(0,0,W,H);
      const bg=pctx.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.6);
      bg.addColorStop(0,rkt.glow+'22'); bg.addColorStop(1,rkt.color+'05');
      pctx.fillStyle='#0a0a1f'; pctx.fillRect(0,0,W,H);
      pctx.fillStyle=bg; pctx.fillRect(0,0,W,H);
      for(let i=0;i<20;i++){
        const sx=((i*1234567)%W+W)%W,sy=((i*7654321)%H+H)%H;
        pctx.fillStyle='rgba(255,255,255,'+(0.2+Math.sin(self.prevT+i)*.15)+')';
        pctx.beginPath();pctx.arc(sx,sy,0.8,0,Math.PI*2);pctx.fill();
      }
      const floatY=Math.sin(self.prevT*1.2)*10;
      const floatR=Math.sin(self.prevT*.5)*5;
      pctx.save();
      pctx.translate(W/2,H/2+floatY);
      pctx.rotate(floatR*Math.PI/180);
      const tg=pctx.createRadialGradient(0,35,0,0,35,28);
      tg.addColorStop(0,'rgba(249,115,22,.8)'); tg.addColorStop(.5,'rgba(234,88,12,.3)'); tg.addColorStop(1,'transparent');
      pctx.fillStyle=tg; pctx.beginPath();pctx.arc(0,35,28,0,Math.PI*2);pctx.fill();
      const drawFn=DRAW_FNS[rkt.id]||drawViper;
      drawFn(pctx,62,78,rkt,self.prevT);
      pctx.restore();
      self.prevRaf=requestAnimationFrame(animate);
    };
    animate();
  }

  _stopPrev() {
    if(this.prevRaf){cancelAnimationFrame(this.prevRaf);this.prevRaf=null;}
  }

  showSelect() {
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=null;}
    this.state='select';
    this._showScreen('select');
    this._stopPrev(); this.prevT=0; this._startPrev();
  }

  /* ── Bind events ── */
  _bindEvents() {
    window.addEventListener('keydown',e=>{
      this.keys[e.key]=true;
      if(e.key===' '){e.preventDefault();if(this.state==='playing')this._tryShoot();}
      if((e.key==='p'||e.key==='P')&&(this.state==='playing'||this.state==='paused'))this.togglePause();
    });
    window.addEventListener('keyup',e=>{this.keys[e.key]=false;});

    document.getElementById('btn-to-select').addEventListener('click',()=>this.showSelect());
    document.getElementById('btn-restart').addEventListener('click',()=>this.start());
    document.getElementById('btn-menu').addEventListener('click',()=>this.showStart());
    document.getElementById('btn-resume').addEventListener('click',()=>this.togglePause());

    // Virtual joystick
    const joyZone=document.getElementById('joy-zone');
    const ring=document.getElementById('joystick-ring');
    const thumb=document.getElementById('joystick-thumb');
    let joyActive=false,joyOriginX=0,joyOriginY=0;
    const MAX_DRAG=55;

    const joyStart=(cx,cy)=>{
      joyActive=true; joyOriginX=cx; joyOriginY=cy;
      ring.style.display='block'; thumb.style.display='block';
      ring.style.left=cx+'px'; ring.style.top=cy+'px';
      thumb.style.left=cx+'px'; thumb.style.top=cy+'px';
    };
    const joyMove=(cx,cy)=>{
      if(!joyActive) return;
      const dx=cx-joyOriginX, dy=cy-joyOriginY;
      const dist=Math.sqrt(dx*dx+dy*dy);
      const clamp=Math.min(dist,MAX_DRAG);
      const nx=dx/Math.max(dist,1);
      const tx=joyOriginX+nx*clamp, ty=joyOriginY+(dy/Math.max(dist,1))*clamp;
      thumb.style.left=tx+'px'; thumb.style.top=ty+'px';
      this.mob.analog=Math.max(-1,Math.min(1,dx/MAX_DRAG));
    };
    const joyEnd=()=>{ joyActive=false; ring.style.display='none'; thumb.style.display='none'; this.mob.analog=0; };

    joyZone.addEventListener('touchstart',e=>{e.preventDefault();const t=e.changedTouches[0];joyStart(t.clientX,t.clientY);},{passive:false});
    joyZone.addEventListener('touchmove', e=>{e.preventDefault();const t=e.changedTouches[0];joyMove(t.clientX,t.clientY);},{passive:false});
    joyZone.addEventListener('touchend',  e=>{e.preventDefault();joyEnd();},{passive:false});

    const shootZone=document.getElementById('shoot-zone');
    const shootBtn=document.getElementById('btn-shoot-mob');
    const shootHold=e=>{e.preventDefault();this.mob.shoot=true;if(this.state==='playing')this._tryShoot();};
    const shootUp  =e=>{e.preventDefault();this.mob.shoot=false;};
    shootZone.addEventListener('touchstart',shootHold,{passive:false});
    shootZone.addEventListener('touchend',  shootUp,  {passive:false});
    shootBtn.addEventListener ('touchstart',shootHold,{passive:false});
    shootBtn.addEventListener ('touchend',  shootUp,  {passive:false});
    shootBtn.addEventListener ('mousedown', ()=>{this.mob.shoot=true;if(this.state==='playing')this._tryShoot();});
    shootBtn.addEventListener ('mouseup',   ()=>{this.mob.shoot=false;});

    setInterval(()=>{if(this.mob.shoot&&this.state==='playing')this._tryShoot();},200);
  }

  _tryShoot() {
    if(!this.rocket) return;
    const bs=this.rocket.shoot();
    if(bs){this.bullets.push(...bs);this.audio.resume();this.audio.shoot();}
  }

  /* ── Screen helpers ── */
  _showScreen(name) {
    document.getElementById('overlay').style.display='flex';
    ['start','select','over','pause'].forEach(s=>{
      const el=document.getElementById('scr-'+s);
      if(!el) return;
      if(s==='start'||s==='over'||s==='pause'){
        el.classList.toggle('hidden', s!==name);
      } else {
        // scr-select uses inline style
        el.style.display = s===name ? '' : 'none';
      }
    });
  }
  _hideOverlay() { document.getElementById('overlay').style.display='none'; }

  /* ── Game flow ── */
  showStart() {
    this._stopPrev();
    this.state='start';
    this._showScreen('start');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('combo').classList.add('hidden');
    document.getElementById('mob-ctrl').style.display='none';
    document.getElementById('boss-bar').classList.add('hidden');
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=null;}
    this._idle();
  }

  start() {
    this._stopPrev();
    this.audio.resume();
    this.state='playing';
    this.score=0;this.level=1;this.killed=0;
    this.bullets=[];this.meteors=[];this.particles=[];this.powerUps=[];
    this.frame=0;this.spawnTimer=0;this.spawnRate=88;
    this.nextLvlScore=200;this.combo=0;this.comboTimer=0;
    this.boss=null;this.nextBossLevel=5;this.warnTimer=0;

    this.rocket=new Rocket(this.W,this.H,ROCKETS[this.selIdx]);
    this._hideOverlay();
    document.getElementById('hud').classList.remove('hidden');
    document.getElementById('combo').classList.add('hidden');
    document.getElementById('boss-bar').classList.add('hidden');
    document.getElementById('danger-flash').classList.remove('flashing');

    const isMobile=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||window.innerWidth<768;
    document.getElementById('mob-ctrl').style.display=isMobile?'block':'none';

    this._updateHUD();
    if(this.raf)cancelAnimationFrame(this.raf);
    this._loop();
  }

  _gameOver() {
    this.state='gameover';
    const isNew=this.score>this.best;
    if(isNew){this.best=this.score;localStorage.setItem('mb_best',this.best);}
    document.getElementById('go-score').textContent=this.score.toLocaleString();
    document.getElementById('go-level').textContent=this.level;
    document.getElementById('go-meteors').textContent=this.killed;
    document.getElementById('go-ship').textContent=ROCKETS[this.selIdx].name;
    document.getElementById('go-ship').style.color=ROCKETS[this.selIdx].color;
    document.getElementById('go-best').textContent=this.best.toLocaleString();
    document.getElementById('go-newrec').classList.toggle('hidden',!isNew);
    this._showScreen('over');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('combo').classList.add('hidden');
    document.getElementById('mob-ctrl').style.display='none';
    document.getElementById('boss-bar').classList.add('hidden');
    document.getElementById('danger-flash').classList.remove('flashing');
    this._updateBestHint();
  }

  togglePause() {
    if(this.state==='playing'){
      this.state='paused';
      this._showScreen('pause');
    } else if(this.state==='paused'){
      this.state='playing';
      this._hideOverlay();
      this._loop();
    }
  }

  /* ── Idle loop ── */
  _idle() {
    const self=this;
    const draw=()=>{
      if(self.state==='playing') return;
      self._drawBg();
      self.raf=requestAnimationFrame(draw);
    };
    draw();
  }

  /* ── Main loop ── */
  _loop() {
    if(this.state!=='playing') return;
    this.frame++;
    this._drawBg();

    // Spawn meteors (skip if boss active)
    if(!this.boss){
      if(++this.spawnTimer>=this.spawnRate){
        this.spawnTimer=0;
        this.meteors.push(new Meteor(this.W,this.H,this.level));
        if(this.level>4&&Math.random()<.32) this.meteors.push(new Meteor(this.W,this.H,this.level));
      }
    }

    // Held spacebar auto-shoot
    if(this.keys[' ']&&this.frame%13===0) this._tryShoot();

    // Rocket update
    this.rocket.update(this.keys,this.mob);

    // Bullets
    this.bullets=this.bullets.filter(b=>{b.update();return !b.offscreen(this.W);});

    // Meteors + collisions
    const toAdd=[];
    this.meteors=this.meteors.filter(m=>{
      m.update();
      // Bullet hit
      for(let bi=this.bullets.length-1;bi>=0;bi--){
        if(this._hit(this.bullets[bi].hitbox(),m.hitbox())){
          const dmg=this.bullets[bi].dmg;
          this.bullets.splice(bi,1);
          if(m.hit(dmg)){
            this._explode(m.x,m.y,m.radius,m.baseCol);
            this._addScore(m.score,m.x,m.y);
            this.killed++;
            this.audio.resume();this.audio.explosion();
            if(m.isBoss){
              document.getElementById('boss-bar').classList.add('hidden');
              this.boss=null;
            }
            // Split
            if(m.type==='gn'||m.type==='lg'){
              const n=m.type==='gn'?3:2,ct=m.type==='gn'?'md':'sm';
              for(let i=0;i<n;i++){
                const cm=new Meteor(this.W,this.H,this.level,ct);
                cm.x=m.x+(Math.random()-.5)*40;cm.y=m.y;cm.vx=(Math.random()-.5)*4;cm.vy=m.vy*.85;cm.pts=cm._shape();
                toAdd.push(cm);
              }
            }
            // Power-up
            if(Math.random()<.09+this.level*.008) this.powerUps.push(new PowerUp(m.x,m.y));
            return false;
          }
          if(m.isBoss) this._updateBossBar(m);
          break;
        }
      }
      // Rocket hit
      if(this.rocket&&!m.offscreen()){
        if(this._hit(this.rocket.hitbox(),m.hitbox())){
          if(this.rocket.hit()){
            this.audio.resume();this.audio.hit();
            this._updateHUDLives();
            this._shake();
            this.combo=0;this.comboTimer=0;
            document.getElementById('combo').classList.add('hidden');
            this._checkDangerState();
            if(this.rocket.lives<=0){
              this._explode(this.rocket.x,this.rocket.y,60,'#a78bfa');
              setTimeout(()=>this._gameOver(),650);
            }
          }
          return true;
        }
      }
      if(m.offscreen()){this.combo=0;return false;}
      return true;
    });
    this.meteors.push(...toAdd);

    // Power-ups
    this.powerUps=this.powerUps.filter(p=>{
      p.update();
      if(this.rocket&&this._hit(p.hitbox(),this.rocket.hitbox())){this._applyPU(p);return false;}
      return !p.offscreen(this.H);
    });

    // Particles
    this.particles=this.particles.filter(p=>{p.update();return !p.dead();});

    // Combo timer
    if(this.comboTimer>0&&--this.comboTimer===0){this.combo=0;document.getElementById('combo').classList.add('hidden');}

    // Level up
    if(this.score>=this.nextLvlScore) this._levelUp();

    // Boss trigger
    if(!this.boss&&this.level>=this.nextBossLevel&&this.meteors.length<3){
      this._spawnBoss();
    }

    if(this.warnTimer>0) this.warnTimer--;

    // Draw
    this.particles.forEach(p=>p.draw(this.ctx));
    this.bullets  .forEach(b=>b.draw(this.ctx));
    this.meteors  .forEach(m=>m.draw(this.ctx));
    this.powerUps .forEach(p=>p.draw(this.ctx));
    if(this.rocket) this.rocket.draw(this.ctx);

    this._drawWarnings();

    document.getElementById('h-score').textContent=this.score.toLocaleString();
    this.raf=requestAnimationFrame(()=>this._loop());
  }

  /* ── Background ── */
  _drawBg() {
    const ctx=this.ctx,W=this.W,H=this.H;
    const danger=this.rocket&&this.rocket.lives===1;
    ctx.fillStyle=danger?'#0d0608':'#060614';
    ctx.fillRect(0,0,W,H);
    this._drawNebula(ctx,W,H);
    this.stars.forEach(s=>{s.update();s.draw(ctx);});
  }

  _drawNebula(ctx,W,H) {
    const t=Date.now()*.00008;
    const n1=ctx.createRadialGradient(W*.3+Math.sin(t)*60,H*.4+Math.cos(t*.7)*40,0,W*.3,H*.4,W*.4);
    n1.addColorStop(0,'rgba(124,58,237,.055)');n1.addColorStop(1,'transparent');
    ctx.fillStyle=n1;ctx.fillRect(0,0,W,H);
    const n2=ctx.createRadialGradient(W*.75+Math.sin(t*.8+1)*50,H*.6+Math.cos(t*.5)*55,0,W*.75,H*.6,W*.35);
    n2.addColorStop(0,'rgba(20,80,180,.06)');n2.addColorStop(1,'transparent');
    ctx.fillStyle=n2;ctx.fillRect(0,0,W,H);
    if(this.rocket&&this.rocket.lives===1){
      const dr=ctx.createRadialGradient(W*.5,H,0,W*.5,H,H*.6);
      dr.addColorStop(0,'rgba(239,68,68,.08)');dr.addColorStop(1,'transparent');
      ctx.fillStyle=dr;ctx.fillRect(0,0,W,H);
    }
  }

  /* ── Off-screen warnings ── */
  _drawWarnings() {
    if(!this.rocket) return;
    const ctx=this.ctx, margin=30;
    this.meteors.forEach(m=>{
      if(m.y<-m.radius*2) {
        const ax=Math.max(margin,Math.min(this.W-margin,m.x));
        ctx.save();
        ctx.fillStyle=m.isBoss?'#ef4444':'rgba(255,100,50,.75)';
        ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10;
        ctx.translate(ax,12);
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-8,-12);ctx.lineTo(8,-12);ctx.closePath();ctx.fill();
        ctx.restore();
      }
    });
  }

  /* ── Boss ── */
  _spawnBoss() {
    const boss=new Meteor(this.W,this.H,this.level,'gn');
    boss.isBoss=true;
    boss.radius=80+this.level*3;
    boss.hp=20+this.level*3;boss.maxHp=boss.hp;
    boss.score=500;
    boss.spd=.7+this.level*.04;boss.vy=boss.spd;
    boss.baseCol='#1a0a0a';
    boss.pts=boss._shape();
    boss.vx=0;
    this.boss=boss;
    this.meteors.push(boss);
    document.getElementById('boss-bar').classList.remove('hidden');
    this._updateBossBar(boss);
    this.audio.resume();this.audio.boss();
    this.nextBossLevel+=5;
    const df=document.getElementById('danger-flash');
    df.style.borderColor='#dc2626';
    df.classList.add('flashing');
    setTimeout(()=>{if(this.state==='playing')df.classList.remove('flashing');},2000);
    const sp=document.getElementById('lvl-splash');
    sp.classList.remove('hidden');
    sp.innerHTML='<div class="lvl-inner" style="-webkit-text-fill-color:#ef4444;color:#ef4444;background:none">\u26A0 BOSS!</div>';
    setTimeout(()=>sp.classList.add('hidden'),2200);
  }

  _updateBossBar(boss) {
    const pct=(boss.hp/boss.maxHp)*100;
    document.getElementById('boss-hp-fill').style.width=pct+'%';
    document.getElementById('boss-hp-text').textContent=boss.hp+'/'+boss.maxHp;
  }

  /* ── Collision ── */
  _hit(a,b){ return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y; }

  /* ── Explosion ── */
  _explode(x,y,r,col) {
    const n=Math.floor(r*1.6);
    const cols=['#f97316','#fbbf24','#ef4444',col,'#fff'];
    for(let i=0;i<n;i++){
      this.particles.push(new Particle(x,y,{speed:1.5+Math.random()*r/7,upBias:0,decay:.013+Math.random()*.026,size:Math.random()*r/5+2,color:cols[Math.floor(Math.random()*cols.length)],gravity:.06,glow:Math.random()<.3}));
    }
  }

  /* ── Score + combo ── */
  _addScore(pts,x,y) {
    this.combo++;this.comboTimer=115;
    const mult=Math.min(this.combo,10);
    const earned=pts*mult;
    this.score+=earned;
    const el=document.createElement('div');el.className='fscore';
    el.style.left=x+'px';el.style.top=y+'px';
    el.textContent=mult>1?'+'+earned+' \xD7'+mult:'+'+earned;
    el.style.color=mult>=8?'#f59e0b':mult>=5?'#a78bfa':'#fff';
    document.body.appendChild(el);setTimeout(()=>el.remove(),1050);
    if(this.combo>=3){
      const el2=document.getElementById('combo');el2.classList.remove('hidden');
      let txt,col,sz;
      if(this.combo>=10){txt=this.combo+'\xD7 GODLIKE!!';col='#f59e0b';sz='2.8rem';}
      else if(this.combo>=7){txt=this.combo+'\xD7 ULTRA!';col='#f472b6';sz='2.3rem';}
      else if(this.combo>=5){txt=this.combo+'\xD7 MEGA!';col='#a78bfa';sz='2rem';}
      else{txt=this.combo+'\xD7 COMBO';col='#60a5fa';sz='1.6rem';}
      el2.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-weight:900;letter-spacing:.06em;font-size:'+sz+';color:'+col+';text-shadow:0 0 22px '+col+';z-index:55;pointer-events:none;';
      el2.textContent=txt;
    }
  }

  /* ── Power-up apply ── */
  _applyPU(p) {
    this.audio.resume();this.audio.powerup();
    const r=this.rocket;
    if(p.id==='shield'){r.shield=true;r.shieldTimer=350;}
    if(p.id==='triple'){r.triple=true;r.tripleTimer=720;}
    if(p.id==='life'){r.lives=Math.min(r.lives+1,6);}
    if(p.id==='rapid'){r.rapid=true;r.rapidTimer=500;r.shootDelay=7;}
    this._updateHUDLives();
    const el=document.createElement('div');el.className='pu-toast';
    el.textContent=p.icon+' '+p.label+' ACTIVATED!';
    document.body.appendChild(el);setTimeout(()=>el.remove(),1950);
  }

  /* ── Level up ── */
  _levelUp() {
    this.level++;
    this.nextLvlScore=this.score+200+this.level*120;
    this.spawnRate=Math.max(26,this.spawnRate-5);
    this.audio.resume();this.audio.levelup();
    document.getElementById('h-level').textContent='Level '+this.level;
    const sp=document.getElementById('lvl-splash');sp.classList.remove('hidden');
    sp.innerHTML='<div class="lvl-inner">LEVEL '+this.level+'!</div>';
    setTimeout(()=>sp.classList.add('hidden'),2300);
  }

  /* ── Danger state ── */
  _checkDangerState() {
    const df=document.getElementById('danger-flash');
    if(this.rocket&&this.rocket.lives===1){
      df.style.borderColor='#ef4444';
      df.classList.add('flashing');
    } else {
      df.classList.remove('flashing');
    }
  }

  /* ── Screen shake ── */
  _shake() {
    const c=document.getElementById('c');
    c.classList.remove('shaking');void c.offsetWidth;c.classList.add('shaking');
    setTimeout(()=>c.classList.remove('shaking'),380);
  }

  /* ── HUD ── */
  _updateHUD() { this._updateHUDLives(); document.getElementById('h-best').textContent=this.best.toLocaleString(); document.getElementById('h-level').textContent='Level 1'; }
  _updateHUDLives() {
    const el=document.getElementById('h-lives'),n=this.rocket?Math.max(0,this.rocket.lives):3;
    el.innerHTML='';
    for(let i=0;i<n;i++){const h=document.createElement('span');h.textContent='\u2764\uFE0F';h.style.fontSize='15px';el.appendChild(h);}
  }
  _updateBestHint() {
    const el=document.getElementById('best-hint');
    if(el) el.textContent=this.best>0?'Best Score: '+this.best.toLocaleString():'';
    const hb=document.getElementById('h-best');
    if(hb) hb.textContent=this.best.toLocaleString();
  }
}

/* ── Service Worker ── */
if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }

/* ── Init ── */
const game = new Game();
