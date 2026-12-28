const spec={"spriteRectsXYWH":{"dumpling":[40,119,524,442],"redBowl":[632,119,597,439],"paddle":[14,633,1224,566]}}
const mediaFiles={"Gran.webp":"Gran.webp?v=d3e4149121b6","Pieces.webp":"Pieces.webp?v=fbe8a0343332","Counter.webp":"Counter.webp?v=5064704974eb","Meal.webp":"Meal.webp?v=3e8641e51526","Scenes.webp":"Scenes.webp?v=db59b868d6d7","Bowl.webp":"Bowl.webp?v=e522a96cea1c","One-More-Gran.mp3":"One-More-Gran.mp3?v=5c14f230c169","Catch.wav":"Catch.wav?v=dc75835b3405","Split.wav":"Split.wav?v=c6a97531b983","Land.wav":"Land.wav?v=c2e78b6e0964"}
const assetURL=name=>new URL(mediaFiles[name],import.meta.url).href
// Narrative and control copy live separately from the rules and timing.
const englishChapters=[
  {"name":"Just one","story":"“Come sit with me, Gran.”\nShe blows on Bo’s dumpling. Her own bowl is empty. “After the last customer.”","lessons":["One dumpling for each hollow dot."]},
  {"name":"Room for one more?","story":"Bo knocks twice. “He’s tiny, Gran.”\nA tuba squeezes through the door.\n“I meant the fellow behind it.”","lessons":["Send one through steam to feed two.","Two dumplings. Four hollow dots."]},
  {"name":"One whole band","story":"“One more musician?” Gran asks.\n“Just one band.” The drummer taps back twice. Three ribbons of steam rise.","lessons":["Wait for ×3 in the middle, then release.","Split three ways. Finish with care.","Watch which bowl needs three."]},
  {"name":"Make room","story":"The porter hears Bo’s two knocks.\n“I’ll clear the bowls,” he says.\n“Slide along, everyone!”","lessons":["Full bowls leave. The rest slide together.","Which bowl should leave first?","Catch the drummer’s beat twice."]},
  {"name":"The last train","story":"“One more what, Bo?”\nA whistle answers. Gran reaches for a much bigger rolling pin.","lessons":["Two triple arches take turns. Watch both.","The far bowl needs every serve.","One last carriage. Every dumpling counts."]},
  {"name":"One more, Gran?","story":"Two knocks. Gran looks down the track.\nNo more trains.\nThis time, someone pulls up a stool.","lessons":[""]}
]
const chineseChapters=[
  {name:'一块儿吃',
   story:'“奶奶，说好了一块儿吃的。”\n“哎，忙完这最后一位就来。”\n奶奶吹凉了小宝的饺子，自己的碗还空着。',
   lessons:['一个空圈，添一个饺子。']},
  {name:'就添一位',
   story:'笃，笃。“奶奶，他才这么点儿大。”\n一把大号横着挤进了门。\n“我说的是……后头吹号的那个。”',
   lessons:['穿过那道热气，两只碗里各落一个。','两个饺子，四个空圈。']},
  {name:'再添双筷子？',
   story:'“一位？”奶奶竖起一根手指。\n“一队。”小宝说，“一整支乐队。”\n笃，笃。打鼓的姑娘也轻轻敲了两下。',
   lessons:['瞄准中间，等 ×3 亮了再松手。','先分给三碗，再瞧瞧哪碗还缺。','瞧仔细了，哪碗要三个？']},
  {name:'大伙儿挪一挪',
   story:'小宝在窗棂上轻轻敲了两下。\n站台上的叔叔冲他眨了眨眼。\n“碗我来收。大伙儿往里挪挪！”',
   lessons:['盛满的碗一撤，剩下的就挨到一块儿了。','先盛满哪一碗好呢？','看准时机，连着接两次 ×3。']},
  {name:'末班车',
   story:'“这回又要添个什么呀？”\n小宝还没开口，汽笛先替他答了。\n奶奶二话没说，换了根最长的擀面杖。',
   lessons:['两道 ×3 轮流亮，瞧准了再出手。','每回都得给最右边那碗添一个。','最后一节车厢了，一个也不能少。']},
  {name:'奶奶，再来一个？',
   story:'笃，笃。奶奶又朝站台上望去。\n这回，响的是身后那张小板凳。\n“奶奶，您坐这儿。”',
   lessons:['']}
]
const numbers='一二三四五六'
const languages={
 en:{
  chapters:englishChapters,
  title:'One More, Gran?',opening:'One More, <em>Gran?</em>',
  buttons:['Start serving','Let him in','Join the band','Make room','Serve the train','Sit with Gran'],
  endLabel:'Six stops · Two bowls',endTitle:'Together, at last.',
  endStory:'The last train stays the night.\nFor once, the dumplings are still hot when Gran takes her first bite.',again:'Play again',
  chapter:i=>'Level '+(i+1)+' of 6',
  stop:(i,done)=>'Level '+(i+1)+', '+englishChapters[i].name+(done?', complete':''),
  count:(i,j,n)=>'Level '+(i+1)+(n>1?'   ·   Tray '+(j+1)+' / '+n:'   ·   '+englishChapters[i].name),
  time:n=>n+' s',stock:n=>n+' dumpling'+(n===1?'':'s')+' left',
  one:'Last dumpling',openingAim:'One dumpling per hollow dot',openingTip:'Slide to aim · Release to serve',clear:'All served!',
  lastBowl:'One bowl to go.',twoBowls:'The two bowls now share an arch.',threeBowls:'The triple moves to the middle.',
  tryUndo:'Try undoing the last serve.',serveNow:'This is the shot. Serve now.',
  moveLeft:'Slide left to line up the shot.',moveRight:'Slide right to line up the shot.',
  waitTriple:'Wait here for the red ×3.',waitClose:'Wait for the arch to close.',
  full:'That bowl is full. Try a hollow dot.',short:'Short a dumpling? Undo to try another way.',
  headings:['A little rest','The whistle blew','A few dots left'],
  explanations:['Aim with a drag or the arrow keys. Release or press Space to serve. Steam shares one dumpling between the glowing bowls.','Bo saves your place. Try the same tray again, or take the clock off.','Each hollow dot needs one serving. Undo your last move or try this tray again.'],
  resume:'Resume',retry:'Retry this tray',restart:'Restart this tray',undo:'Undo last serve',
  untimed:'Retry without a timer',gentleOn:'No rush on · Longer openings',gentleOff:'No rush · Longer openings, no timer',
  musicStart:'Tap to hear',musicOn:'Music on',musicOff:'Music off',sound:'Music and sound',toggleSound:'Toggle music and sound',audioError:'Audio unavailable · You can still play.',
  actions:{undo:['Undo','Undo last serve'],hint:['Hint','Show a winning move'],reset:['Retry','Retry this tray'],pause:['Pause','Pause']},
  route:'Level progress',nav:'Game controls',share:'Share the dumpling between both bowls',
  scene:'Dumpling paddle. Slide to aim, release to serve. Arrow keys to aim, Space to serve.',
  closing:['Bo blows on Gran’s dumpling, just as she did for him.','Bo holds two spoons to his eyes like Gran’s glasses. They laugh.'],
  summary:(i,left,stock,tip,aim)=>(i===5?'Bo and Gran have two empty bowls. One dumpling remains.':'Level '+(i+1)+'. Remaining from left '+left.join(', ')+'. Supply '+stock+'. '+tip)+' Aiming at '+aim.join(' and ')+'.'
 },
 'zh-CN':{
  chapters:chineseChapters,
  title:'奶奶，再来一个？',opening:'奶奶，<em>再来一个？</em>',
  buttons:['上饺子喽','快请进','开席喽','挪个座儿','招呼大伙儿','陪奶奶坐坐'],
  endLabel:'冬夜小站 · 尾声',endTitle:'两碗热饺子',
  endStory:'“奶奶，这回还等谁呀？”\n奶奶捧着热乎乎的碗，往小宝身边挪了挪。\n“等你呀。说好了一块儿吃的。”',again:'再玩一回',
  chapter:i=>'第'+numbers[i]+'关 · 共六关',
  stop:(i,done)=>'第'+numbers[i]+'关，'+chineseChapters[i].name+(done?'，已过关':''),
  count:(i,j,n)=>'第'+numbers[i]+'关 · '+(n>1?'第'+numbers[j]+'桌（共'+numbers[n-1]+'桌）':chineseChapters[i].name),
  time:n=>n+' 秒',stock:n=>'还剩 '+n+' 个饺子',
  one:'最后一个饺子',openingAim:'一个空圈，添一个饺子',openingTip:'左右滑动瞄准，松手上饺子',clear:'齐活儿！',
  lastBowl:'就剩这一碗了。',twoBowls:'两碗挨到一块儿了，试试一分为二。',threeBowls:'×3 现在移到正中间了。',
  tryUndo:'试试撤回上一步。',serveNow:'瞄准了，快出手！',
  moveLeft:'往左滑一点儿。',moveRight:'往右滑一点儿。',
  waitTriple:'先别动，等红色的 ×3 亮起来。',waitClose:'等热气散了再出手。',
  full:'这碗盛满了，找找还有空圈的碗。',short:'饺子不够分了，撤回一步试试。',
  headings:['歇会儿吧','汽笛响了','还差几个饺子'],
  explanations:['左右拖动瞄准，松手送出饺子。\n也可以用方向键瞄准，按空格键送出。\n穿过热气，亮着的碗里各添一个。','小宝给你留着位子呢。\n再试试这桌，也可以关掉倒计时。','每个空圈都还差一个饺子。\n可以撤回上一步，或从这桌重新开始。'],
  resume:'接着玩',retry:'这桌再来一回',restart:'这桌重来',undo:'撤回上一步',
  untimed:'关掉倒计时再试',gentleOn:'慢玩已开 · 热气散得慢',gentleOff:'慢慢玩 · 不计时，热气散得慢',
  musicStart:'轻点播放',musicOn:'音乐已开',musicOff:'音乐已关',sound:'音乐和音效',toggleSound:'开启或关闭音乐和音效',audioError:'声音暂时放不了，游戏可以照常玩。',
  actions:{undo:['撤回','撤回上一步'],hint:['提示','提示下一步怎么走'],reset:['重来','这桌重来'],pause:['暂停','暂停游戏']},
  route:'闯关进度',nav:'游戏操作',share:'把这个饺子分给奶奶和小宝',
  scene:'左右滑动木铲瞄准，松手送出饺子。也可以用方向键瞄准，按空格键送出。',
  closing:['小宝把饺子凑到嘴边，轻轻吹了吹。刚才奶奶也是这么给他吹的。','奶奶的眼镜蒙上了一层雾。小宝把两把勺子举到眼前，也戴上了“眼镜”。一老一小笑成了一团。'],
  summary:(i,left,stock,tip,aim)=>(i===5?'小宝和奶奶面前各有一只空碗，只剩一个饺子了。':'第'+numbers[i]+'关。从左往右，每碗还差的饺子数是'+left.join('、')+'。手里还有'+stock+'个。'+tip)+' 瞄准了第'+aim.join('、第')+'碗。'
 }
}

