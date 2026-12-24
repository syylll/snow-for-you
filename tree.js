(()=>{
const canvas=document.getElementById('tree'), ctx=canvas.getContext('2d');
const {sin,cos,pow,PI,random}=Math, TAU=2*PI;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,cx,top,H,R,dpr,clock=0,last=0,angle=0,spin=0,drag=null;
const tree=[],snow=[],sparks=[],floor=[];
const show=winterFlight(ctx,glow,gleam);
const sky=winterSky(ctx,glow,gleam),lettering=stardustLetters(ctx,glow,gleam);
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const release=2.37,paint=3.32,crown=7.94,fire=9.08,done=fire+3.25;
let intro=reduce.matches?done:0;
const colors=['42,236,181','50,194,255','175,255,222','255,180,57','255,231,160','255,52,91','255,134,181','202,221,255','138,132,255','114,198,255'];
colors.push('255,19,56','16,188,96');
const sprites=colors.map((rgb,i)=>{
  const el=document.createElement('canvas');el.width=el.height=64;
  const brush=el.getContext('2d'),g=brush.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'#fff');g.addColorStop(.087,'rgb('+rgb+')');
  g.addColorStop(.13,'rgba('+rgb+',.87)');g.addColorStop(.19,'rgba('+rgb+',.35)');
  g.addColorStop(.43,'rgba('+rgb+',.11)');g.addColorStop(1,'rgba('+rgb+',0)');
  brush.fillStyle=g;brush.fillRect(0,0,64,64);return el;
});
function glow(x,y,r,c,a){
  ctx.globalAlpha=Math.min(1,a);
  ctx.drawImage(sprites[c],x-r,y-r,r*2,r*2);
}
function gleam(x,y,r,a){
  ctx.globalAlpha=a;ctx.fillStyle='#ffefbf';
  ctx.beginPath();
  for(let j=0;j<8;j++){
    const d=j%2?r*.105:r;
    ctx.lineTo(x+cos(j*PI/4)*d,y+sin(j*PI/4)*d*1.45);
  }
  ctx.fill();
}
function fit(){
  w=canvas.clientWidth;h=canvas.clientHeight;
  dpr=Math.min(devicePixelRatio||1,2,1650/Math.max(w,h));
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  cx=w/2;top=h*.222;H=h*.515;R=Math.min(w*.421,H*.425);
  sky.prepare(w,h,dpr);lettering.fit();prepareBrush();
  render();
}
function particle(y,r,a,c,size,light,star=false){
  const ray=Math.floor(random()*112),dir=ray*2.39996;
  const reach=(.72+.28*sin(ray*11.813)**2)*(.055+.945*Math.sqrt(random()));
  tree.push({id:tree.length*4,y,r,x:sin(a)*r,z:cos(a)*r,c,size,light,star,phase:random()*TAU,
    dx:sin(dir)*reach,dy:cos(dir)*reach,lag:random()});
}
// Each branch curls out from the trunk and dips under its own weight.
for(let tier=0;tier<13;tier++){
  const end=.09+tier*.075, count=11+tier*3;
  for(let j=0;j<count;j++){
    const az=TAU*(j+random()*.7)/count+tier*2.4;
    const length=end*(.89+.17*random());
    const drop=.083+end*.10;
    for(let k=0;k<20;k++){
      const u=pow(random(),.61);
      const r=length*(.18+.82*u);
      const y=end-drop*(1-pow(u,1.6))+(random()-.5)*(.025+.038*end);
      const color=random()<.18?2:(random()<.75?0:1);
      particle(y,r,az+u*.21+(random()-.5)*.22,color,2+random()**2*7,.36+random()*.53);
    }
  }
}
// Two interwoven currents carry individual stars toward the crown.
for(let i=0;i<3050;i++){
  const warm=i<1250,seed=random(),bright=i%49===0;
  const color=warm?(i%4?3:4):[7,8,9,7,8,6][i%6];
  particle(0,0,0,color,bright?13:2.2+random()**3*(warm?6:7),warm?.82:.87,bright);
  const p=tree[tree.length-1];
  p.flow={seed,warm,speed:(warm?.027:.041)+random()*.016,
    haze:(random()+random()+random()-1.5)*(warm?.017:.054)};
}
for(let i=0;i<116;i++){
  const y=.08+.9*Math.sqrt((i+.6)/116);
  particle(y,y*(.94+.09*random()),i*2.4,i%3===0?4:i%4===0?6:5,10+random()*14,.97,i%5===0);
}
for(let i=0;i<650;i++){
  const y=random();
  particle(y,y*(.92+random()*.32)+random()*.1,random()*TAU,i%3?4:2,1+random()**3*7,.42,i%37===0);
}
for(let i=0;i<780;i++) floor.push({a:random()*TAU,r:i<440?1.07+(random()-.5)*.072:random()*1.22,s:1.6+random()**3*6,c:i%3?3:1});
for(let i=0;i<320;i++) snow.push({x:random(),y:random(),s:random()**4,p:random()*TAU});
const corners=Array.from({length:11},(_,j)=>[sin(j*PI/5)*(j%2?.46:1),-cos(j*PI/5)*(j%2?.46:1)]);
const figureAt=christmasFigures(tree);
const dust=Array.from({length:690},(_,i)=>({u:random(),v:random(),a:random()*TAU,b:random(),c:i%4?3:4}));
function topper(scale){
  const y=top-.016*h,r=scale*28;
  glow(cx,y,r*3.2,3,.31);
  glow(cx,y,r*1.35,4,.54);
  for(let j=0;j<dust.length;j++){
    const d=dust[j],pulse=.5+.5*sin(clock*2.8+d.a);
    if(j<460){
      const u=((d.u+clock*.054)%1)*10,k=Math.floor(u),f=u-k;
      const q=j<265?1+(d.b-.5)*.075:Math.sqrt(d.b)*1.04;
      const x1=cx+r*((1-f)*corners[k][0]+f*corners[k+1][0])*q;
      const y1=y+r*((1-f)*corners[k][1]+f*corners[k+1][1])*q;
      glow(x1,y1,scale*(1.8+d.v*3.3),d.c,.42+.55*pulse);
      if(j%61===0)gleam(x1,y1,5*scale*pulse,pulse);
    }else{
      const a=d.a+clock*(.6+d.b*.4),q=r*(.91+d.u*.99);
      const x1=cx+q*cos(a),y1=y+q*(sin(a)*.26-.32*cos(a))+(d.v-.5)*r*.33;
      glow(x1,y1,scale*(1.7+4*d.b),j%3?7:3,pulse*.75);
    }
  }
  gleam(cx,y,r*(.4+.12*sin(clock*3)),.93);
}
// Use a single flight path for the nib, its glowing wake and each tree
// particle's point of origin. Each successive pass gets shorter.
const trail=[],marks=new Uint16Array(101*131);
function brushAt(t){
  if(t<paint){
    const s=Math.min(w/409,h/710),u=release/4.55;
    const startX=cx+(w+362*s)*(u+.058*sin(TAU*u)-.5);
    const startY=h*(.62-.37*(u+.058*sin(TAU*u)))+4*sin(release*4);
    const tilt=-Math.atan(.37*h/(w+362*s));
    const x=startX+s*(-148*cos(tilt)-19*sin(tilt));
    const y=startY+s*(-148*sin(tilt)+19*cos(tilt));
    const a=smooth((t-release)/(paint-release)),b=1-a;
    return [b*b*x+2*b*a*(cx+R*.37)+a*a*(cx-R),b*b*y+2*b*a*h*.7+a*a*h*.744];
  }
  const f=Math.min(1,(t-paint)/(crown-paint)),u=f*(.68+.32*f);
  return [cx-R*Math.pow(1-u,.91)*cos(PI*7*u),h*(.744-.538*u+.009*sin(PI*7*u))];
}
function prepareBrush(){
  trail.length=0;
  for(let i=0;i<=550;i++){
    const t=paint+i/550*(crown-paint),[x,y]=brushAt(t);
    trail.push({x,y,t});
  }
  // Cache nearest positions on the brush stroke in a screen-space grid.
  for(let row=0;row<=130;row++){
    const y=h*(.175+row*.0048);
    for(let col=0;col<=100;col++){
      const x=cx+(col-50)*R/44;
      let distance=Infinity,best=0;
      for(let i=0;i<trail.length;i+=2){
        const b=trail[i],d=(b.x-x)**2+(b.y-y)**2;
        if(d<distance){distance=d;best=i}
      }
      marks[row*101+col]=best;
    }
  }
}
function paintTail(t,scale){
  if(t<release||t>crown+1.1)return;
  const fade=1-smooth((t-crown)/1.1);
  for(let i=0;i<dust.length;i++){
    const p=dust[i],age=p.u*.68;
    if(t-age<release||t-age>crown)continue;
    const [x,y]=brushAt(t-age);
    const offset=(1.7+age*30)*scale*p.b;
    const px=x+offset*sin(p.a+age*6),py=y+offset*cos(p.a+age*6)+age*age*39*scale;
    const a=(1-p.u)*fade;
    glow(px,py,(1.7+5.8*p.v)*scale,i%6===0?7:p.c,a);
    if(i%31===0)gleam(px,py,scale*5,a);
  }
  for(let i=0;i<trail.length;i++){
    const b=trail[i],age=t-b.t;
    if(age<0)break;
    glow(b.x,b.y,(3.5+2*sin(i*5)**2)*scale,4,fade*(.24+.65*Math.exp(-age*4)));
  }
}
function render(){
  const scale=Math.min(h/780,w/352),ca=cos(angle),sa=sin(angle);
  const music=song.read(),t=intro;
  const figure=figureAt(music,clock,t>=done&&!reduce.matches);
  const blend=figure?figure.mix:0;
  const figureScale=Math.min(R*1.01,h*.254);
  const explode=t-fire;
  const ground=smooth((t-.68)/1.24);
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation='lighter';
  sky.sky(clock,w,h,music);
  const n=Math.min(snow.length,Math.floor(w*h/1560));
  for(let i=0;i<n;i++){
    const p=snow[i],x=w*p.x+10*sin(clock*.36+p.p),y=((p.y*h+clock*(4+p.s*19))%h);
    const a=.48+.31*sin(clock*1.55+p.p);
    glow(x,y,2.5+10*p.s, i%6?7:4,a);
    if(i%23===0)gleam(x,y,3+p.s*4,a);
  }
  if(t<5.6)show.fireworks(t,w,h);
  ctx.save();
  ctx.translate(cx,top+H+.028*h);ctx.scale(1,.156);
  glow(0,0,R*1.62,1,ground*(.23+.3*music.bass));ctx.restore();
  for(const p of floor){
    const a=p.a+angle*.65;
    glow(cx+cos(a)*p.r*R,top+H+.03*h+sin(a)*p.r*R*.15,p.s*scale*(1+.34*music.bass),p.c,ground*(.38+.29*sin(p.a*9+clock*1.8)));
  }
  for(const p of tree){
    let edge=1;
    if(p.flow){
      const f=p.flow,u=(f.seed+1-clock*f.speed%1)%1;
      const a=u*TAU*4.25+.6;
      edge=smooth(u*28)*smooth((1-u)*21)*(.39+.61*smooth(u*2.25));
      p.r=(.047+u)*(f.warm?1.015:1.105)+f.haze*.48;
      p.x=sin(a)*p.r;p.z=cos(a)*p.r;
      p.y=.009+u*.953+f.haze+(f.warm?0:.014+.022*sin(1.6*a+clock*.85));
    }
    const z=p.z*ca-p.x*sa;
    const behind=z<-.13 && p.c>=3 && p.r<p.y*1.09;
    if(behind&&!figure)continue;
    let x=cx+(p.x*ca+p.z*sa)*R;
    let y=top+p.y*H+z*R*.145;
    let rise=1;
    if(t<crown+.55){
      if(t<paint)continue;
      const col=Math.max(0,Math.min(100,Math.round((x-cx)*44/R+50)));
      const row=Math.max(0,Math.min(130,Math.round((y/h-.175)/.0048)));
      const nib=trail[marks[row*101+col]];
      if(t<nib.t)continue;
      rise=smooth((t-nib.t)/(.27+.26*p.lag));
      if(rise<1){
        const curl=sin(rise*PI)*scale*11;
        x=nib.x+(x-nib.x)*rise+curl*cos(p.phase);
        y=nib.y+(y-nib.y)*rise+curl*sin(p.phase);
      }
    }
    let scatter=0;
    if(explode>0&&explode<3.24){
      const a=Math.max(0,explode-p.lag*.22);
      scatter=(1-(1-Math.min(1,a/1.28))**3)*(1-smooth((a-1.16-.42*p.lag)/1.42));
      const bend=sin(scatter*PI)*smooth(a-1);
      x+=(cx+R*1.12*p.dx-x)*scatter+R*.35*p.dy*bend;
      y+=(h*.45+Math.min(R*1.21,.275*h)*p.dy+R*.11*(a-.6)-y)*scatter-R*.46*p.dx*bend;
    }
    const pulse=.5+.5*sin(p.phase+clock*2.2);
    const near=z/(p.r+.001);
    const energy=p.c>=3?music.high*.37+music.accent*.21:music.bass*.28+music.voice*.14;
    let opacity=edge*rise*((.60+.39*near)*p.light*(.69+.31*pulse)+scatter*.13)*(p.flow?1:.79+.21*smooth(p.y*2.7))*(1+energy);
    let radius=p.size*scale*(.86+.29*pulse+energy*.45-.22*scatter);
    let color=scatter>.6&&p.lag<.28?4:p.c;
    if(figure){
      const j=p.id,targets=figure.points,tx=targets[j],ty=targets[j+1],strength=targets[j+3];
      const f=smooth((blend-p.lag*.23)/.77),arc=4*f*(1-f);
      const turn=arc*(p.lag-.5)*.58,swirl=arc*.31*R;
      const px=cx+figureScale*(tx*figure.co-ty*figure.si)+pulse*scale;
      const py=h*.48+figureScale*(tx*figure.si+ty*figure.co+figure.bounce)+scale*sin(clock+p.phase);
      x+=(px-x)*f+swirl*p.dx+turn*(py-h*.48);
      y+=(py-y)*f+swirl*p.dy-turn*(px-cx);
      if(f>p.lag)color=targets[j+2];
      const power=(.35+.46*pulse+music.high*.17)*strength;
      opacity=(behind?0:opacity)*(1-f)+power*f;
      radius+=f*(scale*(2.35+3.6*p.lag**2+1.15*music.bass+(p.star?4:0))-radius);
      radius*=1-.28*arc;
    }
    glow(x,y,radius,color,opacity);
    if(p.star && near>0)gleam(x,y,(3+7*pulse**4)*scale,opacity);
  }
  if(explode>0&&explode<1.8)show.flash(explode,cx,h*.45,R);
  if(t<4.56)show.flight(t,w,h);
  paintTail(t,scale);
  const starIn=(1-smooth(blend*1.65))*smooth((t-release)/.23)*(1-smooth(explode/.33)+smooth((explode-2.24)/.86));
  if(starIn>.001){
    const [bx,by]=brushAt(t);
    const landed=smooth((t-crown+.25)/.42);
    ctx.save();
    ctx.translate(bx,by);
    ctx.rotate((1-landed)*.31*sin(t*5));
    const size=starIn*(.75+.25*landed);
    ctx.scale(size,size);ctx.translate(-cx,-.206*h);
    topper(scale*(1+.08*music.voice+.19*music.star+.055*music.accent));
    ctx.restore();
    if(t>=crown&&t<crown+.72){
      const a=(t-crown)/.72;
      for(let i=0;i<85;i++){
        const r=scale*(18+52*a)*(.65+.35*dust[i].v);
        glow(bx+r*cos(i*2.4),by+r*sin(i*2.4),7*scale,4,1-a);
      }
    }
  }
  if(music.meteor>0){
    for(let j=0;j<65;j++){
      const u=music.meteor*1.5-j*.005;
      if(u>0&&u<1.2)glow(cx+R*(1.3-2.6*u),h*(.16+.33*u),scale*(j===0?29:7),j%3?7:4,1-j/65);
    }
  }
  if(music.voice>0&&h>450){
    for(let i=0;i<46;i++){
      const u=(music.t*.63+i*.38197)%1;
      const x=cx+Math.min(w*.45,155*scale)*sin(i*41.32)+u*6;
      glow(x,h*.872-u*44*scale,(3+music.high*6)*scale,4,sin(u*PI)*(.15+.75*music.voice));
    }
  }
  for(let i=sparks.length-1;i>=0;i--){
    const p=sparks[i],t=(clock-p.time)/1.48;
    if(t>=1){sparks.splice(i,1);continue}
    const f=(1-(1-t)**3)*scale;
    const x=p.x+p.dx*f,y=p.y+p.dy*f+66*t*t;
    glow(x,y,13*(1-t)+2,p.c,1-t);
    if(i%5===0)gleam(x,y,8*(1-t),1-t);
  }
  sky.snow(clock,w,h);
  lettering.draw(clock,t);
  ctx.globalAlpha=1;
}
function burst(x,y){
  for(let i=0;i<95;i++){
    const a=i*2.4,r=28+random()*78;
    sparks.push({x,y,time:clock,dx:sin(a)*r,dy:cos(a)*r,c:i%3===0?6:4});
  }
  if(sparks.length>380)sparks.splice(0,sparks.length-380);
}
canvas.addEventListener('pointerdown',e=>{
  if(reduce.matches)return;
  drag={id:e.pointerId,x:e.clientX,start:e.clientX};
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  spin=(e.clientX-drag.x)*.009;angle+=spin;drag.x=e.clientX;
});
canvas.addEventListener('pointerup',e=>{
  if(!drag)return;
  if(Math.abs(drag.start-e.clientX)<6){
    if(intro<done)intro=done;
    else if(Math.hypot(e.clientX-cx,e.clientY-h*.206)<Math.max(28,h*.045))intro=0;
    else burst(e.clientX,e.clientY);
  }
  drag=null;
});
canvas.addEventListener('pointercancel',()=>{drag=null});
function frame(now){
  requestAnimationFrame(frame);
  if(now-last<(reduce.matches?125:30)||!document.getElementById('letter').hidden)return;
  if(reduce.matches){last=now;song.read();return}
  const dt=Math.min(.10,(now-last)/1000);last=now;clock+=dt;
  intro=Math.min(done,intro+dt);
  if(!drag){angle+=.185*dt*smooth((intro-crown+.1)/.55)+spin;spin*=.87}
  render();
}
reduce.addListener(()=>{intro=done;render()});
window.addEventListener('resize',fit);fit();requestAnimationFrame(frame);
})();
