// Spark paths are sampled once, then animated as articulated pieces.
function winterFlight(ctx,glow,gleam){
  const {sin,cos,PI,random}=Math, cache=new Map();
  let time=0,alpha=1;
  function draw(d,c=4,fill='',weight=1){
    let part=cache.get(d);
    if(!part){
      const s=document.createElementNS('http://www.w3.org/2000/svg','path');
      s.setAttribute('d',d);
      const dots=[],len=s.getTotalLength();
      for(let i=0;i<len;i+=1.65){
        const p=s.getPointAtLength(i);
        dots.push([p.x,p.y,random()*6,random()]);
      }
      part={path:new Path2D(d),dots};cache.set(d,part);
    }
    if(fill){
      ctx.globalCompositeOperation='source-over';
      ctx.fillStyle=fill;ctx.globalAlpha=alpha*.95;ctx.fill(part.path);
      ctx.globalCompositeOperation='lighter';
    }
    ctx.globalAlpha=alpha*.73;
    ctx.lineWidth=weight;ctx.strokeStyle=ink[c];ctx.stroke(part.path);
    for(const [x,y,a,b] of part.dots){
      glow(x,y,(2.2+b*b*4)*weight,c,alpha*(.48+.32*sin(time*5+a)));
    }
  }
  const ink=['#38e8ab','#4ebcff','#c1fff5','#ffa544','#ffe9ac','#ff3753','#ff8eaa','#ebfaff'];
  function pose(x,y,a,fn){ctx.save();ctx.translate(x,y);ctx.rotate(a);fn();ctx.restore()}
  function deer(x,y,u){
    pose(x,y,.045*sin(u),()=>{
      // Forelegs and hind legs swing in opposed pairs at the knee.
      for(const side of [-1,1]){
        const phase=sin(u+side*.94);
        pose(-18,3,.44+.55*phase,()=>{
          draw('M0 0Q1 8 -4 13L-15 18L-18 23',3,'',1.6);
          draw('M-18 23l-3 3',4,'',2);
        });
        pose(17,3,-.42-.58*phase,()=>{
          draw('M0 0L9 12L5 23L8 25',3,'',1.55);
          draw('M8 25l2 2',4,'',2);
        });
      }
      draw('M-24 -5Q-37 -8 -35 -17Q-23 -16 -21 -8Z',4,'#ffdb96');
      draw('M-26 -4Q-20 -16 -6 -12Q9 -9 15 -16L25 -34L35 -28Q31 -19 30 -9C30 5 19 13 9 9Q-1 5 -12 9Q-27 12 -26 -4Z',3,'#733422',1.15);
      draw('M33 -24Q33 4 18 8L22 -4L19 -6L24 -17Z',4,'#ffc588',.75);
      draw('M18 -18Q25 -11 33 -13',5,'',3);
      glow(28,-9,15,3,1);
      pose(27,-30,.07*cos(u),()=>{
        draw('M1 -4Q-9 -11 -13 -24L-12 -34M-12 -23Q-25 -24 -26 -32M-6 -13Q-2 -23 -5 -28M-6 -13Q-22 -10 -30 -21M-21 -14L-24 -21M0 -6Q10 -15 7 -25M7 -17L14 -24',3,'',1.45);
        draw('M0 -6Q-10 -18 -17 -13Q-15 -4 -2 -2',4,'#a04925');
        draw('M-4 -2Q-1 -13 10 -10L24 -4Q30 3 21 6L10 5Q6 12 -2 6Z',3,'#9a462c');
        draw('M11 4Q21 9 25 1',4);
        glow(25,-3,18,5,1);glow(25,-3,10,5,1);glow(6,-5,6,7,1);
      });
    });
  }
  function santa(){
    draw('M8 6Q-5 -21 17 -32L16 -40L28 -37L34 -43L36 -33Q55 -20 47 7Z',3,'#86362a');
    draw('M29 -13Q26 -31 39 -39Q60 -45 61 -19L58 5L32 4Z',5,'#ca183b');
    draw('M37 -35Q24 -44 21 -36Q28 -64 47 -63Q63 -62 63 -44Z',5,'#dc1836');
    draw('M16 -36a5 5 0 1 0 10 0a5 5 0 1 0 -10 0',7,'#fff5dd');
    draw('M38 -44Q55 -56 67 -48L68 -42Q55 -46 39 -38Z',7,'#fff0cd');
    draw('M45 -39Q55 -46 64 -41L68 -34L64 -26L46 -27Z',3,'#ffab80');
    draw('M44 -39Q52 -26 63 -32L71 -31Q69 -14 54 -12Q40 -22 44 -39Z',7,'#fff2df');
    glow(67,-35,10,5,1);glow(60,-39,4,7,1);
    draw('M40 -23Q51 -14 72 -23L76 -15Q56 1 37 -10',5,'#d61b36',1.4);
    draw('M69 -24L74 -13',7,'',3);
    draw('M74 -22Q82 -31 83 -21Q88 -14 76 -15Z',5,'#ef2449');
    draw('M-3 -18Q6 -22 13 -12C29 9 77 -5 84 -8Q92 -19 102 -12L88 12L25 15Q14 14 10 -7Z',3,'#ab1135',1.5);
    draw('M4 -14Q38 11 96 -11M30 15L26 23M79 12L84 21M6 24L92 21C120 19 117 -6 105 3Q102 10 110 9',4,'',1.6);
    gleam(54,6,6,alpha);
  }
  const tail=Array.from({length:250},()=>[random(),random()-.5,random()]);
  const embers=Array.from({length:98},(_,i)=>{
    const a=i*2.39996, r=.42+.56*random();
    return [sin(a)*r,cos(a)*r,random()];
  });
  const clamp=v=>Math.max(0,Math.min(1,v));
  function shell(t,x,y,r,c,dir){
    if(t<-.8||t>2.12)return;
    if(t<0){
      for(let j=0;j<38;j++){
        const f=-t*1.25+j*.008;
        glow(x+dir*f*r*.43,y+(f*f+.24*f)*r*1.85,(j?4:16)*r/80,c,(1-j/38)*clamp(5+6*t));
      }
      return;
    }
    glow(x,y,r*.84, c, Math.max(0,1-t*3)*.8);
    for(const [dx,dy,b] of embers){
      const life=t/(1.48+.62*b);
      if(life>=1)continue;
      const a=(1-life**1.6)*(.77+.22*cos(11*t+b*40));
      for(let k=0;k<6;k++){
        const u=Math.max(0,t-.023*k),f=1-Math.exp(-u*2.15);
        const px=x+dx*r*f,py=y+dy*r*f+r*u*u*.135;
        glow(px,py,(k===0?7+b*5:4)*r/84,b>.8?4:c,a*(1-k/6));
        if(b>.94&&!k)gleam(px,py,4*a,a);
      }
    }
  }
  function fireworks(t,w,h){
    const r=Math.min(w*.24,h*.123),mid=w/2;
    shell(t-.84,mid-r*.93,h*.315,r,3,1);
    shell(t-1.52,mid+r*.91,h*.36,r*1.09,6,-1);
    shell(t-2.4,mid-r*1.2,h*.47,r*.7,1,1);
    shell(t-3.42,mid+r*1.27,h*.25,r*.66,4,-1);
  }
  function flight(t,w,h){
    if(t>4.55)return;
    time=t;
    const s=Math.min(w/409,h/710),u=t/4.55;
    const v=u+.058*sin(2*PI*u);
    const x=w/2+(w+362*s)*(v-.5);
    const y=h*(.62-.37*v)+4*sin(t*4);
    const tilt=-Math.atan(.37*h/(w+362*s));
    const beat=t*7.5;
    alpha=clamp((1-u)*7);
    pose(x,y,tilt,()=>{
      ctx.scale(s,s);ctx.translate(-175,0);
      for(const [p,b,d] of tail){
        const life=(p+t*1.2)%1;
        glow(18-life*234,20+life*(36+90*b)+sin(life*10+t)*6,2+9*d,d>.8?6:3,alpha*(1-life));
      }
      const y1=sin(beat)*5,y2=sin(beat+1.7)*5-6;
      ctx.strokeStyle='#ffc779';ctx.lineWidth=1.1;ctx.globalAlpha=alpha*.9;
      for(const shift of [0,4]){
        ctx.beginPath();ctx.moveTo(80,-18+shift);
        ctx.quadraticCurveTo(127,10+shift,200,y1-13+shift);
        ctx.quadraticCurveTo(251,8+shift,306,y2-13+shift);ctx.stroke();
      }
      deer(175,y1,beat);deer(281,y2,beat+1.7);santa();
    });
  }
  function flash(t,x,y,r){
    const k=.5*Math.sin(Math.PI*t/1.8);
    glow(x,y,r*.91,3,k);
    for(const [dx,dy,b] of embers){
      const f=1-Math.exp(-t*3);
      const px=x+dx*r*1.13*f,py=y+dy*r*1.13*f+t*t*r*.085;
      glow(px,py,9+b*10,b>.5?4:6,k*1.75);
      if(b>.79)gleam(px,py,13*k,k*1.6);
    }
  }
  return {fireworks,flight,flash};
}
