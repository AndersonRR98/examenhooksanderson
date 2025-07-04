import { useState } from 'react';
import  './ListaClientes.css';
import userImg from '../assets/farmaceutico.png';
import user2Img from '../assets/hombre.png';
import user3Img from '../assets/mujer.png';

 
const clientes = [
  {
    id: 1,
    name: 'pablo',
    description: 'trabajor de obras',
    image: userImg
  },
  {
    id: 2,
    name: 'vanesa',
    description: 'profesora',
    image: user2Img
  },
  {
    id: 3,
    name: 'camilo',
    description: 'ingeniero',
    image: user3Img
  },
];
export const ListaClientes = () => {
  const [count, setCount] = useState(0);

  return (
  <section className="users-clientes">
    <h1>Clientes</h1>
     <div className="users-grid">
        {clientes.map((cliente) => (
        <UserCard key={cliente.id} cliente={cliente} />
         ))}
       </div>
    </section>
  )
}
