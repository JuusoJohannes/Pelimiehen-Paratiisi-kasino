const $=id=>document.getElementById(id);let state=JSON.parse(localStorage.getItem('pp_state')||'null')||{balance:1000,rounds:0,wins:0,history:[],user:null};let mode='login';
function save(){localStorage.setItem('pp_state',JSON.stringify(state));render()}
function fmt(n){return Math.floor(n).toLocaleString('fi-FI')+' PP'}
function render(){$('balance').textContent=fmt(state.balance);$('statBalance').textContent=fmt(state.balance);$('rounds').textContent=state.rounds;$('wins').textContent=state.wins;$('authOpen').textContent=state.user?state.user.email.split('@')[0]:'Kirjaudu';$('historyList').innerHTML=state.history.length?state.history.slice(0,8).map(x=>`<div class="history-row"><span>${x.name}</span><b style="color:${x.delta>=0?'#ff9b5e':'#d66'}">${x.delta>=0?'+':''}${fmt(x.delta)}</b></div>`).join(''):'Ei vielä pelattuja kierroksia.'}
function record(name,delta){state.balance=Math.max(0,state.balance+delta);state.rounds++;if(delta>0)state.wins++;state.history.unshift({name,delta});save()}
function openGame(g){let titles={slots:'Neon Slots',blackjack:'Blackjack',roulette:'Ruletti',dice:'Noppapeli',coin:'Kolikonheitto',plinko:'Plinko'};$('gameTitle').textContent=titles[g];let html=`<div class="game-controls"><label>Panos (PP)<input id="bet" type="number" min="1" max="${state.balance}" value="25"></label>`;
if(g==='roulette')html+=`<label>Valinta<select id="choice"><option value="red">Punainen (2x)</option><option value="black">Musta (2x)</option><option value="green">Vihreä (14x)</option></select></label>`;
if(g==='coin')html+=`<label>Valinta<select id="choice"><option value="kruuna">Kruuna</option><option value="klaava">Klaava</option></select></label>`;
html+=`<button class="primary full" id="playBtn">Pelaa kierros</button><div class="result" id="result">Onnea peliin!</div></div>`;$('gameArea').innerHTML=html;$('gameModal').classList.remove('hidden');$('playBtn').onclick=()=>play(g)}
function closeGame(){$('gameModal').classList.add('hidden')}
function play(g){let bet=Math.floor(+$('bet').value);if(!bet||bet<1||bet>state.balance){$('result').textContent='Tarkista panos ja saldo.';return}let win=false,mult=0,msg='';if(g==='slots'){let a=Array.from({length:3},()=>['🍊','🍒','🔔','7️⃣','💎'][Math.floor(Math.random()*5)]);msg=a.join('  ');win=a[0]===a[1]&&a[1]===a[2];mult=win?8:(new Set(a).size<3?2:0)}
if(g==='blackjack'){let p= Math.floor(Math.random()*11)+11,d=Math.floor(Math.random()*11)+8;msg=`Sinä ${p} — Jakaja ${d}`;win=p<=21&&(d>21||p>d);mult=win?2:0}
if(g==='roulette'){let n=Math.floor(Math.random()*37),color=n===0?'green':n%2?'red':'black';msg=`Numero ${n} · ${color}`;win=$('choice').value===color;mult=color==='green'?14:2}
if(g==='dice'){let n=Math.floor(Math.random()*6)+1;msg=`Noppa näytti: ${n}`;win=n>=4;mult=win?2:0}
if(g==='coin'){let c=Math.random()<.5?'kruuna':'klaava';msg=`Tulos: ${c}`;win=$('choice').value===c;mult=2}
if(g==='plinko'){let m=[0,0.5,1,2,5,2,1,0.5,0][Math.floor(Math.random()*9)];msg=`Kiekko osui kertoimeen ${m}x`;win=m>1;mult=m}
let delta=win?Math.floor(bet*(mult-1)):-bet;if(g==='plinko'&&mult===1)delta=0;record(({slots:'Neon Slots',blackjack:'Blackjack',roulette:'Ruletti',dice:'Noppapeli',coin:'Kolikonheitto',plinko:'Plinko'})[g],delta);$('result').textContent=`${msg} — ${delta>0?'VOITIT '+fmt(delta):delta<0?'HÄVISIT '+fmt(-delta):'EI VOITTOA'}`}
$('authOpen').onclick=()=>{$('authModal').classList.remove('hidden');$('authTitle').textContent=mode==='login'?'Kirjaudu sisään':'Luo pelaajatili';$('authMsg').textContent='Tämä on paikallinen demotili. Älä käytä samaa salasanaa kuin muissa palveluissa.'};
function closeAuth(){$('authModal').classList.add('hidden')}
$('switchAuth').onclick=()=>{mode=mode==='login'?'register':'login';$('authTitle').textContent=mode==='login'?'Kirjaudu sisään':'Luo pelaajatili';$('switchAuth').textContent=mode==='login'?'Luo uusi tili':'Minulla on jo tili'};
$('authForm').onsubmit=e=>{e.preventDefault();let email=$('email').value;state.user={email};save();$('authMsg').textContent='Kirjautuminen onnistui tällä laitteella.';setTimeout(closeAuth,600)};
render();