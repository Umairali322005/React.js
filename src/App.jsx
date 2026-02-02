import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from './components/card';
import Buttons from './components/Buttons';

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1)


  const  getData=async()=>{
   const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`);
   setUserData(response.data);

  }
  useEffect(function(){
   getData()
  },[index])

  let printUserData=<h2 className='absolute text-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h2>;
  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
               return <div key={idx}>
                <Card elem={elem}/>
               </div>
    })
  }
  return (
    <div className='bg-black h-screen text-white overflow-auto'>
     <div className='flex flex-wrap gap-5 p-2' >
     {printUserData}

     </div>
     <Buttons index={index} setIndex={setIndex} 
   setUserData={setUserData} />
    
    </div>

  )
}

export default App