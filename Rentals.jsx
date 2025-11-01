import React from 'react'
import {BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import RentalOptions from './RentalOptions';




const Cars=[
  {  id:1,
    name:'WagonR',
    image:'https://imgd.aeplcdn.com/664x374/n/cw/ec/112947/wagon-r-2022-exterior-right-front-three-quarter-3.jpeg?isig=0&q=80',
    description:"Experience comfort and efficiency with the Maruti Suzuki WagonR—a spacious, fuel-efficient, and reliable hatchback perfect for city drives and weekend getaways.",
    rent:'150 Rs per hour'
   },

   {
    id:2,
    name:'Creta',
    image:'https://imgd.aeplcdn.com/642x336/n/cw/ec/106815/creta-exterior-right-front-three-quarter-4.jpeg?isig=0&q=80',
    description:'Experience the perfect blend of power, luxury, and comfort with the Hyundai Creta. This premium SUV offers a smooth ride, spacious interiors, and advanced safety features, making it ideal for both city drives and long road trips',
    rent:'250 Rs per hour'
   },

   {
    id:3,
    name:'Innova',
    image:'https://imgk.timesnownews.com/story/1554719922-Toyota_Innova_Crysta_1.jpg',
    description:'Travel in comfort, space, and reliability with the Toyota Innova. Known for its spacious interiors, powerful performance, and smooth ride, its the perfect choice for family trips, business travels, and group outings.',
    rent:'400 Rs per hour'
   }
   
   
  ];

function Rentals() {
  
  return (
    
    <div>
      <h2>Rentals Options</h2>
      
        <Routes>
        

          <Route path={"/rentals/:name"} element={<RentalOptions Cars={Cars}/>}/>
          <Route path={"/"} element={<RentalDetails/>}/>
        </Routes>
        </div>
        
  )
  
}

function RentalDetails(){
        
  
        return(
      <div>
        
        <div className="row">
       { Cars.map((car) => (
          
            <div className="col-12 col-sm-6 col-md-4 mb-4 mb-3 mb-sm-0">
            <div className="card h-100 d-flex flex-column" style={{ width: "18rem" }}>
            <img src={car.image} className="card-img-top" alt="carimage"  style={{ width: "250px",objectFit:'cover' }}/>
            <div className="card-body d-flex flex-column">
             <Link to={`/rentals/${car.name}`}>
             <h5 className="card-title">{car.name}</h5>
             </Link>
              <p className="card-text flex-grow-1">{car.description}</p>
              <p className="fw-bold" >{car.rent}</p>
              
            </div>
          </div>
          </div>
        
          
       ))}
        </div>
        
      </div>
        )}
      

        
  


export default Rentals;
export{Cars};
