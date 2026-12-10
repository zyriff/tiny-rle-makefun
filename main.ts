import*as f from'fs';let d='/input/',n=f.readdirSync(d)[0];
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(f.readFileSync(d+n)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
