import { useState } from 'react';
import { ListaClientes } from '../Components/ListaClientes';
import './CardCliente.css';

const useToggle = (initialState = false) => {
  const [state, setState] = useState(initialState);
  const toggle = () => setState(!state);
  return [state, toggle];
};

export const UserCard = ({ cliente }) => {
  const [isContacted, toggleContact] = useToggle(false);

  const { name, description, image } = user;

  return (
    <div className='user-card'>
      <img className='cliente-image' src={image} alt={name} />
      <h2 className='cliente-name'>{name}</h2>
      <p className='cliente-description'>{description}</p>
      <button
        className={`contact-btn ${isContacted ? 'contacted' : ''}`}
        onClick={toggleContact}
      >
        {isContacted ? 'Contactado ✓' : 'Contactar'}
      </button>
    </div>
  );
};