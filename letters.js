function stardustLetters(ctx,glow,gleam){
  const title=document.querySelector('.title'),label=document.querySelector('.greeting');
  const strokes=[],ink=document.createElement('canvas'),g=ink.getContext('2d',{willReadFrequently:true});
  for(const [i,path] of [...title.querySelectorAll('path')].entries()){
    const n=path.getTotalLength();
    for(let j=0;j<n;j+=1.35){
      const p=path.getPointAtLength(j);
      strokes.push([p.x,p.y,i===3?5:4,Math.random()*6.28,Math.random()]);
    }
  }
  let rect,mask=[],lastText='',changed=0;
  function fit(){rect=title.getBoundingClientRect();lastText=''}
  function sample(node,parent){
    const dots=[],range=document.createRange();
    const css=getComputedStyle(node);
    const size=parseFloat(css.fontSize);
    ink.width=ink.height=Math.ceil(size*1.6);
    const mid=ink.width*.5;
    g.font=css.fontWeight+' '+size+'px '+css.fontFamily;
    g.textAlign='center';g.textBaseline='middle';
    for(const child of node.childNodes){
      if(child.nodeType!==3)continue;
      for(let j=0;j<child.length;j++){
        range.setStart(child,j);range.setEnd(child,j+1);
        const r=range.getBoundingClientRect();
        const x=r.x+r.width*.5-parent.left-(parseFloat(css.letterSpacing)||0)*.5;
        const y=r.y+r.height*.5-parent.top;
        g.clearRect(0,0,ink.width,ink.height);g.fillText(child.data[j],mid,mid);
        const pixels=g.getImageData(0,0,ink.width,ink.height).data;
        for(let k=3;k<pixels.length;k+=4){
          if(pixels[k]>80&&Math.random()<.36){
            dots.push([x+Math.floor(k/4)%ink.width-mid,y+Math.floor(k/4/ink.width)-mid,Math.random()*6.28]);
          }
        }
      }
    }
    return dots;
  }
  function draw(t,opening){
    const factor=rect.width/367;
    for(const [x,y,c,p,b] of strokes){
      const m=Math.max(0,1-opening*1.15+x/620);
      const xx=rect.left+x*factor+m*22*Math.sin(p), yy=rect.top+y*factor+m*(b-.4)*56;
      const pulse=.5+.5*Math.sin(p+3*t),wave=Math.max(0,1-Math.abs((t*.27)%1.5-.24-x/367)*9);
      glow(xx,yy,2.1+2*b+wave*2,c,.18+.58*pulse+.23*wave);
      if(b>.976)gleam(xx,yy,2+wave*4,pulse*.85);
    }
    title.style.opacity=String(.12+.5*Math.min(1,opening/1.33));
    if(lastText!==label.textContent){
      mask=sample(label,{left:0,top:0});lastText=label.textContent;changed=t;
    }
    const age=Math.max(0,1-(t-changed)/.62);
    for(const [x,y,p] of mask){
      const flash=Math.max(0,1-Math.abs(x/ctx.canvas.clientWidth-(t*.32)%1.5+.25)*12);
      glow(x+age*16*Math.cos(p),y+age*18*Math.sin(p),2.3+flash*3.3,4,.43+.29*Math.sin(t*4+p)+flash*.23);
    }
  }
  const letter=document.getElementById('letter'),paper=letter.querySelector('article');
  const heading=paper.querySelector('h1'),body=paper.querySelector('p');
  const lines=[heading];
  for(const child of [...body.childNodes]){
    if(child.nodeType!==3)continue;
    const line=document.createElement('span');
    line.textContent=child.data;child.replaceWith(line);lines.push(line);
  }
  const starts=[.42,1.24,2.38,3.47];
  lines.forEach((node,i)=>{
    node.classList.add('written');node.style.setProperty('--start',starts[i]+'s');
  });
  const overlay=document.createElement('canvas');overlay.className='letterDust';
  overlay.setAttribute('aria-hidden','true');paper.appendChild(overlay);
  const pen=overlay.getContext('2d');
  let run=0;
  function write(){
    const token=++run;
    pen.clearRect(0,0,overlay.width,overlay.height);
    if(letter.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const start=performance.now();
    setTimeout(()=>{
      if(token!==run||letter.hidden)return;
      const box=paper.getBoundingClientRect();
      overlay.width=box.width*2;overlay.height=box.height*2;
      pen.scale(2,2);
      const dots=lines.flatMap((node,i)=>{
        const r=node.getBoundingClientRect();
        return sample(node,box).map(([x,y,p])=>{
          const f=Math.max(0,Math.min(1,(x+box.left-r.x)/r.width));
          return [x,y,p,starts[i]+1.35*(1-Math.sqrt(1-f))*.92];
        });
      });
      const photo=paper.querySelector('.portrait');
      const rim=Array.from({length:95},(_,i)=>{
        const f=i/95*Math.PI*2;
        const r=1/Math.max(Math.abs(Math.cos(f)),Math.abs(Math.sin(f)));
        return [photo.offsetLeft+photo.offsetWidth*(.5+.49*r*Math.cos(f)),
                photo.offsetTop+photo.offsetHeight*(.5+.49*r*Math.sin(f)),Math.random()];
      });
      function trace(now){
        if(token!==run||letter.hidden)return;
        const t=(now-start)/1000;
        pen.clearRect(0,0,box.width,box.height);
        if(t<2.5&&photo.offsetWidth){
          for(const [x,y,p] of rim){
            const u=(t-.45-p*.94)/1.08;
            if(u<0||u>1)continue;
            pen.globalAlpha=Math.sin(Math.PI*u)*.85;pen.fillStyle='#e39b3c';
            const dx=x+6*Math.cos(p*28),dy=y-19*u+4;
            pen.fillRect(dx,dy,1.8,1.8);
            if(p<.24){pen.fillStyle='#ffedac';pen.fillRect(dx-3,dy,7,1);pen.fillRect(dx,dy-4,1,9)}
          }
        }
        for(const [x,y,p,arrival] of dots){
          const u=(t-arrival+.39)/.91;
          if(u<0||u>1)continue;
          const k=Math.max(0,1-u*2);
          pen.fillStyle=p>4?'#e39521':'#ffc75b';pen.globalAlpha=Math.sin(Math.PI*u)*.9;
          const px=x+k*k*28*Math.cos(p),py=y-k*k*(12+18*Math.sin(p));
          pen.fillRect(px,py,1.6,1.6);
          if(p<.19){pen.fillRect(px-2,py,5,1);pen.fillRect(px,py-3,1,7)}
        }
        if(t<5.5)requestAnimationFrame(trace);
      }
      requestAnimationFrame(trace);
    },510);
  }
  paper.addEventListener('portraitready',write);
  new MutationObserver(write).observe(letter,{attributes:true,attributeFilter:['hidden']});
  return {fit,draw};
}
