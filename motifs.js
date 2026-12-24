// Times use the MP3 playback clock. Gaps restore the rotating tree.
function christmasFigures(tree){
  const cues=[
    [14.45,18.8,'bells'],[18.8,22.85,'snow'],[23.82,28.94,'candle'],
    [31.72,36.37,'letter'],[39.05,44.8,'sock'],[46.31,49.67,'bells'],
    [49.67,54.4,'gift'],[55.58,59.59,'candle'],[62.64,67.02,'heart'],
    [69.5,73.84,'snow'],[80.36,85.34,'comet'],[89.2,95.4,'snowman'],
    [96.3,101.7,'wreath'],[104.55,109.1,'letter'],[111.86,117.04,'sock'],
    [119.04,122.36,'bells'],[122.36,127.22,'gift'],[128.48,132.3,'candle'],
    [135.46,139.64,'heart'],[142.25,146.45,'snow'],[153.06,158.08,'comet'],
    [161.64,166.7,'wreath'],[167.55,173.15,'heart']
  ];
  const {sin,cos,PI,random}=Math;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=320;
  const g=canvas.getContext('2d',{willReadFrequently:true});
  const cache=new Map();
  // Encode palette slot in red and particle density in green.
  const pigment=(i,v)=>'rgb('+(i+1)*16+','+v+',0)';
  function path(d,color,fill=-1,width=4){
    const p=new Path2D(d);
    if(fill!==-1){
      g.fillStyle=fill===-2?'black':pigment(fill,64);g.fill(p);
    }
    if(width){
      g.lineWidth=width;g.strokeStyle=pigment(color,251);g.stroke(p);
    }
  }
  function circle(x,y,r,color,fill=-1,width=4){
    path('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0',color,fill,width);
  }
  function place(x,y,rot,s,fn){
    g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);fn();g.restore();
  }
  function mirror(fn){g.save();fn();g.translate(320,0);g.scale(-1,1);fn();g.restore()}
  function bow(x,y,s){
    place(x,y,0,s,()=>{
      for(const side of [1,-1]){
        g.save();g.scale(side,1);
        path('M0 0Q-32 5 -48 44L-28 38L-17 51Q-17 21 0 8Z',5,10,3);
        path('M0 0C-34 -43 -77 -47 -68 -9C-80 32 -38 28 -3 7Z',5,10,4);
        path('M-52 -10Q-20 -8 -5 4',6,-1,2);
        g.restore();
      }
      circle(0,1,12,4,3,3);
    });
  }
  function star(x,y,r,rotation=0){
    place(x,y,rotation,1,()=>{
      let d='';
      for(let j=0;j<10;j++){
        const a=j*PI/5,rad=j%2?r*.467:r;
        d+=(j?'L':'M')+(rad*sin(a))+' '+(-rad*cos(a));
      }
      path(d+'Z',4,3,4);
    });
  }
  function love(x,y,s){
    place(x,y,0,s,()=>{
      path('M0 114C-38 85 -131 24 -131 -40C-131 -115 -46 -137 0 -73C46 -137 131 -115 131 -40C131 24 38 85 0 114Z',6,10,5);
      path('M-106 -46Q-101 -87 -65 -85',4,-1,3);
    });
  }
  const designs={
    bells(){
      mirror(()=>{
        place(128,97,.43,1,()=>{
          circle(0,-3,14,4);
          circle(0,158,18,4,3);
          path('M-75 143C-44 113 -64 58 -46 30Q-6 -16 38 19C76 48 43 99 76 143Z',3,3,5);
          path('M-52 87Q0 72 54 87M-55 100Q0 84 56 100',4,-1,3);
          path('M-78 144Q-78 121 0 122Q78 121 78 144Q71 163 0 153Q-71 163 -78 144Z',4,-2,4);
          path('M-35 56Q-34 33 -15 26',4,-1,4);
        });
      });
      bow(160,78,1.23);
    },
    snow(){
      for(let j=0;j<6;j++)place(160,160,j*PI/3,1,()=>{
        path('M0 -23V-142M-31 -116L0 -87L31 -116M-40 -90L0 -54L40 -90',9,-1,5);
        path('M0 -146L9 -133L0 -121L-9 -133ZM0 -58L26 -45L29 -16L0 -32L-29 -16L-26 -45Z',7,-1,3);
        circle(0,-86,4,7,7,2);circle(0,-113,3,4,4,2);
      });
      circle(160,160,15,7,9);
    },
    letter(){
      path('M30 112L160 22L290 112V272H30Z',4,3);
      path('M56 173V73H264V173L160 226Z',7,-2);
      love(160,127,.36);
      path('M30 112L160 210L290 112V272H30Z',4,10);
      path('M30 272L131 190M290 272L189 190',4);
    },
    sock(){
      place(161,150,.21,1,()=>{
        path('M-16 -81H93V65C93 112 63 141 5 142H-85C-160 142 -161 44 -94 38L-16 31Z',5,10,5);
        path('M-100 39Q-49 80 -86 141C-149 143 -161 50 -100 39Z',7,7);
        path('M90 61Q28 59 26 139Q94 125 90 61Z',7,7);
        path('M54 -100Q82 -170 99 -128Q102 -106 74 -97',4);
        path('M-27 -116H103Q114 -92 103 -68H-27Q-36 -92 -27 -116Z',7,7);
        star(37,-7,33);
        path('M-13 35L12 49L35 35L58 49L89 32',4);
      });
    },
    gift(){
      path('M51 132V279H269V132Z',5,10,5);
      path('M37 100H283V145H37Z',6,5);
      path('M141 100H179V279H141Z',4,3);
      path('M51 201H140M179 201H269',3,-1,5);
      mirror(()=>{
        path('M160 100C-29 100 84 -53 160 100Z',4,3,5);
        path('M139 89Q67 81 96 57Q112 52 139 89Z',3,-2,3);
      });
      circle(160,94,16,4,3);
    },
    candle(){
      path('M160 104C105 76 166 48 153 13C212 71 185 96 160 104Z',3,3,5);
      path('M160 96Q143 85 162 65Q177 87 160 96M160 98V123',4,4);
      path('M104 128V264Q160 284 216 264V128Q160 103 104 128Z',5,10,5);
      path('M104 128Q160 148 216 128V160Q204 183 192 161V153Q165 148 165 178C156 211 140 189 142 164Q136 141 104 150Z',4,3,3);
      mirror(()=>{
        path('M160 260Q92 191 22 231Q81 240 83 264Q111 252 160 260ZM154 266Q70 247 39 284Q91 302 154 266Z',0,11,3);
      });
      for(const [x,y] of [[140,264],[179,264],[160,280]])circle(x,y,14,5,10);
    },
    heart(){love(160,155,1.02)},
    comet(){
      path('M29 211Q101 29 294 37Q168 54 117 200M40 172Q124 35 278 40',9,-1,4);
      path('M86 186Q133 79 280 56M102 196Q180 92 287 77',8,-1,3);
      star(90,219,77,-.17);star(226,148,22,.28);star(60,78,15,.14);
    },
    snowman(){
      circle(160,220,75,7,9);
      path('M92 203L39 154M63 176L65 143M50 162L22 163M228 205L283 143M261 166L260 134M275 153L300 149',3);
      circle(160,106,56,7,9);
      place(160,61,-.12,1,()=>{
        path('M-43 2V-48H43V2M-67 3H67',7,8,5);
        path('M-41 -11H42',5,-1,10);
      });
      for(const x of [140,180])circle(x,99,6,4,-2,3);
      path('M154 108L195 116L154 120Z',3,3,3);
      path('M139 128Q159 142 180 128',5);
      path('M173 162L205 221L228 208L197 155Z',5,10);
      path('M111 143Q160 159 209 143L215 168Q160 188 105 168Z',5,10);
      for(const y of [198,228,258])circle(154,y,7,3,-2,2);
    },
    wreath(){
      for(let j=0;j<24;j++)place(160,162,j*PI/12,1,()=>{
        path('M0 -90Q-30 -130 -52 -108Q-30 -83 0 -90ZM3 -101Q-15 -147 -41 -135Q-34 -107 3 -101Z',0,11,3);
        if(j%3===1)circle(0,-107,12,5,10);
        if(j%3===0)circle(4,-91,6,4,3);
      });
      star(160,163,49);bow(160,258,.96);
    }
  };
  function generate(name){
    g.clearRect(0,0,320,320);g.lineJoin='round';g.lineCap='round';designs[name]();
    const bytes=g.getImageData(0,0,320,320).data,edges=[],inside=[];
    for(let k=0;k<bytes.length;k+=4){
      const color=Math.round(bytes[k]/16)-1;
      if(bytes[k+3]<150||color<0||color>11)continue;
      (bytes[k+1]>154?edges:inside).push(k/4);
    }
    const n=tree.length,points=new Float32Array(n*4);
    const edgeRatio=name==='snow'?.92:.58;
    for(let j=0;j<n;j++){
      const rim=j/n<edgeRatio||!inside.length,bag=rim?edges:inside;
      const idx=bag[Math.floor(random()*bag.length)],fuzz=random()**5*(rim?6:3)+.6;
      points[j*4]=(idx%320-160+(random()-.5)*fuzz)/160;
      points[j*4+1]=(Math.floor(idx/320)-160+(random()-.5)*fuzz)/160;
      points[j*4+2]=Math.round(bytes[idx*4]/16)-1;
      points[j*4+3]=rim?1:.43;
    }
    cache.set(name,points);
    return points;
  }
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  let active=0,prevTime=0;
  function frame(m,clock,ready){
    const elapsed=Math.min(.15,clock-prevTime);prevTime=clock;
    active=ready?Math.min(1,Math.max(0,active+(m.playing?1:-1)*elapsed*2.1)):0;
    if(!active)return null;
    const time=m.t,cue=cues.find(([a,b])=>time>=a&&time<b);
    if(!cue)return null;
    const [a,b,name]=cue;
    const mix=ease(Math.min((time-a)/.94,(b-time)/.84))*ease(active);
    if(mix<.001)return null;
    const phase=(time-a)/(b-a);
    let spin=.035*sin(time*2),bounce=.028*sin(time*2.5),size=.992+.037*m.bass;
    if(name==='bells')spin=.115*sin((time-17.31)*6.91);
    if(name==='snow'){spin=(time-a)*.34;size+=.02*m.high}
    if(name==='heart')size+=.054*m.bass;
    if(name==='comet'){bounce+=.22*(phase-.5);spin=.12*sin(PI*phase)}
    if(name==='gift')bounce-=.045*m.bass;
    return {points:cache.get(name)||generate(name),mix,bounce,co:cos(spin)*size,si:sin(spin)*size};
  }
  return frame;
}
