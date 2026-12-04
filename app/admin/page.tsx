'use client';
import { useState } from 'react';

type Item = { id:number; name:string; category:string; stock:number; price:number };

export default function Admin() {
  const [items,setItems] = useState<Item[]>([{id:1,name:'Vestido Aurora',category:'Vestidos',stock:8,price:45}]);
  const [name,setName] = useState('');
  const [category,setCategory] = useState('');
  const [stock,setStock] = useState(0);
  const [price,setPrice] = useState(0);
  function add(){ if(!name||!category)return; setItems(v=>[...v,{id:Date.now(),name,category,stock,price}]);setName('');setCategory('');setStock(0);setPrice(0); }
  function remove(id:number){ if(confirm('¿Eliminar este producto?')) setItems(v=>v.filter(p=>p.id!==id)); }
  return <main className="admin"><header><b>Panel administrativo</b><a href="/">Ver catálogo</a></header><section><h1>Productos</h1><div className="form"><input placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} /><input placeholder="Categoría" value={category} onChange={e=>setCategory(e.target.value)} /><input type="number" placeholder="Precio" value={price} onChange={e=>setPrice(Number(e.target.value))} /><input type="number" placeholder="Cantidad" value={stock} onChange={e=>setStock(Number(e.target.value))} /><button onClick={add}>Agregar producto</button></div><div className="table">{items.map(p=><div className="row" key={p.id}><strong>{p.name}</strong><span>{p.category}</span><span>${p.price}</span><label>Cantidad <input type="number" value={p.stock} onChange={e=>setItems(v=>v.map(x=>x.id===p.id?{...x,stock:Number(e.target.value)}:x))}/></label><button onClick={()=>remove(p.id)}>Eliminar</button></div>)}</div></section></main>
}
