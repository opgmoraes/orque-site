const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const systemReduced=matchMedia('(prefers-reduced-motion: reduce)')
let motionOn=false
try{
 motionOn=new URLSearchParams(location.search).get('motion')==='on'||localStorage.getItem('orque-motion')==='on'
 if(motionOn)localStorage.setItem('orque-motion','on')
}catch{}
document.documentElement.classList.toggle('motion-on',motionOn)
const reduced={get matches(){return systemReduced.matches&&!document.documentElement.classList.contains('motion-on')},addEventListener:(type,listener)=>systemReduced.addEventListener(type,listener)}
if(systemReduced.matches){
 const toggle=document.createElement('button')
 toggle.className='motion-toggle'
 toggle.type='button'
 toggle.textContent=motionOn?'Reduzir movimento':'Ativar animações'
 toggle.setAttribute('aria-label',toggle.textContent)
 toggle.onclick=()=>{
  try{localStorage.setItem('orque-motion',motionOn?'off':'on')}catch{}
  const next=new URL(location.href)
  next.searchParams.delete('motion')
  history.replaceState(null,'',next)
  location.reload()
 }
 document.body.append(toggle)
}
function move(el,frames,duration=650,delay=0){
 if(!reduced.matches)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.19,.8,.23,1)',fill:'backwards'})
}
function enter(el,delay=0){move(el,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],720,delay)}
all('[data-wa]').forEach(a=>a.href='https://wa.me/5561936182176?text='+encodeURIComponent('Oi! Quero acesso antecipado à Orque. Como faço para participar?'))
function menu(open){$('header').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>menu(e.target.closest('.menu')&&!$('header').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);$('.menu').focus()}})