// Each tray contains the bowl order, the supply and an optional time limit.
const chapters=[
  {"image":"opening","board":"home","trays":[[[1,1,1],3]]},
  {"image":"horn","board":"horn","trays":[[[1,1,1],2],[[1,2,1],2]]},
  {"image":"band","board":"band","trays":[[[1,1,1],1],[[2,1,2],3],[[1,3,2],3]]},
  {"image":"platform","board":"platform","trays":[[[2,1,2],2],[[2,3,1],3],[[3,2,3],3]]},
  {"image":"crowd","board":"crowd","trays":[[[2,1,2,2],3,15],[[2,1,2,3],3,13],[[4,3,1,3],4,12]]},
  {"image":"stool","board":"home","trays":[[[1,1],1]]}
]
const travel=.52, approach=.22, shiftTime=.44
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const remaining=a=>a.reduce((s,v)=>s+v,0)
function arrangement(level,left) {
  const ids=left.map((_,i)=>i).filter(i=>level<3 || left[i]>0)
  const dx=[0,0,.338,.272,.215][ids.length]||0
  return ids.map((id,j)=>({id,x:.5+(j-(ids.length-1)/2)*dx}))
}
function legal(level,left) {
  const slots=arrangement(level,left)
  const moves=[]
  for(let size=level<1?1:level===1||level===5?2:3;size>=1;size--){
    for(let k=0;k<=slots.length-size;k++) {
      const dest=slots.slice(k,k+size).map(s=>s.id)
      if(dest.every(i=>left[i]>0))moves.push(dest)
    }
  }
  return moves
}
const subtract=(left,dest)=>left.map((v,i)=>v-Number(dest.includes(i)))
function plan(level,left,stock) {
  if(!remaining(left))return []
  if(!stock || Math.max(...left)>stock || remaining(left)>stock*3)return null
  for(const dest of legal(level,left)) {
    const rest=plan(level,subtract(left,dest),stock-1)
    if(rest) return [dest,...rest]
  }
  return null
}
// A single shot owns its original destinations until all of them land.
class Campaign {
  constructor(emit=()=>{}) {
    this.emit=emit;this.gentle=false;this.reduced=false
    this.t=0;this.paused=false;this.medals=[]
    this.story(0)
  }
  get chapter(){return chapters[this.level]}
  get last(){return this.level===5}
  get seconds(){return this.gentle?0:this.chapter.trays[this.tray][2]||0}
  get elapsed(){return this.began==null?0:this.t-this.began}
  get clock(){return Math.max(0,this.seconds-this.elapsed)}
  get open(){return this.phase==='aim' && !this.paused}
  get progress(){return this.t-this.since}
  setPhase(p){this.phase=p;this.since=this.t;this.emit('phase',p)}
  story(n){
    this.level=n;this.tray=0;this.returns=0;this.paused=false;this.helped=false
    this.shot=null;this.began=null;this.hint=null;this.history=[]
    this.setPhase('story')
  }
  start(tray=0){
    this.tray=tray;this.began=null;this.hint=null;this.notice='';this.until=0
    const [order,stock]=this.chapter.trays[tray]
    this.left=[...order];this.stock=stock;this.order=order
    this.history=[];this.returns=0;this.shot=null;this.previous=null;this.old=null
    this.paused=false;this.beatStart=this.t
    this.slots=arrangement(this.level,this.left)
    this.x=this.last ? .33 : this.level===1 ? .36 : .5
    this.steer(this.x,true)
    this.setPhase('aim');this.emit('order')
  }
  get pulse(){
    if(this.level<2 || this.last || this.slots.length<3 || this.left.some(v=>v===0)&&this.level===2)return null
    const four=this.slots.length===4
    const cadence=this.level===2?2.45:this.level===3?2.15:1.8
    const t=this.t-this.beatStart
    const part=Math.floor(t/cadence)
    const k=four?part%2+1:1
    const f=t/cadence-part
    const window=this.gentle ? .18 : this.level===2 ? .46 : this.level===3 ? .53 : .57
    return {k,active:f>=window,amount:f<window?f/window:(1-f)/(1-window)}
  }
  get lanes(){
    const all=[],s=this.slots,b=this.pulse
    for(let j=0;j<s.length;j++) {
      const arc=b?.k===j
      const targets=arc && b.active?s.slice(j-1,j+2).map(o=>o.id):[s[j].id]
      all.push({x:s[j].x,targets,arc:indexArc(arc,b)})
      if(this.level>0 && j+1<s.length) all.push({x:(s[j].x+s[j+1].x)/2,targets:[s[j].id,s[j+1].id]})
    }
    return all
    function indexArc(arc,beat){return arc?(beat.active?'lit':'soon'):''}
  }
  steer(x,force=false) {
    const L=this.lanes
    if(!L.length)return
    this.x=clamp(x,L[0].x,L.at(-1).x)
    let next=L.reduce((n,l,i)=>Math.abs(this.x-l.x)<Math.abs(this.x-L[n].x)?i:n,0)
    if(this.last && this.returns>=2 && Math.abs(this.x-.5)<.126)next=1
    if(force || !L[this.lane] || this.last || Math.abs(this.x-L[next].x)+.015<Math.abs(this.x-L[this.lane].x))this.lane=next
  }
  choose(i){const L=this.lanes;this.steer(L[clamp(i,0,L.length-1)].x,true)}
  tell(key,sec=2){this.notice=key;this.until=this.t+sec}
  assist(){
    if(!this.open || this.last)return
    this.helped=true
    this.hint=plan(this.level,this.left,this.stock)?.[0]||null
    if(!this.hint){this.tell('tryUndo',4);return}
    const i=this.slots.findIndex(s=>s.id===this.hint[0])
    const target=this.level===0 ? i:i*2+this.hint.length-1
    this.choose(target)
  }
  get hintKey(){
    if(!this.hint)return ''
    const here=this.lanes[this.lane]?.targets
    if(here?.join()===this.hint.join())return 'serveNow'
    const first=this.slots.findIndex(s=>s.id===this.hint[0])
    const desired=this.level===0?first:first*2+this.hint.length-1
    if(this.lane!==desired) return desired<this.lane?'moveLeft':'moveRight'
    if(this.hint.length===3)return 'waitTriple'
    return 'waitClose'
  }
  shoot(){
    if(!this.open)return false
    const lane=this.lanes[this.lane]
    if(lane.targets.some(i=>this.left[i]<=0)){this.tell('full');this.emit('bump');return false}
    this.hint=null;this.until=0
    this.shot={...lane,origin:this.x,start:this.t,passed:false,sendBack:this.last && lane.targets.length===1}
    if(this.began===null)this.began=this.t
    if(!this.last)this.history.push({left:[...this.left],stock:this.stock,x:this.x})
    this.stock--
    this.setPhase('flight');this.emit('launch',this.shot)
    return true
  }
  land(){
    const shot=this.shot
    if(shot.sendBack){
      this.returns++;this.emit('return',shot);this.setPhase('returning');return
    }
    this.shot=null;this.old=this.slots;this.previous=this.left
    this.left=subtract(this.left,shot.targets)
    this.emit('land',shot)
    if(!remaining(this.left)){
      this.setPhase('clear')
      if(this.last)this.emit('share')
      else this.emit('chime')
    } else if(!this.stock)this.fail('empty')
    else if(this.seconds && this.clock===0)this.fail('time')
    else if(arrangement(this.level,this.left).length!==this.slots.length){
      this.after=arrangement(this.level,this.left)
      this.setPhase('shift')
    } else this.ready()
  }
  ready(){
    this.setPhase('aim')
    if(this.history.length && !plan(this.level,this.left,this.stock))this.tell('short',5)
  }
  undo(){
    if(!this.history.length || this.last || this.paused || this.phase!=='aim' && this.phase!=='failed')return
    if(this.phase==='failed' && this.reason==='time')return
    const s=this.history.pop()
    this.left=s.left;this.stock=s.stock;this.shot=null;this.hint=null;this.until=0
    this.slots=arrangement(this.level,this.left);this.steer(s.x,true)
    this.helped=true;this.ready();this.emit('undo')
  }
  fail(reason){
    this.reason=reason
    this.helped=true;this.setPhase('failed')
  }
  pause(){if(!['story','failed','ending'].includes(this.phase))this.paused=true}
  advance(dt){
    if(this.paused)return
    const end=this.t+Math.max(0,dt)
    while(this.t<end){
      const p=this.phase
      let at=Infinity
      if(p==='flight')at=this.since+(this.shot.passed?travel:approach)
      if(p==='returning')at=this.since+.72
      if(p==='shift')at=this.since+shiftTime
      if(p==='clear')at=this.since+(this.last?1.32:1.04)
      if(p==='aim' && this.seconds && this.began!==null)at=this.began+this.seconds
      if(p==='meal')at=this.since+(this.step===0?3.4:3.9)
      if(at>end){this.t=end;return}
      this.t=Math.max(this.t,at)
      if(p==='flight'){
        if(!this.shot.passed){this.shot.passed=true;if(this.shot.targets.length>1)this.emit('gate',this.shot)}
        else this.land()
      } else if(p==='returning'){
        this.shot=null;this.stock=1;this.steer(this.returns>=2 ? .5 : this.x,true);this.ready()
      } else if(p==='shift'){
        this.slots=this.after;this.steer(this.x,true);this.ready()
      } else if(p==='aim')this.fail('time')
      else if(p==='clear'){
        if(this.last){this.step=0;this.setPhase('meal')}
        else if(this.tray+1<this.chapter.trays.length)this.start(this.tray+1)
        else {
          this.medals[this.level]=!this.helped
          this.story(this.level+1)
        }
      } else if(p==='meal'){
        if(this.step===0){this.step++;this.setPhase('meal')}
        else this.setPhase('ending')
      }
    }
  }
}


