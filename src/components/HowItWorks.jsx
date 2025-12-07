import React from 'react';
import logo from "../assets/Images/bookingIcon.png"

const HowItWorks = () => {
    const HowItWorksData = [
        
             {
      id: 1,
      title: "Booking Pick & Drop",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      
    },
    {
      id: 2,
      title: "Cash On Delivery",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      
    },
    {
      id: 3,
      title: "Delivery Hub",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      
    },
    {
      id: 4,
      title: "Booking SME & Corporate",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      
    },
        
    ]
    
    return (
        <div className='py-20 bg-gray-200 rounded-2xl'>
            <div className='container mx-auto px-4'>
                <h1 className='text-3xl font-bold mb-10'>How It Works</h1>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 '>
                {
                  HowItWorksData.map((item)=>( 
                  <div key={item.id} className='bg-amber-50 rounded-2xl p-3 hover:scale-105 hover:bg-lime-200'>
                    <img src={logo} alt="" className='h-10 w-10 mb-4' />
                    <h1 className='text-lg mb-2 font-bold'>{item.title}</h1>
                    <p className='text-sm opacity-80'>{item.description}</p>

                  </div>

                  ))  
                }
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;