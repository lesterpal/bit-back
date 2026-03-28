## PROYECTO BIT-BACK UNIDAD 2 Y 3

# 🚗 CarWash API - CRUD

API REST desarrollada para gestionar un sistema básico de lavado de autos (**CarWash**), implementando operaciones CRUD (Crear, Leer, Actualizar y Eliminar) utilizando Node.js y Express.

Este proyecto fue creado con fines educativos para comprender el funcionamiento de una API REST y el manejo de datos en formato JSON.

---

## 👨‍💻 Autor

**Lester Palacio Chamorro**

---

## 🚀 Tecnologías utilizadas

* Node.js
* Express
* JSON
* Postman (para pruebas de endpoints)

---

## 📁 Estructura del proyecto

```
CarWash/
│── node_modules/
│── index.js
│── package-lock.json
│── package.json

```

---

## ⚙️ Instalación y ejecución

1. Crear repositorio bit-back en GitHub:

```bash
git https://github.com/lesterpal/bit-back
```

2. Acceder a la carpeta del proyecto:

```bash
cd bit-back
```

3. Instalar dependencias:

```bash
npm install
```

4. Ejecutar el servidor:

```bash
node index.js
```

Servidor disponible en:

```
http://localhost:3000
```

---

## 📌 Funcionalidades

* Crear registros de servicios de lavado
* Consultar todos los servicios
* Actualizar información de un servicio
* Eliminar un servicio

---

## 📡 Endpoints de la API

### 🔹 Obtener todos los servicios

* **GET** `/vehiculo`

---

### 🔹 Crear un servicio

* **POST** `/vehiculo`

**Body:**

```json
{
    "id": 3,
    "placa": "tmf067",
    "nombre": "juancho",
    "categoria": "autommovil",
    "tipoLavado": "exclusivo",
    "precio": 35000,
}
```

---

### 🔹 Actualizar un vehiculo

* **PUT** `/vehiculo/:id`

---

### 🔹 Eliminar un vehiculo

* **DELETE** `/vehiculo/:id`

---

## 🧪 Pruebas con Postman

Para probar la API:

1. Abrir Postman
2. Seleccionar el método HTTP (GET, POST, PUT, DELETE)
3. Ingresar la URL correspondiente
4. Enviar la solicitud
5. Visualizar la respuesta del servidor

---

## ⚠️ Consideraciones

* Los datos se almacenan en memoria (no hay base de datos)
* La información se pierde al reiniciar el servidor
* Proyecto enfocado en aprendizaje de backend

---

## 📈 Mejoras futuras

* Integración con base de datos (MongoDB)
* Validación de datos
---

## 📄 Licencia

Este proyecto es de uso educativo.

## Software Developer

Built by [LESTER](https://github.com/lesterpal) ©️ 2026
Found a bug or have an idea? [Contact me](www.linkedin.com/in/lester-palacio-b7a63b2b0).