const scenes=[
 ['Medicina','Consultório médico',[
 'Oi! Queria marcar minha primeira consulta. Vocês aceitam o plano Horizonte?',
 'Oi! Qual modalidade aparece na sua carteirinha?',
 'Horizonte Plus. Tem algum horário de manhã?',
 'Aceitamos o Plus, sim! Tenho terça às 8h ou quarta às 10h30. Qual fica melhor?',
 'Quarta às 10h30, por favor!',
 'Combinado! Sua primeira consulta ficou para quarta às 10h30. Até lá!']],
 ['Nutrição','Consultório de nutrição',[
 'Oi! Vou estar viajando na semana do retorno. Dá pra fazer por vídeo?',
 'Oi! Dá sim 😊 Quer manter a sexta às 9h ou prefere outro horário?',
 'Na sexta vou estar na estrada. Tem algo na segunda?',
 'Na segunda a nutri tem um horário às 17h. Serve pra você?',
 'Perfeito! Como eu entro na chamada?',
 'Seu retorno ficou para segunda às 17h. Vou te mandar o link por aqui antes da consulta.']],
 ['Odontologia','Consultório odontológico',[
 'Boa tarde! Preciso ajustar o aparelho, mas agora saio do trabalho às 18h.',
 'Boa tarde! Você quer continuar com a Dra. Ana?',
 'Isso! Só consigo chegar às 18h30.',
 'Ela atende até mais tarde às terças. Posso reservar o horário das 19h do dia 12?',
 'Pode sim, obrigada!',
 'Tudo certo! Manutenção com a Dra. Ana, terça, dia 12, às 19h.']],
 ['Clínica de saúde','Clínica de especialidades',[
 'Oi! Meu cardiologista mudou o dia da consulta? Recebi um aviso agora.',
 'Oi! Sim, o Dr. André não vai atender na sexta. Você prefere vir antes ou na semana que vem?',
 'Antes, se der. Já consegui folga na quinta.',
 'Ele abriu dois horários na quinta, às 9h e às 11h. Algum deles funciona?',
 'Às 11h seria ótimo.',
 'Pronto, troquei de sexta para quinta às 11h, com o Dr. André.']],
 ['Clínica odontológica','Clínica odontológica',[
 'Oi! Dá pra marcar a avaliação dos meus dois filhos na mesma tarde?',
 'Oi! Vamos tentar encaixar os dois 😊 Que dia fica mais fácil?',
 'Quarta, depois da escola. A gente chega às 16h.',
 'A odontopediatra tem 16h15 e 16h45 na quarta. Posso marcar um em seguida do outro?',
 'Sim, assim fica perfeito!',
 'Os dois horários estão confirmados. Esperamos vocês na quarta às 16h15!']],
 ['Estética','Clínica de estética',[
 'Oi! Queria fazer uma avaliação antes de escolher o procedimento. Vocês atendem sábado?',
 'Oi! Atendemos sim. Este sábado está cheio, mas tenho uma vaga no próximo, às 10h.',
 'Pode marcar. Se alguém desistir neste sábado, me avisa?',
 'Claro! Você consegue vir a qualquer hora de manhã?',
 'Só depois das 9h, por favor.',
 'Anotei na lista de espera. Se abrir uma vaga depois das 9h, te aviso. Seu horário do próximo sábado está garantido.']]
]
const icons=[
'M5 3H3v5a5 5 0 0 0 10 0V3h-2M8 13v2a6 6 0 0 0 12 0v-2M17 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
'M12 8C6 4 1 8 4 16s6 5 8 5 6 3 8-5S18 4 12 8ZM12 8Q10 2 17 2Q17 6 12 8Z',
'M12 4C8 1 2 3 4 10s3 12 5 11 1-7 3-7 1 6 3 7 4-4 5-11S16 1 12 4Z',
'M4 21V5q0-2 2-2h12q2 0 2 2v16ZM9 21v-6h6v6M12 6v6M9 9h6',
'M3 21h18M4 21V10h16v11M3 10l3-7h12l3 7M9 14q3 4 6 0',
'M12 3Q12 12 3 13Q12 14 12 22Q13 14 21 13Q13 12 12 3ZM19 2v5m-2.5-2.5h5']
const examples=[
 ['Oi! Queria conhecer a clínica. Preciso escolher um procedimento antes de ir?',
 'Oi! Pode marcar só uma avaliação. Você vai ter tempo de conversar com a profissional e tirar suas dúvidas.',
 'Ah, ótimo! Vocês atendem aos sábados?',
 'Sim, das 8h ao meio-dia. Quer que eu veja os horários deste sábado?'],
 ['Boa tarde! Vocês atendem pelo Horizonte?',
 'Boa tarde! Qual é o nome do plano que aparece na sua carteirinha?',
 'Aqui diz Horizonte Plus. É pra uma consulta com a Dra. Ana.',
 'A Dra. Ana atende pelo Plus, sim. Você prefere vir de manhã ou à tarde?'],
 ['Vou levar minha mãe amanhã. Ela usa cadeira de rodas. Tem uma entrada sem escada?',
 'Tem, sim! Pela entrada lateral vocês chegam direto ao elevador, sem passar por degraus.',
 'É do lado da farmácia?',
 'Isso! A porta fica ao lado da farmácia. Quer que eu envie a localização por aqui?'],
 ['Oi, minha consulta é amanhã às 8h ou às 8h30?',
 'Oi! Está marcada para amanhã às 8h30. Posso confirmar sua presença?',
 'Pode sim! Preciso chegar antes?',
 'Presença confirmada! Como é sua primeira visita, chegue às 8h15 para fazer o cadastro.'],
 ['Tenho consulta dia 20. Se abrir uma vaga antes, vocês podem me avisar?',
 'Claro! Qual período funciona melhor pra você?',
 'De manhã, depois das 9h. Tenho que deixar meu filho na escola.',
 'Combinado! Se surgir uma vaga de manhã depois das 9h, te aviso por aqui. Seu horário do dia 20 continua reservado.']
]

