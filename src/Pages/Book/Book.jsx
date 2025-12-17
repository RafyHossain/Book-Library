import React from 'react';
import { BsListNested } from 'react-icons/bs';
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from 'react-router';

const Book = ({singleBook}) => {
   // console.log(singleBook)
   const {image,bookName,author,rating,category, tags,yearOfPublishing,publisher,bookId}=singleBook;
    return (
   <Link to={`/bookDetails/${bookId}`}> 
        <div className="card bg-base-100 w-96 shadow-sm border border-gray-400 p-6">
  <figure className='p-6 bg-gray-100'>
    <img
    className='h-[166px] '
      src={image}
      alt="Book" />
  </figure>
  <div className="card-body">
    <div className='flex justify-center gap-10'>
        {
            tags.map(tag=><button>{tag}</button>) //tags ekta array tai map korchi
        }
    </div>
    <h2 className="card-title">
      {bookName}
      <div className="badge badge-secondary">{yearOfPublishing}</div>
    </h2>
<p >Publisher: {publisher}</p>
<div className='border-1 border-dashed'>

</div>
    <div className="card-actions justify-between">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating} <FaStarHalfAlt /></div>
    </div>
  </div>
</div>
   </Link>
    );
};

export default Book;