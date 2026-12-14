f=require('fs');[p]=f.globSync('/input/*');f.writeFileSync('/output'+p.slice(6,-2)+'out',(f.readFileSync(p)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
