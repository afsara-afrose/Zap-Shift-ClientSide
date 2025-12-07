import React from 'react';
import NavBar from '../components/Shared/NavBar';
import { Outlet } from 'react-router';
import Footer from '../components/Shared/Footer';


const RootLayouts = () => {
    return (
        <div className='min-h-screen flex flex-col max-w-7xl  mx-auto'>
           <NavBar className='mt-10'></NavBar>

           <main className='flex-1'>
            <Outlet></Outlet>
           </main>

           <Footer></Footer>
           
          
        </div>
    );
};

export default RootLayouts;