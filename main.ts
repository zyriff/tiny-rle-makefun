w=require('fs'),[n]=w.globSync('/input/*'),
w.writeFileSync(`/output/${n.slice(7,-2)}out`,`${w.readFileSync(n)}`.replace(/^.*\n|(.)\1*/g,(w,i)=>i?w.length+i:''))