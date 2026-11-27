
function $(i){return document.getElementById(i)}
var R=document.documentElement;
function sv(k,v){try{localStorage.setItem(k,v)}catch(e){}}function ld(k){try{return localStorage.getItem(k)}catch(e){return null}}
var sz=+ld('sz')||16;R.style.fontSize=sz+'px';
if(ld('theme'))R.setAttribute('data-theme',ld('theme'));if(ld('contrast'))R.setAttribute('data-contrast','on');
function fs(d){sz=Math.min(22,Math.max(13,sz+d*2));R.style.fontSize=sz+'px';sv('sz',sz)}
function tg(k){var a=k=='theme'?'data-theme':'data-contrast',v=k=='theme'?'light':'on';if(R.getAttribute(a)==v){R.removeAttribute(a);sv(k,'')}else{R.setAttribute(a,v);sv(k,v)}document.dispatchEvent(new Event('themechange'))}
function menu(){var u=$('navlist');var o=u.classList.toggle('open');$('menu').setAttribute('aria-expanded',o)}
function demo(e,t){e.preventDefault();var m=$('msg');m.textContent=t;m.style.display='block';return false}
function sh(k,b){var t=TEAMS[k];return '<span class="shield'+(b?' big':'')+'" style="background:'+t[2]+'" role="img" aria-label="Escudo do '+t[0]+'">'+t[1]+'</span>'}
function ini(n){return n.split(' ').filter(function(x){return x.length>2}).map(function(x){return x[0]}).slice(0,2).join('')}
function match(g){var c=g[6]=='Encerrada'?'end':g[6]=='Agendada'?'sch':'live',a=g[2]==null?'–':g[2],b=g[3]==null?'–':g[3],s=g[7];
return '<article class="card match"><div class="mt"><span class="muted">'+g[5]+'</span><span class="tag '+c+'">'+g[6]+'</span></div><div class="mrow">'+sh(g[0])+'<span class="nm">'+TEAMS[g[0]][0]+'</span><span class="sc">'+a+'</span></div><div class="mrow">'+sh(g[1])+'<span class="nm">'+TEAMS[g[1]][0]+'</span><span class="sc">'+b+'</span></div>'+(s?'<div><div class="mini"><span>Posse</span><span>'+s[0]+'% x '+(100-s[0])+'%</span></div><div class="pbar" aria-hidden="true"><i style="width:'+s[0]+'%"></i></div></div><div class="mini"><span>Finalizações</span><span>'+s[1]+' x '+s[2]+'</span></div>':'')+'<div class="mini"><span>🗓 '+g[4]+'</span></div></article>'}
function club(c){var k=c[0],w=0;LEAGUES.forEach(function(l){l[2].forEach(function(r){if(r[0]==k)w=r[1]})});
return '<article class="card"><div class="pl">'+sh(k,1)+'<div><b>'+TEAMS[k][0]+'</b><div class="muted">'+c[1]+' · fundado em '+c[2]+'</div></div></div><p class="muted" style="margin:.8rem 0 0">🏟 '+c[3]+'</p><div class="kpis"><div><b>'+c[4]+'</b><span>Títulos</span></div><div><b>'+c[5]+'</b><span>Jogadores</span></div><div><b>'+w+'</b><span>Vitórias na liga</span></div></div></article>'}
function player(p){return '<article class="card"><div class="pl"><div class="av" style="background:'+TEAMS[p[5]][2]+'" role="img" aria-label="Foto de '+p[1]+'">'+ini(p[1])+'</div><div><b>'+p[0]+'</b><div class="muted">'+p[4]+' · '+TEAMS[p[5]][0]+'</div><div class="muted">'+p[2]+' anos · '+p[3]+'</div></div></div><div class="kpis"><div><b>'+p[6]+'</b><span>Partidas</span></div><div><b>'+p[7]+'</b><span>Gols</span></div><div><b>'+p[8]+'</b><span>Assistências</span></div></div></article>'}
function fill(id,h){var e=$(id);if(e)e.innerHTML=h}
fill('home-rec',GAMES.slice(0,3).map(match).join(''));fill('home-prox',GAMES.slice(5,8).map(match).join(''));
fill('games-rec',GAMES.slice(0,5).map(match).join(''));fill('games-prox',GAMES.slice(5).map(match).join(''));
fill('home-clubs',[0,1,2,5].map(function(i){return club(CLUBS[i])}).join(''));fill('clubs-all',CLUBS.map(club).join(''));
fill('home-players',PLAYERS.slice(0,4).map(player).join(''));fill('players-all',PLAYERS.map(player).join(''));
var tg_=0,ta=0;PLAYERS.forEach(function(p){tg_+=p[7];ta+=p[8]});
fill('home-nums',[["⚽","1.248","Gols na temporada"],["📅","482","Partidas disputadas"],["🏆","2,6","Gols por jogo"],["⭐","38%","Vitórias do mandante"]].map(function(n){return '<div class="card"><div aria-hidden="true">'+n[0]+'</div><div class="num">'+n[1]+'</div><div class="muted">'+n[2]+'</div></div>'}).join(''));
var SL=[["Clássico em Madri","Real Madrid vence o Barcelona por 2 a 1 e abre vantagem na LaLiga.","linear-gradient(135deg,#1a3f8f,#101B2D 75%)"],["Corrida pela artilharia","Erling Haaland chega a 29 gols e lidera a lista dos maiores goleadores.","linear-gradient(135deg,#0c6b49,#101B2D 75%)"],["Brasileirão em alta","Flamengo e Palmeiras empatam sem gols e seguem na disputa pelo topo.","linear-gradient(135deg,#7a5a0e,#101B2D 75%)"]],si=0,st;
function hero(n){var h=$('hero');if(!h)return;si=n;h.style.background=SL[n][2];h.innerHTML='<div><h1>'+SL[n][0]+'</h1><p>'+SL[n][1]+'</p><a class="btn pri" href="jogos.html">Ver jogos</a><div class="dots" role="group" aria-label="Slides do banner">'+SL.map(function(_,k){return '<button class="'+(k==n?'on':'')+'" onclick="hero('+k+');auto(0)" aria-label="Slide '+(k+1)+'"></button>'}).join('')+'</div></div>'}
function auto(on){clearInterval(st);if(on)st=setInterval(function(){hero((si+1)%SL.length)},6000)}
hero(0);auto(1);
function camp(n){var t=$('tabs');if(!t)return;t.innerHTML=LEAGUES.map(function(l,k){return '<button class="btn'+(k==n?' on':'')+'" onclick="camp('+k+')">'+l[0]+'</button>'}).join('');$('ctitle').textContent=LEAGUES[n][1]+' · '+LEAGUES[n][0];
$('tbody').innerHTML=LEAGUES[n][2].map(function(r,k){var j=r[1]+r[2]+r[3],sg=r[4]-r[5];return '<tr class="'+(k<2?'top':'')+'"><td>'+(k+1)+'</td><td class="l club">'+sh(r[0])+TEAMS[r[0]][0]+'</td><td class="pts">'+(r[1]*3+r[2])+'</td><td>'+j+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+'</td><td>'+(sg>0?'+':'')+sg+'</td></tr>'}).join('')}
camp(0);
var C1,C2;
function charts(){if(!$('s1')||typeof Chart=='undefined')return;var cs=getComputedStyle(R),tx=cs.getPropertyValue('--muted'),gr=cs.getPropertyValue('--green'),go=cs.getPropertyValue('--gold'),ln=cs.getPropertyValue('--line');
var a=PLAYERS[$('s1').value],b=PLAYERS[$('s2').value],L=['Gols','Assistências','Partidas','Finalizações/10','Participações'];
function d(p){return [p[7],p[8],p[6],Math.round(p[9]/10),p[7]+p[8]]}
if(C1)C1.destroy();if(C2)C2.destroy();
var sc={x:{ticks:{color:tx},grid:{color:ln}},y:{ticks:{color:tx},grid:{color:ln}}};
C1=new Chart($('c1'),{type:'bar',data:{labels:L,datasets:[{label:a[1],data:d(a),backgroundColor:gr},{label:b[1],data:d(b),backgroundColor:go}]},options:{maintainAspectRatio:false,scales:sc,plugins:{legend:{labels:{color:tx}}}}});
var o=PLAYERS.slice().sort(function(x,y){return y[7]+y[8]-x[7]-x[8]});
C2=new Chart($('c2'),{type:'bar',data:{labels:o.map(function(p){return p[1]}),datasets:[{label:'Participações em gols',data:o.map(function(p){return p[7]+p[8]}),backgroundColor:gr}]},options:{indexAxis:'y',maintainAspectRatio:false,scales:sc,plugins:{legend:{labels:{color:tx}}}}});
var m=[['Gols',7],['Assistências',8],['Partidas',6],['Finalizações',9]];
$('cmpt').innerHTML=m.map(function(k){var x=a[k[1]],y=b[k[1]];return '<tr><td>'+x+'</td><th scope="row">'+k[0]+'</th><td>'+y+'</td></tr>'}).join('')+'<tr><td>'+(a[7]+a[8])+'</td><th scope="row">Participações em gols</th><td>'+(b[7]+b[8])+'</td></tr>';$('na').textContent=a[1];$('nb').textContent=b[1]}
if($('s1')){var op=PLAYERS.map(function(p,i){return '<option value="'+i+'">'+p[1]+'</option>'}).join('');$('s1').innerHTML=op;$('s2').innerHTML=op;$('s2').value=3;$('s1').onchange=charts;$('s2').onchange=charts;
fill('topstats',PLAYERS.slice().sort(function(x,y){return y[7]-x[7]}).map(function(p,i){return '<tr><td>'+(i+1)+'</td><td class="l club">'+sh(p[5])+p[1]+'</td><td>'+p[6]+'</td><td class="pts" style="color:var(--gold)">'+p[7]+'</td><td>'+p[8]+'</td><td>'+p[9]+'</td><td>'+(p[7]+p[8])+'</td></tr>'}).join(''));
window.addEventListener('load',charts);document.addEventListener('themechange',charts)}