const tau=Math.PI*2, gold='#ffcb64', ivory='#fff1cb', ice='#acebff', rose='#ff9f81'
const limit=x=>Math.max(0,Math.min(1,x))
const blend=(a,b,t)=>a+(b-a)*t
function buffer(w,h,draw) {
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  draw(canvas.getContext('2d'))
  return canvas
}
function oval(c,x,y,w,h,fill,stroke,n=2) {
  c.beginPath(); c.ellipse(x,y,w,h,0,0,tau)
  if(fill) {c.fillStyle=fill;c.fill()}
  if(stroke) {c.strokeStyle=stroke;c.lineWidth=n;c.stroke()}
}
function line(c,path,color,width) {
  c.strokeStyle=color;c.lineWidth=width;c.stroke(path)
}
function star(c,x,y,r,color=ivory) {
  c.beginPath(); c.moveTo(x,y-r*1.4)
  c.quadraticCurveTo(x+r*.09,y-r*.08,x+r,y)
  c.quadraticCurveTo(x+r*.09,y+r*.1,x,y+r*1.4)
  c.quadraticCurveTo(x-r*.09,y+r*.1,x-r,y)
  c.quadraticCurveTo(x-r*.09,y-r*.08,x,y-r*1.4)
  c.fillStyle=color;c.fill()
}
function haze(color) {
  return buffer(200,200,c=>{
    const g=c.createRadialGradient(100,100,0,100,100,99)
    g.addColorStop(0,color);g.addColorStop(.42,color+'75');g.addColorStop(1,color+'00')
    c.fillStyle=g;c.fillRect(0,0,200,200)
  })
}
// Soft light, steam filaments and lettering are baked once at board resolution.
function arch(tint,n,preview=false) {
  return buffer(300,320,c=>{
    c.translate(150,238)
    c.lineCap='round'
    const pool=c.createRadialGradient(0,-4,0,0,-4,115)
    pool.addColorStop(0,tint+'93');pool.addColorStop(.62,tint+'51');pool.addColorStop(1,tint+'00')
    c.save();c.scale(1,.28);c.fillStyle=pool;c.fillRect(-120,-120,240,240);c.restore()
    const veil=c.createLinearGradient(0,-149,0,10)
    veil.addColorStop(0,tint+'71');veil.addColorStop(.47,'#20182a9a');veil.addColorStop(1,tint+'15')
    c.beginPath();c.moveTo(-70,0);c.bezierCurveTo(-115,-202,115,-202,70,0)
    c.fillStyle=veil;c.fill()
    oval(c,0,0,91,17,null,tint+'c4',2)
    oval(c,0,1,78,12,null,ivory+'96')
    const gradients=[tint+'14',tint+'2a',tint+'4f',tint,'#fffcec']
    for(let j=0;j<n;j++) {
      const a=78-j*14, h=163-j*19
      const p=new Path2D()
      p.moveTo(-a,-1)
      p.bezierCurveTo(-a+11,-45,-a-39,-h+19,-2,-h)
      p.bezierCurveTo(a-11,-h-6,a+13,-75,a,-1)
      for(let k=0;k<5;k++) line(c,p,gradients[k],[39,23,13,6,2.6][k])
    }
    for(const side of [-1,1]) {
      c.save();c.scale(side,1)
      const tail=new Path2D('M 49 -3 C 42 -39 96 -39 99 -76 C 103 -104 73 -94 88 -70 C 116 -26 126 -60 113 -64')
      const wisp=new Path2D('M 75 -5 C 103 -57 55 -80 69 -119 C 76 -142 48 -157 58 -177 Q 69 -191 61 -207')
      for(const p of [tail,wisp]) {
        line(c,p,tint+'27',14);line(c,p,tint+'55',6);line(c,p,ivory+'a0',2)
      }
      star(c,75,-5,10)
      c.restore()
    }
    if(preview) { star(c,0,-43,12);return }
    c.font='bold 68px Georgia,serif'
    c.textAlign='center';c.textBaseline='middle'
    c.shadowBlur=9;c.shadowColor='#160b10';c.shadowOffsetY=4
    c.fillStyle='#fff7dc';c.fillText('×'+n,0,-64)
  })
}
function label(c,word,x,y,size,fill=ivory,font='bold',align='center') {
  c.save();c.textAlign=align;c.textBaseline='middle';c.font=font+' '+size+'px Georgia,"Songti SC","Noto Serif CJK SC",serif'
  c.lineJoin='round';c.strokeStyle='#26110fc9';c.lineWidth=5;c.strokeText(word,x,y+2)
  c.fillStyle=fill;c.fillText(word,x,y);c.restore()
}
function shadow(c,texture,x,y,rx,ry,alpha=1) {
  c.save();c.globalAlpha*=alpha;c.drawImage(texture,x-rx,y-ry,2*rx,2*ry);c.restore()
}
function arrow(c,x,y,d=1) {
  c.save();c.translate(x,y);c.scale(d,1)
  const a=new Path2D('M -25 0 H 24 M 10 -14 L 26 0 L 10 14')
  line(c,a,'#562006',9);line(c,a,ivory,4.5);c.restore()
}