const topics=['Primeira consulta','Convênios','Como chegar','Confirmação de horário','Lista de espera']
const picker=$('.picker'),select=$('.mobileChoice select'),tabs=all('.switch button'),demo=$('#demo')
let active=0,mode=0,queue=[],played=false,topic=0
function stopChat(){
 queue.forEach(clearTimeout);queue=[]
 demo.getAnimations({subtree:true}).forEach(a=>a.cancel())
}
function playChat(instant=reduced.matches){
 if(!instant)depart()
 stopChat()
 played=false
 demo.replaceChildren()
 $('#skip').disabled=instant
 let time=0
 const lines=mode===1?examples[topic]:scenes[active][2]
 function schedule(fn,t){
  if(instant||!t){fn();return}
  queue.push(setTimeout(()=>{
   // Some browsers apply the media query before dispatching its change event.
   if(reduced.matches){playChat(true);return}
   fn()
  },t))
 }
 lines.forEach((line,i)=>{
 const bubble=document.createElement('div')
 bubble.className='msg'+(i%2?'':' mine')
 if(i%2&&!instant){
 schedule(()=>{bubble.classList.add('typing');bubble.innerHTML='<i></i><i></i><i></i>';demo.append(bubble);},time)
 time+=Math.min(1600,390+line.length*11)
 }
 schedule(()=>{
 const typing=bubble.classList.contains('typing')
 bubble.classList.remove('typing');bubble.textContent=line;demo.append(bubble)
 if(!instant){
  const from=typing?'inset(0 calc(100% - 56px) calc(100% - 34px) 0 round 18px)':'inset(0 round 18px)'
  move(bubble,[{opacity:typing ? .7 : 0,clipPath:from,transform:'translateY(8px) scale(.97)'},{opacity:1,clipPath:'inset(0 round 0px)',transform:'none'}],440)
 }
 
 if(i===lines.length-1){played=true;$('#skip').disabled=true}
 },time)
 time+=Math.max(840,Math.min(2350,line.length*24))
 })
}
function slider(){const b=tabs.find(t=>t.getAttribute('aria-pressed')==='true');$('.switch').style.cssText='--w:'+b.offsetWidth+'px;--x:'+(b.offsetLeft-5)+'px'}

