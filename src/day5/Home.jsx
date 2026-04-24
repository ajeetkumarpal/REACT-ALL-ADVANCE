import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  
  return (
    <div className='flex flex-col gap-10'>
    
      <Link to="/routing">SimpleRouting</Link>
       <Link to="/page1/todo/3">Pagination1</Link>
        <Link to="/page2?name=ajju&age=12">Pagination2</Link>
         <Link to="/scroll">ScrollWithThrottle</Link>
          <Link to="/">Home</Link>
    </div>
  );
}

export default Home;
  