// The narrative sheets are still illustrations. Motion belongs to the independent
// objects at the counter, steam and light. The figures never deform.
const panels={horn:['Scenes',0,0],platform:['Scenes',1,0],stool:['Scenes',0,1],joke:['Scenes',1,1],
  opening:['Meal',0,0],crowd:['Meal',1,0],blow:['Meal',0,1],eat:['Meal',1,1]}
const W=941,H=1672,G=933,P=1314
const smooth=t=>t*t*(3-2*t)
function scenePic(c,art,name,inGame=false){
  let img,sx,sy,sw,sh
  if(name==='home'){
    img=art.Gran;sx=0;sw=img.width;sh=sw*396/W;sy=img.height*.53-sh*.5
  }else if(name==='band'){
    img=art.Counter
    sx=140;sy=0;sw=682;sh=inGame?250:682
  }else{
    const [id,col,row]=panels[name]
    img=art[id];sw=img.width/2-4;sh=img.height/2-4;sx=2+col*img.width/2;sy=2+row*img.height/2
    if(inGame){
      const center=({horn:.50,platform:.50,crowd:.50})[name]||.5
      const crop=sw*396/W
      sy+=sh*center-crop/2;sh=crop
    }
  }
  const height=inGame ? (name==='band'?345:396):W
  c.drawImage(img,sx,sy,sw,sh,0,0,W,height)
}
function counterBase(art,name){
  return buffer(W,H,c=>{
    scenePic(c,art,name,true)
    const edge=name==='band'?337:382
    c.drawImage(art.Counter,0,384,W,1288,0,edge,W,H-edge)
    const lip=c.createLinearGradient(0,edge,0,edge+30)
    ;['#180805','#7c351a','#e49046','#491d0e','#230f08','#5a2312'].forEach((color,i)=>lip.addColorStop(i/5,color))
    c.fillStyle=lip;c.fillRect(0,edge,W,30)
    const shade=c.createLinearGradient(0,0,0,H)
    for(const [p,a] of [[0,.72],[.078,0],[.215,0],[.24,.15],[.42,0],[.66,0],[.84,.27],[1,.9]])shade.addColorStop(p,'rgba(18,6,14,'+a+')')
    c.fillStyle=shade;c.fillRect(0,0,W,H)
  })
}
function porcelain(image){
  return buffer(160,122,c=>{
    c.beginPath();c.moveTo(7,35)
    c.bezierCurveTo(3,-5,153,-6,153,34)
    c.bezierCurveTo(151,62,134,86,117,96)
    c.lineTo(115,104);c.bezierCurveTo(107,117,52,117,45,104)
    c.lineTo(43,97);c.bezierCurveTo(22,81,10,59,7,35)
    c.closePath();c.clip()
    c.drawImage(image,190,253,160,122,0,0,160,122)
  })
}
function ribbon(c,x,y,n,scale,color,t){
  c.save();c.translate(x,y);c.scale(scale,scale)
  for(let j=0;j<n;j++){
    const p=new Path2D(),k=(j-(n-1)/2)*18
    const wave=Math.sin(t*2+j)*9
    p.moveTo(k,0);p.bezierCurveTo(k+20+wave,-25,k-26+wave,-50,k+wave,-79)
    line(c,p,color+'23',9);line(c,p,color+'75',2.5)
  }
  c.restore()
}
class Painter {
  constructor(canvas,spec,art){
    this.canvas=canvas;this.c=canvas.getContext('2d')
    this.spec=spec;this.art=art
    this.dark=haze('#100602');this.glow=haze('#ffac29');this.frost=haze('#fff8e9')
    this.arch={gold:arch(gold,2),ice:arch(ice,2),soon:arch(rose,3,true),three:arch(rose,3)}
    this.blue=porcelain(art.Counter)
    this.fx=[];this.recoil=-9;this.bounce=-9;this.key=''
  }
  sprite(name,x,y,w,a=0,alpha=1){
    const c=this.c,rc=this.spec.spriteRectsXYWH[name],h=w*rc[3]/rc[2]
    c.save();c.translate(x,y);c.rotate(a);c.globalAlpha*=alpha
    c.drawImage(this.art.Pieces,...rc,-w/2,-h/2,w,h);c.restore()
  }
  resize(width,dpr){
    const scale=Math.min(1,width*Math.max(1.8,dpr)/W)
    this.canvas.width=Math.round(W*scale);this.canvas.height=Math.round(H*scale)
    this.c.setTransform(this.canvas.width/W,0,0,this.canvas.height/H,0,0)
  }
  event(r,type,s){
    if(type==='order' || type==='undo'){this.fx=[];this.recoil=-9;this.bounce=-9}
    if(type==='launch')this.recoil=r.t
    if(type==='gate')this.fx.push({x:s.x*W,y:G-60,start:r.t})
    if(type==='bump')this.bounce=r.t
    if(type==='land'||type==='return'){
      for(const i of s.targets){
        const slot=r.slots.find(o=>o.id===i)
        this.fx.push({id:i,x:slot.x*W,y:this.mouth(r),start:r.t})
      }
    }
  }
  mouth(r){return r.last?511:465}
  story(r,time){
    const c=this.c,ending=r.phase==='ending',meal=r.phase==='meal'
    const name=ending?'eat':meal?(r.step?'joke':'blow'):r.chapter.image
    c.fillStyle='#111729';c.fillRect(0,0,W,H)
    c.save()
    if(meal)c.translate(0,(H-W)*.5)
    scenePic(c,this.art,name)
    if(meal){
      const g=c.createLinearGradient(0,0,0,W)
      g.addColorStop(0,'#111729');g.addColorStop(.11,'#11172900');g.addColorStop(.88,'#11172900');g.addColorStop(1,'#111729')
      c.fillStyle=g;c.fillRect(0,0,W,W)
    }
    c.restore()
    for(let i=0;i<22;i++) {
      const p=(time*.073+i*.618)%1
      const x=(i*133+56)%W+8*Math.sin(i+time)
      const y=(1-p)*H
      c.save();c.globalAlpha=Math.sin(p*Math.PI)*.64
      star(c,x,y,2+(i%5),gold);c.restore()
    }
    if(!r.reduced && r.progress<.32 && r.t>.01){
      c.fillStyle='rgba(14,16,29,'+(1-limit(r.progress/.32))+')';c.fillRect(0,0,W,H)
    }
  }
  bowl(r,id,x,y,scale,alpha,on,done){
    const c=this.c,red=r.last&&id===1
    c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(scale,scale)
    shadow(c,this.dark,0,64,130,44,.9)
    const draw=()=>red?this.sprite('redBowl',0,23,159):c.drawImage(this.blue,-80,-35)
    draw()
    const left=r.left[id]
    const n=r.order[id]-left
    const hit=this.fx.find(e=>e.id===id&&r.t-e.start<.35)
    if(n){
      oval(c,0,5,48,15,'#40200e57')
      const points=n===1?[[0,2]]:[[-20,5],[20,1],[0,-12],[4,10]]
      for(let j=0;j<n;j++){
        const [dx,dy]=points[j]
        const settle=!r.reduced && hit && j===n-1 ? 7*Math.sin(limit((r.t-hit.start)/.3)*Math.PI):0
        this.sprite('dumpling',dx,dy+settle,n>1?58:68,j%2?.1:-.27)
      }
    }
    if(hit && !r.reduced){
      const p=limit((r.t-hit.start)/.35)
      oval(c,0,2,15+p*48,7+p*15,null,'rgba(255,249,204,'+(1-p)+')',3)
    }
    // Re-mask the contents with the actual foreground rim.
    c.save();c.beginPath();c.ellipse(0,red?1:0,70,red?25:27,0,0,Math.PI)
    c.lineTo(-87,86);c.lineTo(87,86);c.closePath();c.clip();draw();c.restore()
    if(on||r.phase==='clear'){
      oval(c,0,0,75,32,null,'#ffac406e',14)
      oval(c,0,0,75,32,null,'#ffeb9a',4)
      star(c,75,0,10);star(c,-75,0,10)
    }
    if(r.last){c.restore();return}
    const reserved=r.shot?.targets.includes(id)
    if(done){
      const p=new Path2D('M-15 112 L-4 123 L17 100')
      line(c,p,'#371708',12);line(c,p,'#fcda8b',6)
    }else{
      shadow(c,this.dark,0,111,42+left*17,36,.97)
      for(let j=0;j<left;j++){
        const px=(j-(left-1)/2)*34
        oval(c,px,111,12.8,12.8,reserved&&j===0?'#ed9b3a':'#321607',on?'#ffda78':ivory,4.2)
        if(j===0&&reserved)star(c,px,111,9)
      }
    }
    c.restore()
  }
  curve(x,end,q,y){
    const d=end-x
    return [blend(x,end,q*(2-q))+Math.sign(d)*Math.sin(q*Math.PI)*14,blend(G,y,q)-Math.sin(q*Math.PI)*40]
  }
  lanes(r,t,L,slotX){
    const c=this.c,pulse=r.pulse,y=this.mouth(r)
    const crowded=r.slots.length===4
    const shot=r.shot
    const preview=(l,dests,opacity,color)=>{
      for(const i of dests){
        c.save();c.globalAlpha=opacity
        const path=new Path2D()
        let first=true
        for(let k=0;k<=32;k++){
          const [x,py]=this.curve(l.x*W,slotX[i],k/32,y)
          if(py>y+(r.last?85:150)&&py<G-(l.targets.length>1||l.arc?105:35)){
            if(first)path.moveTo(x,py);else path.lineTo(x,py)
            first=false
          }
        }
        c.setLineDash([5,20]);c.lineDashOffset=-t*58
        line(c,path,'#38110daa',9);line(c,path,color,5);c.restore()
      }
    }
    for(const [index,l] of L.entries()){
      const on=index===r.lane
      const ok=l.targets.every(i=>r.left[i]>0)
      if(l.arc==='soon' && !shot)preview(l,r.slots.slice(pulse.k-1,pulse.k+2).map(s=>s.id),.48,rose)
      if(on && ok && !shot)preview(l,l.targets,1,'#ffe387')
      if(!on && !r.level && ok)preview(l,l.targets,.26,gold)
      if(r.last && !on && l.targets.length===2)preview(l,l.targets,.58,ivory)
    }
    if(!shot){
      const path=new Path2D()
      path.moveTo(r.x*W,P-100)
      path.quadraticCurveTo(L[r.lane].x*W,G+143,L[r.lane].x*W,G+36)
      c.save();c.setLineDash([4,23]);c.lineDashOffset=-t*62
      line(c,path,'#461907ba',10);line(c,path,'#ffdf8d',6);c.restore()
    }
    for(const [index,l] of L.entries()){
      const on=index===r.lane, ok=l.targets.every(i=>r.left[i]>0)
      const lock=shot?.x===l.x
      const triple=lock?shot.targets.length===3:l.targets.length===3
      const waiting=l.arc==='soon'&&!shot
      const suggested=r.hint && r.hint.every(id=>l.targets.includes(id)) && l.targets.length===r.hint.length
      const paired=l.targets.length===2
      const x=l.x*W
      c.save();c.translate(x,G)
      if(!ok)c.globalAlpha=.3
      if(suggested) {
        shadow(c,this.glow,0,-54,104,158,.6+.2*Math.sin(t*6))
        const guide=new Path2D('M -19 97 L 0 78 L 19 97 M 0 80 V 126')
        line(c,guide,'#582404',11);line(c,guide,ivory,6)
      }
      if(triple||paired||waiting){
        const scale=r.last?(r.returns>=2?1.45:1.2):crowded?.64:pulse?.78:1.01
        const tex=triple?this.arch.three:waiting?this.arch.soon:on?this.arch.gold:this.arch.ice
        c.save();c.scale(scale,Math.max(scale,.84))
        if(waiting)c.globalAlpha=.58
        c.drawImage(tex,-150,-238)
        if(waiting)star(c,0,-66,9)
        for(let i=0;i<10;i++){
          const a=(i*.618+t*.44)%1
          star(c,(i%2?1:-1)*(62+Math.sin(i*43+a*6)*22),-a*209,(i%3===1?7:3)*Math.sin(a*Math.PI))
        }
        c.restore()
        if(l.arc && pulse && !shot){
          const width=crowded?87:112
          const meter=new Path2D()
          meter.moveTo(-width/2,38);meter.lineTo(width/2,38)
          line(c,meter,'#331219',11)
          const fill=new Path2D()
          fill.moveTo(-width/2,38);fill.lineTo(width*(pulse.amount-.5),38)
          line(c,fill,triple?'#ffeaad':'#ff976f',7)
          if(triple)shadow(c,this.glow,0,35,width,23,.64)
        }
      }else{
        const wide=r.level===0||r.slots.length<=2
        if(on)shadow(c,this.glow,0,0,86,44,.68)
        oval(c,0,0,wide?62:27,wide?15:10,'#401e1063',on?ivory:'#f4bd77',on?4:2.7)
        star(c,0,-1,on?16:10,on?ivory:'#ffd48d')
        if(wide||on) {
          const p=new Path2D('M -17 -39 L 0 -55 L 17 -39 M -11 -23 L 0 -33 L 11 -23')
          line(c,p,on?ivory:'#f7ca7788',on?5:4)
        }
      }
      c.restore()
    }
  }
  air(r,slotX,y){
    const c=this.c,s=r.shot
    if(!s||r.reduced)return
    const gate=s.x*W
    if(r.phase==='returning'){
      const q=limit(r.progress/.72)
      const sx=slotX[s.targets[0]]
      this.sprite('dumpling',blend(sx,r.x*W,q),blend(y,P-53,q)-Math.sin(q*Math.PI)*220,90,Math.sin(q*Math.PI)*.78-.22)
    }else if(r.progress<approach){
      const q=limit(r.progress/approach),x=blend(s.origin*W,gate,q),py=blend(P-55,G,q)
      shadow(c,this.dark,x+5,py+34,57,22,.65)
      this.sprite('dumpling',x,py-Math.sin(q*Math.PI)*56,85,-.33+.32*q)
    }else{
      const q=limit((r.progress-approach)/(travel-approach))
      for(const i of s.targets){
        const [x,py]=this.curve(gate,slotX[i],q,y)
        const lift=Math.sin(q*Math.PI)
        shadow(c,this.dark,x+2,py+35+40*lift,43-12*lift,19-7*lift,(1-q)*.86)
        shadow(c,this.glow,x,py+18,84,82,.43)
        this.sprite('dumpling',x,py,83,-.28+lift*(slotX[i]-gate)*.002)
      }
    }
  }
  paddle(r,t){
    const c=this.c,q=limit((r.t-this.recoil)/.23)
    const dx=r.reduced?0:Math.sin((r.t-this.bounce)*58)*16*(1-limit((r.t-this.bounce)/.31))
    const x=r.x*W+dx,y=P+(r.reduced?0:Math.sin(q*Math.PI)*19)
    const pw=304
    shadow(c,this.dark,x+6,y+40,202,78,.96)
    this.sprite('paddle',x,y,pw)
    for(let j=0;j<r.stock;j++){
      const at=(j-(r.stock-1)/2), size=r.stock>3?69:r.stock===3?79:92
      const sx=x+at*(r.stock>3?59:72)
      shadow(c,this.dark,sx,y-21,56,19,.8)
      this.sprite('dumpling',sx,y-53-Math.abs(at)*6+(r.reduced?0:Math.sin(t*3+j)*2),size,-.39+j*.19)
    }
    if(!r.last && r.phase==='aim' && !r.history.length){
      const dx=189+Math.sin(t*4)*6
      if(x>226)arrow(c,x-dx,y-6,-1)
      if(x<W-226)arrow(c,x+dx,y-6,1)
    }
  }
  draw(r){
    const c=this.c,t=r.reduced?0:r.t
    c.lineJoin='round';c.lineCap='round'
    if(['story','meal','ending'].includes(r.phase)){this.story(r,t);return}
    const name=r.chapter.board
    if(this.key!==name){this.background=counterBase(this.art,name);this.key=name}
    c.drawImage(this.background,0,0)
    const shifting=r.phase==='shift',clear=r.phase==='clear'
    const k=shifting?(r.reduced?1:smooth(limit(r.progress/shiftTime))):0
    const y=this.mouth(r)
    const slotX={}
    const L=r.lanes,selected=(r.shot||L[r.lane]).targets
    for(const s of r.slots){
      const dest=shifting?r.after.find(o=>o.id===s.id):s
      const x=blend(s.x,dest?.x??s.x,k)*W
      const pos=y-(dest?0:125*k)
      const scale=(r.last?(s.id===1?1.53:1.18):r.slots.length===4?1:1.12)
      slotX[s.id]=x
      this.bowl(r,s.id,x,pos,scale,dest?1:1-k,selected.includes(s.id)&&r.left[s.id]>0&&!shifting,!r.left[s.id])
      if(!r.left[s.id]&&!r.reduced)ribbon(c,x,pos-17,2,.85,ivory,t)
    }
    if(!shifting&&!clear)this.lanes(r,t,L,slotX)
    if(!clear)this.paddle(r,t)
    this.air(r,slotX,y)
    this.fx=this.fx.filter(e=>r.t-e.start<.57)
    if(!r.reduced)for(const e of this.fx){
      const u=limit((r.t-e.start)/.57)
      c.save();c.globalAlpha=1-u
      shadow(c,this.glow,e.x,e.y,139,96,.68)
      for(let i=0;i<13;i++){
        const a=i*2.4,d=(1-(1-u)**3)*(96+36*Math.sin(i*28))
        star(c,e.x+Math.cos(a)*d,e.y+Math.sin(a)*d*.81-32*u,5+(i%3)*4,i%2?ivory:gold)
      }
      c.restore()
    }
    if(clear&&!r.last){
      const h=870-(r.reduced?0:Math.sin(limit(r.progress)*Math.PI)*15)
      shadow(c,this.dark,W/2,h,387,148,.85)
      label(c,this.clearWord,W/2,h,72,ivory,document.documentElement.lang==='zh-CN'?'bold':'italic')
      star(c,237,h,13,gold);star(c,704,h,13,gold)
    }
  }
}

