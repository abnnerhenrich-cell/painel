module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store');
 const url=process.env.UPSTASH_REDIS_REST_URL, token=process.env.UPSTASH_REDIS_REST_TOKEN, secret=process.env.JB_SYNC_SECRET;
 if(!url||!token||!secret)return res.status(503).json({error:'Sincronização não configurada'});
 const command=async args=>{const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(args)});if(!r.ok)throw Error('Redis');const j=await r.json();if(j.error)throw Error(j.error);return j.result};
 try{if(req.method==='GET'){const value=await command(['GET','jb-pix-v12']);return res.status(200).json(value?JSON.parse(value):null)}
 if(req.method!=='POST')return res.status(405).end();if(req.headers.authorization!=='Bearer '+secret)return res.status(401).end();const body=typeof req.body==='string'?JSON.parse(req.body):req.body;if(!body||!body.cfg||!body.history)return res.status(400).end();const value=JSON.stringify(body);if(Buffer.byteLength(value)>3500000)return res.status(413).end();await command(['SET','jb-pix-v12',value]);return res.status(200).json({ok:true});}catch(e){return res.status(500).json({error:'Falha de armazenamento'})}
};
