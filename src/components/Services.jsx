import React from 'react';
import serviceImg from '../assets/Images/service.png';

const Services = () => {
    


    const ServicesData = [
         {
      id: 1,
      title: "Express & Standard Delivery",
      desc: "We deliver parcels within 24–72 hours in Dhaka, Chattogram, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    },
    {
      id: 2,
      title: "Nationwide Delivery",
      desc: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
      highlight: true, 
    },
    {
      id: 3,
      title: "Fulfillment Solution",
      desc: "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
    },
    {
      id: 4,
      title: "Cash on Home Delivery",
      desc: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    },
    {
      id: 5,
      title: "Corporate Service / Contract In Logistics",
      desc: "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      id: 6,
      title: "Parcel Return",
      desc: "Through our reverse logistics facility we allow end customers to return or exchange their products within online business merchants.",
    },

    ];
    return (
        <div className='bg-[#03373D] py-20 rounded-2xl mt-10 mb-10'>
            <div className='container mx-auto mb-12'>
                <div className='text-center mx-auto mb-12'>
                    <h1 className='text-white text-3xl mb-5'>Our Services</h1>
                    <p className='text-white text-sm font-semibold max-w-2xl mx-auto opacity-80'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>

                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-10'>
                    {
                      ServicesData.map(service=>(
                        <div key={service.id} className={`p-6 rounded-xl shadow-lg border border-white/10 hover:scale-105 ${service.highlight?'bg-[#CAEB66]':'bg-white '}`}>
                            <div className='flex justify-center mb-4  '>
                                <img src={serviceImg} alt={service.title} className='h-10  '/>
                            </div>
                            <h1 className='text-2xl mt-7 font-bold text-center '>{service.title}</h1>
                            <p className='text-sm font-semibold mt-5 opacity-75 text-black'>{service.desc}</p>

                        </div>
                      ))  
                    }

                </div>
            </div>
            
        </div>
    );
};

export default Services;