// All audio is decoded from the supplied recordings. The score follows the
// player's progress. Its position never controls a game transition.
class Sound {
  constructor(button,notice,strings){
    this.strings=strings
    this.button=button;this.notice=notice;this.active=true;this.mode='intro'
    this.voices=new Set()
    this.paused=false
    button.onclick=()=>{
      // A blocked intro has never played. The first click requests playback.
      if(this.waiting){this.unlock();return}
      this.active=!this.active
      if(this.active)this.unlock()
      else this.silence()
      this.ui()
    }
    // A browser may leave resume() pending until a trusted gesture. Try again
    // synchronously in that gesture, including touches on the cover artwork.
    const activate=e=>{
      if(!this.waiting || button.contains(e.target) || e.repeat || e.metaKey || e.ctrlKey || e.altKey)return
      this.unlock()
    }
    for(const type of ['pointerdown','pointerup','touchend','keydown','click']){
      document.addEventListener(type,activate,{capture:true,passive:true})
    }
    this.unlock()
  }
  get waiting(){
    return this.active && !this.paused && this.ctx?.state!=='running'
  }
  ui(){
    const pending=this.waiting
    // Autoplay permission is separate from the player's sound preference.
    this.button.setAttribute('aria-pressed',this.active)
    const label=this.button.querySelector('span')
    label.textContent=this.active?this.strings.musicOn:this.strings.musicOff
    if(pending)label.dataset.waiting=this.strings.musicStart
    else delete label.dataset.waiting
    this.button.title=pending?this.strings.musicStart:this.strings.toggleSound
    this.button.setAttribute('aria-label',pending?this.strings.musicOn+' · '+this.strings.musicStart:this.strings.sound)
  }
  unavailable(){
    this.loading=null;this.active=false;this.ui()
    this.notice.hidden=false;this.notice.textContent=this.strings.audioError
    setTimeout(()=>this.notice.hidden=true,3600)
  }
  unlock(){
    if(!this.active || this.paused || document.hidden)return
    try{
      if(!this.ctx){
        this.ctx=new (window.AudioContext||window.webkitAudioContext)()
        this.ctx.onstatechange=()=>this.ui()
      }
      const ctx=this.ctx
      // Do not await permission before decoding. The score is ready at the
      // start of the first gesture even when automatic playback is restricted.
      if(ctx.state!=='running')ctx.resume().catch(()=>this.ui())
      if(this.buffers)this.cue(this.mode)
      else if(!this.loading){
        this.loading=Promise.all(['One-More-Gran.mp3','Catch.wav','Split.wav','Land.wav'].map(async file=>{
          const response=await fetch(assetURL(file))
          if(!response.ok)throw Error('Missing cue')
          return ctx.decodeAudioData(await response.arrayBuffer())
        })).then(buffers=>{
          this.buffers=buffers
          this.cue(this.mode)
          this.ui()
        }).catch(()=>this.unavailable())
      }
      this.ui()
    }catch(error){
      if(error.name==='NotAllowedError')this.ui()
      else this.unavailable()
    }
  }
  fade(){
    if(!this.track)return
    const {source,amp}=this.track,t=this.ctx.currentTime
    amp.gain.cancelScheduledValues(t)
    amp.gain.setTargetAtTime(.00001,t,.09)
    source.stop(t+.55);this.track=null
  }
  silence(){
    this.fade()
    for(const s of this.voices)s.stop()
    this.voices.clear()
  }
  cue(mode){
    this.mode=mode
    if(this.track?.mode===mode)return
    this.fade()
    if(!this.active||this.paused||!this.buffers||mode==='quiet')return
    const ctx=this.ctx,t=ctx.currentTime
    const source=ctx.createBufferSource(),amp=ctx.createGain()
    source.buffer=this.buffers[0]
    const [from,to,loopStart,volume]={
      intro:[0,24,8,.74],band:[8,24,8,.79],train:[24,32,24,.79],end:[34,this.buffers[0].duration,null,.96]
    }[mode]
    if(loopStart!==null){
      source.loop=true;source.loopStart=loopStart;source.loopEnd=to
    }
    amp.gain.setValueAtTime(.001,t);amp.gain.linearRampToValueAtTime(volume,t+.25)
    source.connect(amp);amp.connect(ctx.destination)
    source.onended=()=>{source.disconnect();amp.disconnect()}
    source.start(t,from)
    this.track={mode,source,amp}
  }
  pause(){
    this.paused=true
    if(this.ctx)this.ctx.suspend().catch(()=>{})
  }
  resume(){
    this.paused=false
    this.unlock()
  }
  fx(index,vol,pitch=1,wait=0){
    if(!this.active||!this.buffers || this.ctx.state!=='running'||this.voices.size>7)return
    const ctx=this.ctx,s=ctx.createBufferSource(),amp=ctx.createGain(),t=ctx.currentTime+wait
    s.buffer=this.buffers[index];s.playbackRate.value=pitch
    amp.gain.setValueAtTime(vol,t);amp.gain.setTargetAtTime(.0001,t+.19,.12)
    s.connect(amp);amp.connect(ctx.destination)
    this.voices.add(s)
    s.onended=()=>{s.disconnect();amp.disconnect();this.voices.delete(s)}
    s.start(t);s.stop(t+.74)
  }
  event(r,type,p){
    if(type==='phase' && p==='story'){
      this.cue(r.last?'quiet':r.level===4?'train':r.level>=2?'band':'intro')
      if(r.level>0){this.fx(1,.58,.89);this.fx(1,.58,.89,.24)}
    }
    if(type==='launch')this.fx(1,.39)
    if(type==='bump'||type==='undo')this.fx(1,.26,.85)
    if(type==='gate')this.fx(2,.24,p.targets.length===3?1.15:1)
    if(type==='land'||type==='return')this.fx(3,.28)
    if(type==='chime')this.fx(3,.18,1.19,.12)
    if(type==='share'){this.fx(3,.24,1.12,.08);this.cue('end')}
  }
}