function choices(){
 const items=mode===1?topics:scenes.map(s=>s[0])
 picker.replaceChildren()
 select.replaceChildren()
 items.forEach((name,i)=>{
 const b=document.createElement('button')
 b.innerHTML=mode===0?'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>':''
 b.append(name)
 b.onclick=()=>choose(i)
 picker.append(b)
 select.add(new Option(name,i))
 })
}
function choose(i){
 const before=picker.querySelector('[aria-pressed=true]')
 const last=before?.offsetTop
 if(mode===1)topic=i
 else active=i
 select.value=i
 all('.picker button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 const next=picker.children[i]
 if(last!==undefined&&last!==next.offsetTop&&next.offsetWidth){
   picker.style.setProperty('--jump',last-next.offsetTop+'px')
   picker.classList.remove('sliding')
   void picker.offsetWidth
   picker.classList.add('sliding')
 }
 $('#practice').textContent=mode===1?topics[i]:scenes[i][1]
 playChat()
 move($('.identity img'),[{transform:'rotate(-22deg) scale(.8)'},{transform:'none'}],480)
}
function book(){
 depart()
 demo.innerHTML='<div class="book"><sub>'+scenes[active][1]+'</sub><h3>Escolha um dia</h3><div id="days"><button>Quinta</button><button>Sexta</button></div></div><div class="book" id="times"></div><div id="result" aria-live="polite"></div>'
 const days=all('#days button')
 days.forEach((b,i)=>b.onclick=()=>{
 days.forEach(d=>d.classList.toggle('selected',d===b))
 $('#result').innerHTML=''
 $('#times').innerHTML='<strong>Horários disponíveis</strong><br>'+(i?['9h','14h']:['10h','15h']).map(h=>'<button>'+h+'</button>').join('')
 all('#times button').forEach(t=>t.onclick=()=>{
 all('#times button').forEach(k=>k.classList.toggle('selected',k===t))
 const res=$('#result')
 res.innerHTML='<div class="book">'+b.textContent+', às '+t.textContent+'<br><button>Confirmar horário</button></div>'
 enter(res);res.querySelector('button').onclick=()=>{res.innerHTML='<div class="book">✓ Consulta marcada<br>'+b.textContent+', às '+t.textContent+'</div>';enter(res)}
 })
 })
 
 days[0].click();enter(demo)
}
function show(index){
 stopChat()
 mode=index
 tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===mode));slider()
 const link=mode===2
 picker.hidden=link
 $('.mobileChoice').hidden=link
 $('.player').hidden=link
 $('.linkInfo').hidden=!link
 $('.identity sub').textContent=link?'Simulação de agendamento':'Conversa ilustrativa com IA'
 if(link){$('#practice').textContent='Agendamento online';book()}
 else{choices();choose(mode===1?topic:active)}
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 if(e.target===demo)show(0)
 else [...e.target.children].forEach((el,i)=>enter(el,i*85))
 observer.unobserve(e.target)
}),{threshold:.22})
all('.reveal,#demo').forEach(e=>observer.observe(e))
function start(index){observer.unobserve(demo);show(index)}
tabs.forEach((b,i)=>b.onclick=()=>start(i))
select.onchange=()=>{observer.unobserve(demo);choose(+select.value)}
$('#skip').onclick=()=>playChat(true)
$('#replay').onclick=()=>playChat()
reduced.addEventListener('change',()=>{if(reduced.matches&&mode!==2&&!played)playChat(true)})
all('#publico li').forEach((li,i)=>{
 const b=document.createElement('button')
 b.textContent=li.textContent+' ↗'
 b.onclick=()=>{active=i;start(0);$('.studio').scrollIntoView({block:'start'})}
 li.replaceChildren(b)
})
choices()
all('.picker button')[0].setAttribute('aria-pressed','true')
// Animate from the current height, including a second click mid-transition.
all('details').forEach(d=>{
 let current,expanded=d.open
 const summary=d.querySelector('summary')
 summary.addEventListener('click',e=>{
  if(reduced.matches){expanded=!d.open;return}
  e.preventDefault()
  const from=d.offsetHeight
  current?.cancel()
  expanded=!expanded
  d.open=expanded
  const to=d.offsetHeight
  d.open=true
  current=d.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],{duration:320,easing:'cubic-bezier(.2,.82,.2,1)'})
  current.onfinish=()=>{d.open=expanded;current=null}
 })
 reduced.addEventListener('change',()=>{if(current){current.cancel();current=null;d.open=expanded}})
})
// Rounded glass edge normal map, with native blur fallback.
function lens(){
 all('.glass').forEach(el=>el.style.removeProperty('backdrop-filter'))
 if(!CSS.supports('backdrop-filter','url(#lens)')||reduced.matches)return
 const svg=$('body>svg defs')
 all('.glass').forEach((el,i)=>{
 if(el.matches('.secondary')&&innerWidth<=560)return
 const w=el.offsetWidth,h=el.offsetHeight,c=document.createElement('canvas');c.width=w;c.height=h
 const ctx=c.getContext('2d'),data=ctx.createImageData(w,h),r=Math.min(h/2,parseFloat(getComputedStyle(el).borderRadius))
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const u=x-Math.max(r,Math.min(w-r,x)),v=y-Math.max(r,Math.min(h-r,y)),l=Math.hypot(u,v)||1
 const f=Math.pow(Math.max(0,1-(r-l)/9),2)*116/l,k=(w*y+x)*4
 data.data.set([128-u*f,128-v*f,128,255],k)
 }
 ctx.putImageData(data,0,0)
 $('#lens'+i)?.remove()
 svg.insertAdjacentHTML('beforeend','<filter id="lens'+i+'" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="'+c.toDataURL()+'" width="100%" height="100%" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="24" xChannelSelector="R" yChannelSelector="G"/></filter>')
 el.style.backdropFilter='blur(12px) saturate(155%) url(#lens'+i+')'
 })
}
let resize
function layout(){slider();lens()}
document.fonts.ready.then(layout)
addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(layout,120)})
