// Uso (Node 18+), na raiz do projeto: node tools/baixar-escudos.js
// Baixa os escudos para images/teams/. Depois defina USE_LOCAL=true em js/teamLogos.js.
const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);
vm.runInContext(fs.readFileSync('js/teamLogos.js','utf8'),c);
fs.mkdirSync('images/teams',{recursive:true});
(async()=>{for(const k in c.LOGO_IDS){try{const r=await fetch(c.LOGO_BASE+c.LOGO_IDS[k]+'.png');if(!r.ok)throw 0;fs.writeFileSync('images/teams/'+k+'.png',Buffer.from(await r.arrayBuffer()));console.log('ok',k)}catch(e){console.log('falhou',k)}}})();