const $=selector=>document.querySelector(selector)
const stage=$('#stage'),field=$('#field'),canvas=$('#scene'),nav=$('nav')
const media=matchMedia('(prefers-reduced-motion: reduce)')
const params=new URLSearchParams(location.search)
const requested=params.get('lang')?.toLowerCase()
let locale=requested==='zh'||requested==='zh-cn'||requested==='zh-hans'?'zh-CN':
  requested==='en'?'en':document.documentElement.lang
let words=languages[locale]
const sound=new Sound($('#music'),$('#audioNotice'),words)
const art={}
await Promise.all(['Counter','Pieces','Gran','Scenes','Meal'].map(async name=>{
  const image=art[name]=new Image()
  image.src=assetURL(name+'.webp')
  await image.decode()
}))
const painter=new Painter(canvas,spec,art)
const r=new Campaign()
let id=null,last=performance.now(),lastState='',routeState=''
r.emit=(type,p)=>{painter.event(r,type,p);sound.event(r,type,p)}
r.reduced=media.matches
const put=(el,txt)=>{if(el.textContent!==txt)el.textContent=txt}
const visible=(el,v)=>{if(el.hidden===v)el.hidden=!v}
const actions=[$('#undo'),$('#hint'),$('#reset'),$('#pause')]
const resetFocus=()=>canvas.focus({preventScroll:true})

