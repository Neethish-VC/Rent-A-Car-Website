import React from 'react';
import { useParams } from 'react-router-dom';
import Rentals from './Rentals';


function RentalOptions({ Cars }) {  
  const { name } = useParams();
  
  const car = Cars.find((c) => c.name.toLowerCase() === name.toLowerCase());

 

  return (
    
    <div>
      <h3>Rental Option: {car.name}</h3>
      <img src={car.image} alt={car.name} style={{ width: "500px", borderRadius: "10px" }} />
      <p>Description: {car.description}</p>
      <p>Rent: {car.rent}</p>
    </div>
  );
  
}

export default RentalOptions;
