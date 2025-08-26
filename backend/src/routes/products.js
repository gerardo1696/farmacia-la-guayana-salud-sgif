import express from 'express';
export default function(db){
  const router = express.Router();
  router.get('/', (req,res)=> res.json(db.products));
  router.post('/', (req,res)=>{
    const {code,name,price=0} = req.body;
    const id = db.products.length? Math.max(...db.products.map(p=>p.id))+1 : 1;
    const p = { id, code, name, price:Number(price) };
    db.products.push(p); res.status(201).json(p);
  });
  return router;
}