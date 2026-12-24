function winterSky(ctx,glow,gleam){
  const {random,sin,cos,PI}=Math;
  let galaxy,drifts,curtain;
  function surface(width,height,density=1){
    const c=document.createElement('canvas');
    c.width=Math.ceil(width*density);c.height=Math.ceil(height*density);
    const g=c.getContext('2d');g.scale(density,density);return g;
  }
  function prepare(w,h,dpr){
    const g=surface(w,h,Math.min(dpr,1.5));
    g.globalCompositeOperation='lighter';
    const s=Math.min(w/390,h/780);
    for(let j=0;j<7200;j++){
      const x=random()*w,u=x/w;
      const center=h*(.61-.45*u+.038*sin(6*u));
      const y=center+(random()+random()+random()-1.5)*h*(j%3?.145:.34);
      const outer=Math.abs(u-.5);
      if(j<120){
        const r=s*(17+random()*88);
        const grad=g.createRadialGradient(x,y,0,x,y,r);
        grad.addColorStop(0,j%2?'#8362fc':'#469cfa');grad.addColorStop(1,'#2312a100');
        g.globalAlpha=.045+outer*.09;g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r);
      }else{
        g.globalAlpha=(.16+random()*.8)*(.38+outer);
        g.fillStyle=['#b7d8ff','#d5b4ff','#fff3d5','#b7faff'][j%4];
        const size=.36+random()**5*.96;g.fillRect(x,y,size,size);
      }
    }
    galaxy=g.canvas;
    const a=surface(12,160);
    const grad=a.createLinearGradient(0,0,0,160);
    ['#554dfa00','#8675ff42','#31aaf585','#50fcc3fa','#65fff100'].forEach((c,i)=>grad.addColorStop([0,.45,.78,.93,1][i],c));
    a.fillStyle=grad;a.fillRect(0,0,12,160);curtain=a.canvas;
    const bank=surface(w,h*.18,dpr);
    for(let k=0;k<3;k++){
      const height=u=>h*(.171-.105*Math.abs(2*u-1)**(w<370?10:6)+.009*k+.004*sin(19*u+3*k)+.003*cos(31*u+k));
      for(let i=0;i<2*w;i++){
        const x=i/2,y=height(x/w);
        const grad=bank.createLinearGradient(0,y,0,y+h*.042);
        grad.addColorStop(0,'#e1faff');grad.addColorStop(.45,'#93bafc');grad.addColorStop(1,'#324d9d');
        bank.fillStyle=grad;bank.globalAlpha=.8;bank.fillRect(x,y,1,h*.18);
      }
      for(let j=0;j<w*6;j++){
        const x=random()*w,y=height(x/w)+(random()-.28)*9;
        bank.fillStyle=j%3?'#fff':'#bae5ff';bank.globalAlpha=random()*.9;
        bank.beginPath();bank.arc(x,y,random()*1.6,0,2*PI);bank.fill();
      }
    }
    drifts=bank.canvas;
  }
  const flurries=Array.from({length:65},()=>[random(),random(),random(),random()*6]);
  function sky(t,w,h,music){
    ctx.globalAlpha=.85;ctx.drawImage(galaxy,0,0,w,h);
    const wave=music.t>120?music.t-72.73:music.t;
    const strength=.5+.5*Math.max(0,1-Math.abs(wave-86.75)/2.25);
    const pieces=Math.min(260,Math.ceil(w/2.5));
    for(let j=0;j<pieces;j++){
      const u=j/pieces,x=u*w;
      const bend=sin(6*u+t*.34)+.42*cos(13*u-t*.54);
      const y=h*(.38+.075*bend+.025*cos(19*u+t*.22));
      const height=h*(.15+.055*cos(4*u-.46*t)+.018*sin(j*1.8+t));
      const a=(.23+Math.abs(u-.5)*1.16)*(.71+.25*sin(j*5.8+t)+.15*cos(16*u+t));
      ctx.globalAlpha=Math.max(0,strength*a*.55);
      ctx.drawImage(curtain,x,y-height,w/pieces*1.6,height);
      ctx.globalAlpha=Math.max(0,a*.55);ctx.fillStyle='#8affde';
      ctx.fillRect(x,y-height*(.08+.08*sin(j*137.7+t*.42)),1,1.2);
    }
    const phase=(t+2.1)%6.7,lap=Math.floor((t+2.1)/6.7);
    if(phase<1.7&&!music.meteor){
      const sign=lap%2?-1:1;
      for(let j=0;j<82;j++){
        const u=phase*.92-j*.0048;
        if(u<0||u>1)continue;
        const x=w*(.5+sign*(.59-1.03*u)),y=h*(.129+.32*u+.09*sin(lap*2.4)**2);
        const a=sin(PI*u)*(1-j/82);
        glow(x,y,j===0?21:5+sin(j*71)*2,j%4?7:9,a);
        if(j===0)gleam(x,y,6,a);
        if(j%2)glow(x+sin(j)*j*.12,y+cos(j*9)*j*.08,4,4,a*.89);
      }
    }
  }
  function snow(t,w,h){
    ctx.save();
    for(const [u,v,b,p] of flurries){
      const x=u*w+sin(t*.73+p)*15,y=(v*h+t*(22+b*20))%h;
      if(y>h*.819&&Math.abs(x-w/2)<w*.42)continue;
      if(b<.77){glow(x,y,3+6*b,7,.48+.34*cos(t+p));continue}
      const r=3.5+2*sin(p);
      ctx.strokeStyle='#f1fbff';ctx.lineWidth=.82;ctx.globalAlpha=.43+.16*cos(t+p);
      ctx.beginPath();
      for(let j=0;j<6;j++){
        const a=j*PI/3+p+t*.43,dx=r*cos(a),dy=r*sin(a);
        ctx.moveTo(x,y);ctx.lineTo(x+dx,y+dy);
        for(const d of [-1,1]){
          ctx.moveTo(x+dx*.55,y+dy*.55);
          ctx.lineTo(x+dx*.78+d*dy*.22,y+dy*.78-d*dx*.22);
        }
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    const rise=1-Math.exp(-t/11);
    ctx.drawImage(drifts,0,h*(.829-.016*rise),w,h*.18);
    ctx.restore();
  }
  return {prepare,sky,snow};
}
