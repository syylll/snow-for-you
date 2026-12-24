const song=(()=>{
  const audio=document.getElementById('track'),button=document.getElementById('music');
  const label=document.querySelector('.greeting'),greeting=label.textContent;
  const lines=[
    '驯鹿的响铃 和雪花的相遇','当作是我对你离开 描绘的旋律','柴火写了序 暖和童话的过去','',
    '远方的烟囱冒着烟','该不会是我的卡片','那是我让圣诞老人','捎去的想念','壁炉的窗边','圣诞袜的许愿等待实现','',
    '梦境沉睡森林木屋','钟声敲醒雪地晨露','熟悉的微笑','那是你送我不想拆开的礼物','我放下圣诞的曲目','放不下没你的旅途',
    '当烛火点燃了孤独','我还在回想拥抱的温度','我的爱就像圣诞树顶的星星','装饰完到最后才能够献上真心',
    '等不及的你没有伫留的脚印','依偎怀里的热情已结冰','我的爱就像圣诞树顶的星星',
    '冰天雪地的夜里只为了你证明','你就像头也不回任性的流星','怎么体会极光的美丽',''
  ];
  const first=[17.31,20.9,24.44,29.25,31.15,33.34,35.43,37.3,38.97,40.38,43.9,45.72,47.39,49.38,50.5,52.84,54.81,56.59,58.17,59.98,63.05,66.78,70.26,74.06,77.55,81.39,84.75,88.45];
  const second=[103.78,106.04,108.12,110.01,111.82,113.35,116.6,118.38,120.2,122.03,123.14,125.64,127.49,129.26,130.86,132.65,135.64,139.56,143.01,146.83,150.24,154.06,157.45,161.2];
  let previous='',manual=false,ready=false,wanted=true,objectUrl='';
  const title=button.querySelector('span');
  function update(){
    const playing=!audio.paused&&!audio.ended;
    button.setAttribute('aria-pressed',String(playing));
    button.setAttribute('aria-label',playing?'暂停圣诞星':'播放圣诞星');
    title.textContent='圣诞星';
  }
  function play(explicit){
    if(!ready){if(explicit)title.textContent='载入中…';return}
    audio.play().catch(e=>{
      if(e.name==='NotAllowedError')update();
      else if(explicit&&audio.error)title.textContent='点击重试';
    });
  }
  button.onclick=()=>{
    manual=true;
    if(audio.paused){wanted=true;if(audio.error)audio.load();play(true)}
    else {wanted=false;audio.pause()}
  };
  for(const e of ['play','playing','pause','ended'])audio.addEventListener(e,update);
  document.addEventListener('WeixinJSBridgeReady',()=>{if(!manual&&audio.paused)play(false)},{once:true});
  document.getElementById('tree').addEventListener('click',()=>{if(!manual&&audio.paused&&!audio.ended)play(false)});
  // A local object URL supports accurate seeking on hosts without byte ranges.
  async function prepare(){
    const src=audio.dataset.src;
    if(src){
      try{
        const response=await fetch(src);
        if(!response.ok)throw Error('audio');
        const data=await response.blob();
        objectUrl=URL.createObjectURL(data);
        audio.src=objectUrl;
      }catch{audio.src=src}
    }
    ready=true;
    if(wanted)play(manual);
  }
  audio.addEventListener('error',()=>{
    if(objectUrl){
      URL.revokeObjectURL(objectUrl);objectUrl='';
      audio.src=audio.dataset.src;
      if(wanted)play(manual);
    }else title.textContent='点击重试';
  });
  prepare();
  const state={bass:0,voice:0,high:0,accent:0,star:0,meteor:0,t:0};
  function read(){
    const on=!audio.paused&&!audio.ended,t=audio.currentTime;
    const times=t>=second[0]?second:first;
    let i=times.length-1;
    while(i>=0&&times[i]>t)i--;
    const line=on&&i>=0?lines[i+(times===second?4:0)]:'';
    if(previous!==line){
      label.textContent=line||greeting;label.dataset.text=line;
      label.classList.toggle('sung',!!line);
      previous=line;
    }
    let f=0;
    if(line){
      f=Math.min(1,(t-times[i])/(times[i+1]-times[i]));
      label.style.setProperty('--rest',(100-100*f).toFixed(1)+'%');
    }
    const j=Math.floor(t*25)*3;
    function level(k){return on?(levels.charCodeAt(j+k)||0)/255:0}
    state.bass=level(0);state.voice=level(1);state.high=level(2);
    state.accent=line?Math.exp(-5*(t-times[i])):0;
    state.star=line.includes('星星')?Math.sin(Math.PI*f):0;
    state.meteor=line.includes('流星')?f:0;
    state.t=t;state.playing=on;
    return state;
  }
  return {read};
})();
