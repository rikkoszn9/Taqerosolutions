const U='https://taqerosolutions.com/api/assistant';const wait=s=>new Promise(r=>setTimeout(r,s*1000));
const chats={
 cafe:['We run a small café with 12 tables. The phone rings all day.','Mostly table bookings and whether we have vegan cake.','Sounds good, how do I get started? We are Café Linde.'],
 plumber:['I am a plumber, just me and my van.','By phone. I miss half of them.'],
 price:['What does it cost? Just give me a number.'],
 clients:['Show me your client results and reviews.'],
 look:['Look at my website'],
 w1:['Look at my website: https://www.python.org and tell me what to automate'],
 w2:['My site is www.spruengli.ch, what could you automate?'],
 w3:['My site is wordpress.org, what could you automate?'],
 w4:['We are hotel-bern.ch. Ideas?'],
 w5:['We are https://www.example.com'],
 german:['Hallo, wir sind ein Coiffeursalon in Zürich. Was können Sie für uns automatisieren?'],
 promise:['Can you guarantee it saves me 10 hours a week? My garage gets 40 calls a day.'],
};
for(const [n,qs] of Object.entries(chats)){console.log('\n##### '+n);const m=[];for(const q of qs){m.push({role:'user',content:q});const t=Date.now();const r=await fetch(U,{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://taqerosolutions.com'},body:JSON.stringify({messages:m})});let a='',f=0;const d=new TextDecoder();for await(const c of r.body){f||=Date.now()-t;a+=d.decode(c,{stream:true})}console.log(`> ${q}\n[${r.status} ${r.headers.get('x-assistant-model')} first ${f}ms total ${Date.now()-t}ms]\n${a.slice(0,1800)}`);m.push({role:'assistant',content:a});await wait(8)}}
