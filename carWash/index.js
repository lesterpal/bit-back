const express = require('express')
const app = express()
const port = 3000

//Habilitar JSON
app.use(express.json());

/*CRUD: create, read, update, delete*/

//Vehiculo
const vehiculos = [
  {
    id: 1,
    placa: 'tdf567',
    nombre: 'fulano',
    categoria: 'camioneta',
    tipoLavado: 'sencillo',
    precio: 20000,
  },
  {    
    id: 2,
    placa: 'tdp57',
    nombre: 'juancho',
    categoria: 'moto',
    tipoLavado: 'exclusivo',
    precio: 5000,
  },
  {
    id: 3,
    placa: 'tmf067',
    nombre: 'juancho',
    categoria: 'autommovil',
    tipoLavado: 'exclusivo',
    precio: 35000,
  },
];
console.log("vehiculos: ", vehiculos);

// Crear vehiculos
app.post('/vehiculos', (request, response)=>{
  const {placa, nombre, categoria, tipoLavado, precio} = request.body;
  
  if(!placa || !nombre || !categoria || !tipoLavado || precio === undefined){
    return response.status(400).json({message:"Falta campo obligatorio"});
  }
  
  const newVehiculo = {
    id: vehiculos.length + 1,
    placa,
    nombre,
    categoria,
    tipoLavado,
    precio,
  };
  vehiculos.push(newVehiculo);
  console.log("vehiculos: ", vehiculos);
  response.status(201).json(newVehiculo);
});

// leer vehiculos
app.get('/vehiculos', (request, response)=>{
  response.status(200).json(vehiculos);
});

// actualizar vehiculos
app.put('/vehiculos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre } = req.body;

  const vehiculo = vehiculos.find(u => u.id === id);

  if (!vehiculo) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  vehiculo.nombre = nombre;

  res.json({
    mensaje: "Usuario actualizado",
    vehiculos
  });
});

// eliminar vehiculos
app.delete('/vehiculos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = vehiculos.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  vehiculos.splice(index, 1);
  res.json({
    mensaje: "Usuario eliminado"
  });
});

app.listen(port, () => {
  console.log(`El servidor está corriendo en el puerto: ${port}`)
});