function resize(){
  const css=getComputedStyle(stage)
  const w=stage.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)
  const h=stage.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom)
  const rail=w>h*1.15&&h<610
  const head=rail?0:Math.min(76,Math.max(48,h*.084))
  const foot=rail?0:Math.min(82,Math.max(56,h*.092))
  const fw=Math.min(w-(rail?169:0),(h-head-foot-(rail?12:0))*941/1672)
  stage.classList.toggle('rail',rail)
  stage.style.setProperty('--fw',fw+'px')
  $('#route').style.height=rail?'':head+'px'
  nav.style.height=rail?'':foot+'px'
  field.style.width=fw+'px';field.style.height=fw*1672/941+'px'
  painter.resize(fw,devicePixelRatio)
  draw()
}
function route(){
  const key=r.level+'-'+r.phase
  if(routeState===key)return
  routeState=key
  const footer=['story','ending','meal'].includes(r.phase)
  $('#route').style.visibility=r.last&&!footer || r.phase==='meal'?'hidden':''
  $('#stops').replaceChildren(...chapters.map((ch,i)=>{
    const node=document.createElement('li')
    const done=i<r.level||r.phase==='ending'
    node.className=done?'done'+(r.medals[i]===false?' plain':''):i===r.level?'active':''
    node.setAttribute('aria-label',words.stop(i,done))
    if(i===r.level&&!done)node.setAttribute('aria-current','step')
    if(done)node.innerHTML='<svg viewBox="-22 -22 44 44"><use href="#flower"/></svg>'
    else node.textContent=i+1
    return node
  }))
}
function localize(code){
  locale=code
  words=languages[locale]
  document.documentElement.lang=code
  document.title=words.title
  const button=$('#language'),cn=code==='zh-CN'
  button.lang=cn?'en':'zh-CN'
  put(button.querySelector('span'),cn?'English':'简体中文')
  button.title=cn?'Switch to English':'切换到简体中文'
  button.setAttribute('aria-label',button.title)
  for(const [selector,label] of Object.entries({
    '#route':words.route,'#field':words.title,'#scene':words.scene,
    nav:words.nav
  }))$(selector).setAttribute('aria-label',label)
  for(const b of actions){
    const [caption,description]=words.actions[b.id]
    put(b.querySelector('span'),caption)
    b.title=description
    b.setAttribute('aria-label',description)
  }
  put($('#share'),words.share)
  sound.strings=words
  sound.ui()
  if(!$('#audioNotice').hidden)put($('#audioNotice'),words.audioError)
  painter.clearWord=words.clear
  lastState=routeState=''
}
function copy(ending){
  const i=r.level,chapter=words.chapters[i]
  put($('#chapter'),ending?words.endLabel:words.chapter(i))
  if(i===0)$('#title').innerHTML=words.opening
  else put($('#title'),ending?words.endTitle:chapter.name)
  put($('#story'),ending?words.endStory:chapter.story)
  put($('#next'),ending?words.again:words.buttons[i])
  $('#next').disabled=false
  $('#page').classList.toggle('ending',ending)
  if((ending || i>0) && document.activeElement!==$('#language'))$('#next').focus({preventScroll:true})
}
function overlay(){
  const pause=r.paused,expired=r.reason==='time',idx=pause?0:expired?1:2
  put($('#heading'),words.headings[idx])
  put($('#explain'),words.explanations[idx])
  put($('#resume'),pause?words.resume:words.retry)
  put($('#second'),pause?words.restart:words.undo)
  visible($('#second'),pause||!expired)
  visible($('#gentle'),r.level>=2 && !r.last)
  put($('#gentle'),!pause && expired?words.untimed:r.gentle?words.gentleOn:words.gentleOff)
  $('#gentle').setAttribute('aria-pressed',r.gentle)
  if(document.activeElement!==$('#language'))$('#resume').focus({preventScroll:true})
}
function display(){
  const phase=r.phase,book=phase==='story'||phase==='ending',closing=phase==='meal'
  const popup=phase==='failed'||r.paused
  const showPlay=!book&&!closing&&!r.last&&!popup
  const state=[phase,r.level,r.tray,r.paused,r.gentle,r.step].join('-')
  if(state!==lastState){
    lastState=state
    route()
    visible($('#page'),book)
    visible($('#overlay'),popup)
    visible($('#play'),showPlay)
    nav.classList.toggle('musicOnly',book||closing||popup)
    for(const b of actions)visible(b,showPlay||(b.id==='pause'&&r.last&&!closing&&!book&&!popup))
    visible($('#share'),r.last&&r.open)
    canvas.tabIndex=popup||book||closing?-1:0
    if(book||popup)put($('#summary'),'')
    if(book)copy(phase==='ending')
    else if(popup)overlay()
    else if(closing)put($('#summary'),words.closing[r.step])
    if(showPlay){
      $('#undo').disabled=!r.history.length||!r.open
      $('#hint').disabled=!r.open
      $('#reset').disabled=phase==='clear'
      const n=r.chapter.trays.length
      put($('#count'),words.count(r.level,r.tray,n))
      visible($('#timer'),!!r.seconds)
    }
  }
  if(closing||book||popup)return
  const selected=(r.shot||r.lanes[r.lane]).targets
  const aim=selected.map(i=>r.slots.findIndex(o=>o.id===i)+1)
  const demand=r.slots.map(s=>r.left[s.id])
  if(showPlay){
    if(r.seconds){
      put($('#timer'),words.time(Math.ceil(r.clock)))
      $('#timer').classList.toggle('low',r.clock<5)
    }
    const warning=r.until>r.t
    let lesson=words.chapters[r.level].lessons[r.tray]
    if(r.history.length && r.level>=3){
      if(r.slots.length===1)lesson=words.lastBowl
      else if(r.slots.length===2)lesson=words.twoBowls
      else if(r.slots.length===3 && r.level===4)lesson=words.threeBowls
    }
    const help=warning?words[r.notice]:words[r.hintKey]||lesson
    const first=r.level===0 && !r.history.length && !warning && !r.hint
    put($('#aim'),phase==='clear'?'':first?words.openingAim:phase==='flight' && !r.stock?words.one:words.stock(r.stock))
    put($('#tip'),phase==='clear'?'':first?words.openingTip:help)
  }
  put($('#summary'),words.summary(r.level,demand,r.stock,$('#tip').textContent,aim))
}
function draw(){painter.draw(r);display()}
function sync(now=performance.now()){
  const dt=Math.max(0,now-last)/1000
  last=Math.max(last,now)
  if(!document.hidden)r.advance(dt)
}
let painted=-1
function frame(now){
  const quiet=['story','ending'].includes(r.phase)
  if(!r.paused&&r.phase!=='failed'&&(!quiet||now-painted>42)){
    sync(now);draw();painted=now
  }
  requestAnimationFrame(frame)
}
function cancel(){
  const old=id;id=null
  if(old!==null&&canvas.hasPointerCapture(old))canvas.releasePointerCapture(old)
}
function resume(){
  r.paused=false;last=performance.now();sound.resume();resetFocus();draw()
}
function pause(){
  if(r.paused){resume();return}
  sync();cancel();r.pause()
  if(r.paused)sound.pause()
  draw()
}
function interrupt(){
  cancel()
  if(!r.paused&&!['story','failed','ending'].includes(r.phase))pause()
  else if(document.hidden)sound.pause()
}
function retry(){
  cancel();sound.resume();last=performance.now();r.helped=true;r.start(r.tray)
  resetFocus();draw()
}
function undo(){
  cancel();sync();r.undo();resetFocus();draw()
}
function start(){
  sound.resume();cancel()
  if(r.phase==='ending'){
    r.medals=[];r.story(0);draw();return
  }
  if(r.phase!=='story')return
  last=performance.now();r.start()
  resetFocus();draw()
}
$('#language').onclick=e=>{
  localize(locale==='en'?'zh-CN':'en')
  draw()
  if(e.detail && canvas.tabIndex===0)resetFocus()
}
$('#next').onclick=start
$('#reset').onclick=retry
$('#pause').onclick=pause
$('#resume').onclick=()=>r.paused?resume():retry()
$('#second').onclick=()=>r.paused?retry():undo()
$('#undo').onclick=undo
$('#gentle').onclick=()=>{
  if(r.phase==='failed'&&r.reason==='time'){r.gentle=true;retry();return}
  r.gentle=!r.gentle
  if(r.gentle)r.helped=true
  r.began=null;draw()
}
$('#hint').onclick=()=>{sync();cancel();r.assist();resetFocus();draw()}
$('#share').onclick=()=>{if(r.last&&r.open){r.choose(1);r.shoot();draw()}}
$('#music').addEventListener('click',e=>{if(e.detail&&r.open)resetFocus()})
const pos=e=>(e.clientX-canvas.getBoundingClientRect().left)/canvas.getBoundingClientRect().width
canvas.addEventListener('pointerdown',e=>{
  if(id!==null || e.button!==0 || !e.isPrimary || !r.open)return
  sync();if(!r.open)return
  id=e.pointerId;canvas.setPointerCapture(id);resetFocus()
  r.steer(pos(e),true);draw()
})
canvas.addEventListener('pointermove',e=>{
  if(id!==e.pointerId||!r.open)return
  sync();if(r.open)r.steer(pos(e));draw()
})
canvas.addEventListener('pointerup',e=>{
  if(e.pointerId!==id)return
  sync();cancel()
  if(r.open){r.steer(pos(e));r.shoot()}
  draw()
})
for(const name of ['lostpointercapture','pointercancel'])canvas.addEventListener(name,e=>{if(e.pointerId===id)cancel()})
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
  const key=e.code
  if(key==='Escape'){pause();return}
  if(e.target instanceof HTMLButtonElement && (key==='Enter'||key==='Space'))return
  if(['story','ending'].includes(r.phase) && (key==='Enter'||key==='Space')){e.preventDefault();start();return}
  if(!r.open||id!==null)return
  sync();if(!r.open)return
  if(['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(key)){
    e.preventDefault();r.choose(r.lane+(['KeyA','ArrowLeft'].includes(key)?-1:1));resetFocus()
  }else if(key==='Space'||key==='Enter'){e.preventDefault();r.shoot()}
  else if(key==='KeyZ')undo()
  else if(key==='KeyH')r.assist()
  else if(key==='KeyR')retry()
  draw()
})
media.addEventListener('change',e=>{r.reduced=e.matches;draw()})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)interrupt()
  else if(!r.paused){last=performance.now();sound.resume()}
})
window.addEventListener('pagehide',interrupt)
window.addEventListener('blur',interrupt)
window.addEventListener('resize',resize)
// A background tab may have become visible while the artwork decoded.
if(!sound.ctx && !document.hidden)sound.unlock()
localize(locale)
new ResizeObserver(resize).observe(stage)
resize()
requestAnimationFrame(frame)
stage.dataset.ready='yes'
