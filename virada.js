/* As duas telas ficam atrás do placar. Só o segundo canvas muda a cada quadro. */
const Virada=(()=>{
  const base=document.getElementById('horizon').getContext('2d');
  const ctx=document.getElementById('fireworks').getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const tau=2*Math.PI, W=1920, H=1080;
  let enabled=false, single=false, showFire=true, drift=true, frame=0, previous=0, time=0;
  let lights=[], bursts=[], next=0, count=0, ready=false;
  const random=Math.random;
  function sprite(color,sharp){
    const c=document.createElement('canvas');c.width=c.height=80;
    const g=c.getContext('2d'), fill=g.createRadialGradient(40,40,0,40,40,40);
    for(const [r,a] of sharp?[[0,1],[.07,.98],[.18,.43],[.37,.13],[1,0]]:[[0,.72],[.65,.66],[.8,.9],[1,0]])
      fill.addColorStop(r,'rgba('+color+','+a+')');
    g.fillStyle=fill;g.fillRect(0,0,80,80);
    return c
  }
  const glow=sprite('255,169,57',true),snow=sprite('180,213,255',true),lens=sprite('255,180,72',false);
  function dot(g,img,x,y,d,alpha){
    g.globalAlpha=Math.min(1,Math.max(0,alpha));g.drawImage(img,x-d/2,y-d/2,d,d)
  }
  function sparkle(g,x,y,r,a){
    dot(g,glow,x,y,4*r,a);
    g.fillStyle='#fff3c4';g.beginPath();
    g.moveTo(x,y-r);g.lineTo(x+.1*r,y-.12*r);g.lineTo(x+r*.75,y);g.lineTo(x+.1*r,y+.12*r);
    g.lineTo(x,y+r);g.lineTo(x-.1*r,y+.12*r);g.lineTo(x-.75*r,y);g.lineTo(x-.1*r,y-.12*r);
    g.fill()
  }
  // Courbes de lumière, poussière d'or et reflets fixes.
  function horizon(){
    let seed=2027;
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    base.clearRect(0,0,W,H);base.globalCompositeOperation='lighter';lights=[];
    for(let i=0;i<3000;i++){
      const x=rand()*W,y=rand()*H;
      dot(base,rand()>.25?glow:snow,x,y,2+rand()**4*13,.2+rand()*.74);
      if(i<215)lights.push([x,y,3+rand()*7,rand()*tau])
    }
    for(const side of [0,1]){
      base.save();
      if(side){base.translate(W,0);base.scale(-1,1)}
      for(let i=0;i<260;i++){
        let x=rand()**2*300,y=rand()*H;
        dot(base,lens,x,y,3+rand()**4*33,.03+.37*rand()**2);
        if(i%6===0)dot(base,glow,x,y,54,.42)
      }
      const width=single?910:710;
      for(let j=0;j<3;j++){
        const curve=(t,offset)=>1071-((single?620:400)-145*j)*(1-t)**(6-j*1.35)
          +Math.sin(7*t+j)*12+offset*(.5+Math.cos(t*5+.2)*.48);
        for(let n=0;n<29;n++){
          let offset=(n-14)*6.5;
          base.lineWidth=n===14?2.2:.45+rand()*.8;base.strokeStyle=n===14?'#ffe5a4':'#ffb640';
          base.globalAlpha=n===14?.92:rand()*.35;
          base.beginPath();
          for(let k=0;k<=160;k++)base.lineTo(width*k/160,curve(k/160,offset));
          base.stroke()
        }
        for(let n=0;n<1750;n++){
          const t=rand(),x=t*width,y=curve(t,0)+(rand()-.5)*(14+rand()**2*(180-110*t));
          dot(base,glow,x,y,2+rand()**5*15,.25+.7*rand());
          if(n%50===0)dot(base,lens,x,y,rand()*18,.44);
          if(n%80===0)lights.push([side?W-x:x,y,3+rand()*12,rand()*tau])
        }
      }
      base.restore()
    }
    for(let k=0;k<2600;k++){
      const x=rand()*W,y=H-rand()**3*46;
      dot(base,glow,x,y,3+rand()**3*15,.6*rand())
    }
    base.globalAlpha=1;ready=true
  }

  // Cada rastro usa arrasto exponencial e gravidade, sem depender da taxa de quadros.
  const palettes=[
    ['#ffc65e','#ffe191','#fff7d7'],['#b2caff','#c4e9ff','#fffaff'],['#ffa34c','#ffce67','#fff1bf']
  ];
  function burst(x,y,r,age=0,palette=0){
    const rays=[],total=Math.round(54+r*.51);
    for(let i=0;i<total;i++){
      const a=tau*(i+random()*.9)/total;
      const speed=r*(.87+.25*random())*Math.sqrt(1-random()**2);
      rays.push({x:Math.cos(a)*speed,y:Math.sin(a)*speed,
        life:1.48+random()*1.25, shade:Math.floor(random()*3), phase:random()*tau, width:.58+random()*1.22})
    }
    bursts.push({x,y,r,rays,birth:time-age,palette})
  }
  function drawBurst(b,t){
    const {x,y,r,rays,palette}=b, aura=palette===1?snow:glow;
    if(t<0){
      const k=1+t/.83;if(k<0)return;
      const ay=y+350*(1-k)**1.65, ax=x+45*(1-k);
      for(let i=0;i<18;i++)dot(ctx,aura,ax+i*.9,ay+i*5,12-i*.5,k*(1-i/18));
      dot(ctx,aura,ax,ay,37,k);return
    }
    const colors=palettes[palette];
    dot(ctx,aura,x,y,r*1.95,.38*Math.exp(-1.9*t));
    sparkle(ctx,x,y,30*Math.exp(-3*t),.86*Math.exp(-2.6*t));
    const advance=1-Math.exp(-2.45*t), fall=r*.102*t*t;
    for(const ray of rays){
      if(t>ray.life)continue;
      let a=Math.min(1,(ray.life-t)*1.45)*(.83+.17*Math.sin(18*t+ray.phase));
      const px=x+ray.x*advance,py=y+ray.y*advance+fall;
      const trail=Math.min(t,.13+t*.36);
      ctx.strokeStyle=colors[ray.shade];ctx.lineWidth=ray.width;
      let lastX=px,lastY=py;
      for(let i=1;i<=7;i++){
        const u=t-trail*i/7,m=1-Math.exp(-2.45*u);
        const tx=x+ray.x*m,ty=y+ray.y*m+r*.102*u*u;
        ctx.globalAlpha=a*(1-i*.123)*(.71+.26*Math.sin(ray.phase+i+t*4));
        ctx.beginPath();ctx.moveTo(lastX,lastY);ctx.lineTo(tx,ty);ctx.stroke();
        lastX=tx;lastY=ty
      }
      dot(ctx,aura,px,py,ray.width*8,a);
      ctx.fillStyle=colors[2];ctx.fillRect(px-.8,py-.8,ray.width*1.22,ray.width*1.22);
      if(ray.width>1.45)dot(ctx,aura,lastX,lastY,7,a*.75)
    }
  }
  function opening(){
    bursts=[];next=time+.22;count=0;
    burst(104,114,176,.79);burst(1814,105,166,.57);
    burst(615,69,90,1.07,1);burst(1309,70,97,1.35);
    if(single){burst(236,450,170,.65,1);burst(1715,510,189,1.14)}
  }
  function launch(){
    const right=count%2, type=Math.floor(count/2)%4;
    const center=type===1||type===3;
    let x=center?614+random()*39:65+random()*90,y=68+random()*80,r=center?82+random()*29:149+random()*46;
    if(single&&type!==0){x=110+random()*150;y=285+random()*418;r=153+random()*64}
    burst(right?W-x:x,y,r,-.78,count%5===3?1:count%3===0?2:0);
    count++;next=time+(single ? .53 : .65)+random()*.15
  }
  function draw(){
    ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
    const now=drift?time:0;
    for(const [x,y,r,phase] of lights){
      const a=(.5+.5*Math.cos(now*1.85+phase))**3;
      if(a<.02)continue;
      sparkle(ctx,x+Math.sin(now+phase)*3,y+Math.cos(.72*now+phase)*6,r,a*.98)
    }
    if(showFire){
      bursts=bursts.filter(b=>time-b.birth<2.75);
      for(const b of bursts)drawBurst(b,time-b.birth)
    }
    ctx.globalAlpha=1
  }
  function loop(ms){
    if(!previous||ms-previous>29){
      time+=Math.min(.08,previous?(ms-previous)/1000:0);previous=ms;
      if(showFire&&time>=next)launch();
      draw()
    }
    frame=requestAnimationFrame(loop)
  }
  function reset(){
    cancelAnimationFrame(frame);previous=0;
    if(!enabled||document.hidden)return;
    if(!ready)horizon();
    opening();draw();
    if(!reduced.matches&&(showFire||drift))frame=requestAnimationFrame(loop)
  }
  document.addEventListener('visibilitychange',reset);
  reduced.addEventListener('change',reset);
  return {
    start(on,fire,motion){
      if(enabled===on&&showFire===fire&&drift===motion)return;
      enabled=on;showFire=fire;drift=motion;reset()
    },
    single(value){if(single!==value){single=value;ready=false;reset()}},
    celebrate(){
      if(!enabled||reduced.matches||!showFire)return;
      for(let i=0;i<4;i++){
        const x=i<2?110:single?204:634;
        burst(i%2?W-x:x,i<2?102:single?482:90,i<2?201:single?218:95,-.25-i*.29,i===2?1:0)
      }
    }
  }
})();
