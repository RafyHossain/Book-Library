import React from 'react';
import bookImg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={bookImg}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div className='mr-16'>
      <h1 className="text-5xl font-bold text-center">Welcome to Rafy's <br />Library</h1>
      
      <button className="btn btn-primary rounded-xl mt-15 ml-35">Get Started</button>
    </div>
  </div>
</div>
    );
};

export default Banner;