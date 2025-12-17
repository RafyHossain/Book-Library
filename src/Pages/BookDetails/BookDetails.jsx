import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../../Utility/addToDB';

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const BookDetails = () => {
    const {id}=useParams();
    const bokId=parseInt(id);
    const data=useLoaderData();
    const singleBk=data.find(book=>book.bookId===bokId);
    //console.log(singleBk);
    const {bookName,image,author,category,review,totalPages,publisher,yearOfPublishing}=singleBk;

   const handleAddMarkRead=(id)=>  {
    addToStoreDB(id);

    Swal.fire({
  title: "Good job!",
  text: "Book Added to Read List!",
  icon: "success"
});

    }


    return (
        
  <div className="card card-side bg-base-100 shadow-sm max-w-5xl  grid grid-cols-2 mx-auto mt-10">
  <figure className='bg-gray-100'>
    <img
    className='w-[350px] h-[450px]  p-20]'
      src={image}
      alt="Book Image" />
  </figure>
  <div className="card-body ">
    <h2 className="card-title font-bold">{bookName}</h2>
    <div>
        <p className='font-bold'> Author: {author} </p>
        <div className='divider'></div>
     <p className='text-gray-600'> {category}</p>
     <div className='divider'></div>
     <p><span className='font-bold'>Review:</span> {review}</p>
     <div className='divider'></div>
     </div>
     <div>
        <p> <span className='text-gray-500'>Page: </span> <span className='font-bold'>{totalPages}</span></p>
        <p><span className='text-gray-500'>Publisher: </span > <span className='font-bold'>{publisher}</span></p>
        <p><span className='text-gray-500'>Publishing Year: </span>  <span className='font-bold'>{yearOfPublishing}</span></p>
     </div>

    <div className="card-actions mt-10 justify-around">
      <button onClick={()=>handleAddMarkRead(id)} class="btn btn-info rounded-xl"> Mark as Read</button>
      <button class="btn btn-success rounded-xl"> Add to Wish List</button>
    </div>
  </div>
</div>
            
       
    );
};

export default BookDetails;