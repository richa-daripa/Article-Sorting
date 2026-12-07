import { useState, useEffect } from 'react'
import './App.css'
import Articles from './Articles'

function App({ articles }) {

const[blogs,setBlogs]=useState(articles);

  const handleMostUpvoted = () => {
    // Logic for most upvoted articles
    const sortUpvotes=[...articles].sort(
      (a,b)=>b.upvotes-a.upvotes
    )
    setBlogs(sortUpvotes);
  };

  const handleMostRecent = () => {
    // Logic for most recent articles
      const sortMostRecent=[...articles].sort(
      (a,b)=>new Date(b.date)-new Date(a.date)
    )
     setBlogs(sortMostRecent);
  };

  useEffect(()=>{
    handleMostUpvoted();
  },[]);

  return (

      <div >
        <div >
          <label >
            Sort By
          </label>
          <button
            onClick={handleMostUpvoted}
          >
            Most Upvoted
          </button>
          <button onClick={handleMostRecent}
          >
            Most Recent
          </button>
        </div>
        <Articles articles={blogs} />
      </div>

  );
}

export default App;

/*
Why use [...products] instead of products.sort()?

Because .sort() modifies the original array (mutates it).

In React, we generally avoid directly modifying existing state or source data.
 Creating a copy ensures the original product array remains unchanged.
 */



 /*Note:
 Here you should not directly modify articles, because props are read-only.

Instead, create a separate state variable to store the sorted articles.
 
 */


/*
If date values are already stored as numbers, such as timestamps then can use .sort((a,b)=>a.date-b.date) but

if date values are stored as strings then new Date(b.date) converts the date string into a Date object then subtracte
 two Date objects gives the difference in milliseconds.
*/