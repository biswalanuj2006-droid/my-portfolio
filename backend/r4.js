const base='http://localhost:5000/api';
async function j(u,o={}){const r=await fetch(u,{headers:{'Content-Type':'application/json',...(o.headers||{})},...o});let b;try{b=await r.json()}catch{b=null}return{status:r.status,body:b};}
(async()=>{
 const lr=await j(`${base}/auth/login`,{method:'POST',body:JSON.stringify({username:'admin',password:'admin12345'})});
 const tok=lr.body&&lr.body.token; if(!tok){console.log('no token',lr.status,lr.body);return;}
 const H={Authorization:`Bearer ${tok}`};
 console.log('POST projects ->', (await j(`${base}/admin/projects`,{method:'POST',headers:H,body:JSON.stringify({title:'A1',description:'d',technologies:['React']})})).status);
 console.log('POST skills ->', (await j(`${base}/admin/skills`,{method:'POST',headers:H,body:JSON.stringify({name:'TS',category:'Front'})})).status);
 const s=await j(`${base}/admin/settings`,{method:'PUT',headers:H,body:JSON.stringify({name:'Anuj B2',email:'new@x.com'})});
 console.log('settings PUT ->', s.status, JSON.stringify(s.body));
 console.log('settings GET ->', (await j(`${base}/settings`)).body.name);
})();
