const express = require('express'); 
const app = express(); 
app.use(express.json()); 
let itens= [ 
    { id: 1, name: 'caestus' }, 
    { id: 2, name: 'claws' },
    { id: 3, name: 'dragon bone fist'},
    { id: 4, name: 'dark hand'},
    { id: 5, name: 'bone fist'},

 ]; 
 
app.get('/itens', (req, res) => { 
    res.json(itens);   
 }); 
app.get('/itens/:id', (req, res) => { 
const item = itens.find(u => u.id === parseInt(req.params.id));
if (!item) return res.status(404).send('Item não encontrado');
     res.json(item); 
 })  

 app.post('/itens', (req, res) => { 
const newItem = { id: itens.length + 1, name: req.body.name };  
 itens.push(newItem);  
 res.status(201).json(newItem); 
 }); 

 app.put('/itens/:id', (req, res) => { 
  const item = itens.find(u => u.id === parseInt(req.params.id)); 
  if (!item) return res.status(404).send('Item não encontrado'); 
  item.name = req.body.name; 
   res.json(item);}) 
app.delete('/itens/:id', (req, res) => { 
   const itemIndex = itens.findIndex(u => u.id === parseInt(req.params.id));  
   if (itemIndex === -1) return res.status(404).send('Item não encontrado');   
  const deletedItem = itens.splice(itemIndex, 1);   
  res.json(deletedItem);   
 }); 
 
app.listen(3000, () => { 
  console.log('Servidor rodando em http://localhost:3000'); 
 }); 