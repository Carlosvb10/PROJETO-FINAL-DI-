/* Mapa central de escudos. Para trocar um escudo, edite apenas esta tabela.
   Fonte padrão: media.api-sports.io (IDs do API-Football). Qualquer URL pode ser usada. */
var LOGO_BASE='https://media.api-sports.io/football/teams/';
var LOGO_IDS={rma:541,bar:529,mci:50,liv:40,psg:85,fla:127,pal:121,cor:131,atm:530,bil:531,vil:533,sev:536,ars:42,che:49,tot:47,mun:33,bot:120,sao:126,flu:124,mar:81,mon:91,lyo:80,lil:79,len:116};
var USE_LOCAL=false; /* mude para true depois de rodar: node tools/baixar-escudos.js */
var TEAM_LOGOS={};
for(var k in LOGO_IDS)TEAM_LOGOS[k]=USE_LOCAL?'images/teams/'+k+'.png':LOGO_BASE+LOGO_IDS[k]+'.png';
/* Exemplo de override manual: TEAM_LOGOS.fla='https://exemplo.com/flamengo.svg'; */
