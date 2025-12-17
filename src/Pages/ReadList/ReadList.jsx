import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../Utility/addToDB';
import Book from '../Book/Book';

const ReadList = () => {
    const[readList,setReadList]=useState([]);
    const [sort,setSort]=useState("");
    const data=useLoaderData();
    useEffect(()=>{
        const storedBookData=getStoredBook();
        const convertedStoreBookDAta=storedBookData.map(id=>parseInt(id));
        const myReadList=data.filter(book=>convertedStoreBookDAta.includes(book.bookId));
        setReadList(myReadList);
    },[])

    const handleSort=(type)=>{
       
        setSort(type);

        if(type==="Year"){
             const sortedByYear=[...readList].sort((a,b)=>a.yearOfPublishing-b.yearOfPublishing);
             setReadList(sortedByYear);
        }

        if(type==="Ratings"){
            const sortByRating=[...readList].sort((a,b)=>a.rating-b.rating);
            setReadList(sortByRating);
        }
    }
    return (
        <div>
            <details className="dropdown">
  <summary className="btn btn-info m-1">Sort By: {sort?sort:""}</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort("Year")}>Year</a></li>
    <li><a onClick={()=>handleSort("Ratings")}>Rating</a></li>
  </ul>
</details>


     <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel >
      <div className='grid grid-cols-3'>
        {
        readList.map(b=><Book key={b.bookId} singleBook={b}></Book>)
      }
      </div>
    </TabPanel>
    <TabPanel>
      <h2>Any content 2</h2>
    </TabPanel>
  </Tabs>
            
        </div>
    );
};

export default ReadList;