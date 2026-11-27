
function $(i){return document.getElementById(i)}
var R=document.documentElement;
function sv(k,v){try{localStorage.setItem(k,v)}catch(e){}}function ld(k){try{return localStorage.getItem(k)}catch(e){return null}}
var sz=+ld('sz')||16;R.style.fontSize=sz+'px';
if(ld('theme'))R.setAttribute('data-theme',ld('theme'));if(ld('contrast'))R.setAttribute('data-contrast','on');
function fs(d){sz=Math.min(22,Math.max(13,sz+d*2));R.style.fontSize=sz+'px';sv('sz',sz)}
function tg(k){var a=k=='theme'?'data-theme':'data-contrast',v=k=='theme'?'light':'on';if(R.getAttribute(a)==v){R.removeAttribute(a);sv(k,'')}else{R.setAttribute(a,v);sv(k,v)}document.dispatchEvent(new Event('themechange'))}
function menu(){var u=$('navlist');var o=u.classList.toggle('open');$('menu').setAttribute('aria-expanded',o)}
function demo(e,t){e.preventDefault();var m=$('msg');m.textContent=t;m.style.display='block';return false}
function sh(k,b,e){var t=TEAMS[k],u=TEAM_LOGOS[k];return '<span class="shield'+(b?' '+(b===1?'big':b):'')+(u?'':' fb')+'" style="--c:'+t[2]+'" data-i="'+t[1]+'">'+(u?'<img src="'+u+'" alt="Escudo do '+t[0]+'"'+(e?'':' loading="lazy"')+' decoding="async" referrerpolicy="no-referrer" onerror="lf(this)">':t[1])+'</span>'}
function av(p){var u=typeof PLAYER_PHOTOS!='undefined'&&PLAYER_PHOTOS[p[1]],c=TEAMS[p[5]][2];return u?'<div class="av" style="background:'+c+'" data-i="'+ini(p[1])+'"><img src="'+u+'" alt="Foto de '+p[1]+'" width="256" height="256" loading="lazy" decoding="async" onerror="pf(this)"></div>':'<div class="av" style="background:'+c+'" role="img" aria-label="Foto de '+p[1]+'">'+ini(p[1])+'</div>'}
function pf(i){var p=i.parentNode;p.setAttribute('role','img');p.setAttribute('aria-label',i.alt);p.textContent=p.dataset.i}
function lf(i){var p=i.parentNode;p.classList.add('fb');p.setAttribute('role','img');p.setAttribute('aria-label',i.alt);p.textContent=p.dataset.i}
function ini(n){return n.split(' ').filter(function(x){return x.length>2}).map(function(x){return x[0]}).slice(0,2).join('')}
function match(g){var c=g[6]=='Encerrada'?'end':g[6]=='Agendada'?'sch':'live',a=g[2]==null?'–':g[2],b=g[3]==null?'–':g[3],s=g[7];
return '<article class="card match"><div class="mt"><span class="muted">'+g[5]+'</span><span class="tag '+c+'">'+g[6]+'</span></div><div class="mrow">'+sh(g[0])+'<span class="nm">'+TEAMS[g[0]][0]+'</span><span class="sc">'+a+'</span></div><div class="mrow">'+sh(g[1])+'<span class="nm">'+TEAMS[g[1]][0]+'</span><span class="sc">'+b+'</span></div>'+(s?'<div><div class="mini"><span>Posse</span><span>'+s[0]+'% x '+(100-s[0])+'%</span></div><div class="pbar" aria-hidden="true"><i style="width:'+s[0]+'%"></i></div></div><div class="mini"><span>Finalizações</span><span>'+s[1]+' x '+s[2]+'</span></div>':'')+'<div class="mini"><span>🗓 '+g[4]+'</span></div></article>'}
function club(c){var k=c[0],w=0;LEAGUES.forEach(function(l){l[2].forEach(function(r){if(r[0]==k)w=r[1]})});
return '<article class="card"><div class="pl">'+sh(k,1)+'<div><b>'+TEAMS[k][0]+'</b><div class="muted">'+c[1]+' · fundado em '+c[2]+'</div></div></div><p class="muted" style="margin:.8rem 0 0">🏟 '+c[3]+'</p><div class="kpis"><div><b>'+c[4]+'</b><span>Títulos</span></div><div><b>'+c[5]+'</b><span>Jogadores</span></div><div><b>'+w+'</b><span>Vitórias na liga</span></div></div></article>'}
function player(p){return '<article class="card"><div class="pl">'+av(p)+'<div><b>'+p[0]+'</b><div class="muted">'+p[4]+' · '+TEAMS[p[5]][0]+'</div><div class="muted">'+p[2]+' anos · '+p[3]+'</div></div></div><div class="kpis"><div><b>'+p[6]+'</b><span>Partidas</span></div><div><b>'+p[7]+'</b><span>Gols</span></div><div><b>'+p[8]+'</b><span>Assistências</span></div></div></article>'}
function fill(id,h){var e=$(id);if(e)e.innerHTML=h}
fill('home-rec',GAMES.slice(0,3).map(match).join(''));fill('home-prox',GAMES.slice(5,8).map(match).join(''));
fill('games-rec',GAMES.slice(0,5).map(match).join(''));fill('games-prox',GAMES.slice(5).map(match).join(''));
fill('home-clubs',[0,1,2,5].map(function(i){return club(CLUBS[i])}).join(''));fill('clubs-all',CLUBS.map(club).join(''));
fill('home-players',PLAYERS.slice(0,4).map(player).join(''));fill('players-all',PLAYERS.map(player).join(''));
fill('home-nums',[["⚽","1.248","Gols na temporada"],["📅","482","Partidas disputadas"],["🏆","2,6","Gols por jogo"],["⭐","38%","Vitórias do mandante"]].map(function(n){return '<div class="card"><div aria-hidden="true">'+n[0]+'</div><div class="num">'+n[1]+'</div><div class="muted">'+n[2]+'</div></div>'}).join(''));
var SL=[["Clássico em Madri","Real Madrid vence o Barcelona por 2 a 1 e abre vantagem na LaLiga.","linear-gradient(135deg,#1a3f8f,#101B2D 75%)",0],["Corrida pela artilharia","Erling Haaland chega a 29 gols e lidera a lista dos maiores goleadores.","linear-gradient(135deg,#0c6b49,#101B2D 75%)",1],["Brasileirão em alta","Flamengo e Palmeiras empatam sem gols e seguem na disputa pelo topo.","linear-gradient(135deg,#7a5a0e,#101B2D 75%)",2]],si=0,st;
function tm(k,e){return '<div class="tm">'+sh(k,'xl',e)+'<span>'+TEAMS[k][0]+'</span></div>'}
function slide(s,k){var g=GAMES[s[3]],p=g[7];
return '<div class="slide" role="group" aria-roledescription="slide" aria-label="'+(k+1)+' de '+SL.length+'" style="background:'+s[2]+'"><div class="txt"><h1>'+s[0]+'</h1><p>'+s[1]+'</p><a class="btn pri" href="jogos.html">Ver jogos</a></div><div class="duel">'+tm(g[0],!k)+'<div class="mid"><span class="cp">'+g[5]+'</span><span class="sc">'+g[2]+' – '+g[3]+'</span><span class="hl">Posse '+p[0]+'% x '+(100-p[0])+'%</span><span>'+g[4]+'</span></div>'+tm(g[1],!k)+'</div></div>'}
function go(n){var h=$('hero');if(!h)return;si=(n+SL.length)%SL.length;h.querySelector('.trk').style.transform='translateX(-'+si*100+'%)';
[].forEach.call(h.querySelectorAll('.slide'),function(s,k){s.inert=k!=si;s.setAttribute('aria-hidden',k!=si)});
[].forEach.call(h.querySelectorAll('.dots button'),function(b,k){b.classList.toggle('on',k==si);if(k==si)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
function auto(on){clearInterval(st);if(on&&!matchMedia('(prefers-reduced-motion:reduce)').matches)st=setInterval(function(){go(si+1)},6000)}
function hero(){var h=$('hero');if(!h)return;h.setAttribute('aria-live','off');h.setAttribute('role','region');h.setAttribute('aria-roledescription','carousel');h.setAttribute('aria-label','Destaques');
h.innerHTML='<div class="trk">'+SL.map(slide).join('')+'</div><button class="arw prv" aria-label="Slide anterior">‹</button><button class="arw nxt" aria-label="Próximo slide">›</button><div class="dots">'+SL.map(function(_,k){return '<button aria-label="Ir para o slide '+(k+1)+'"></button>'}).join('')+'</div>';
function mv(n){go(n);auto(1)}
h.querySelector('.prv').onclick=function(){mv(si-1)};h.querySelector('.nxt').onclick=function(){mv(si+1)};
[].forEach.call(h.querySelectorAll('.dots button'),function(b,k){b.onclick=function(){mv(k)}});
var x0=0;h.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;auto(0)},{passive:true});
h.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(si+(d<0?1:-1));auto(1)});
h.addEventListener('keydown',function(e){if(e.key=='ArrowLeft')mv(si-1);if(e.key=='ArrowRight')mv(si+1)});
h.addEventListener('mouseenter',function(){auto(0)});h.addEventListener('mouseleave',function(){auto(1)});
h.addEventListener('focusin',function(){auto(0)});h.addEventListener('focusout',function(){auto(1)})}
hero();go(0);auto(1);
function camp(n){var t=$('tabs');if(!t)return;t.innerHTML=LEAGUES.map(function(l,k){return '<button class="btn'+(k==n?' on':'')+'" onclick="camp('+k+')">'+l[0]+'</button>'}).join('');$('ctitle').textContent=LEAGUES[n][1]+' · '+LEAGUES[n][0];
$('tbody').innerHTML=LEAGUES[n][2].map(function(r,k){var j=r[1]+r[2]+r[3],sg=r[4]-r[5];return '<tr class="'+(k<2?'top':'')+'"><td>'+(k+1)+'</td><td class="l club"><span class="cl">'+sh(r[0])+TEAMS[r[0]][0]+'</span></td><td class="pts">'+(r[1]*3+r[2])+'</td><td>'+j+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+'</td><td>'+(sg>0?'+':'')+sg+'</td></tr>'}).join('')}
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
fill('topstats',PLAYERS.slice().sort(function(x,y){return y[7]-x[7]}).map(function(p,i){return '<tr><td>'+(i+1)+'</td><td class="l club"><span class="cl">'+sh(p[5])+p[1]+'</span></td><td>'+p[6]+'</td><td class="pts" style="color:var(--gold)">'+p[7]+'</td><td>'+p[8]+'</td><td>'+p[9]+'</td><td>'+(p[7]+p[8])+'</td></tr>'}).join(''));
window.addEventListener('load',charts);document.addEventListener('themechange',charts)}
