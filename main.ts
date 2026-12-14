const fs=require('fs'),f=fs.readdirSync('/input')[0];
const lines=fs.readFileSync('/input/'+f,'utf8').split('\n').slice(1,-1);
// each maximal run of one letter -> its length + the letter
const enc=x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c);
fs.writeFileSync('/output/'+f.replace('.in','.out'),lines.map(enc).join('\n'))
