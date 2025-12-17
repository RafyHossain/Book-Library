import React from 'react';
import Navbar from '../../Components/Header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Components/Footer/Footer';
import { ToastContainer } from 'react-toastify';

const Root = () => {
    return (
        <div className='max-w-[1440px] mx-auto'>
            <Navbar> </Navbar>
            <Outlet></Outlet>
            <Footer> </Footer>
            <ToastContainer/>
            
        </div>
        
    );
};

export default Root;