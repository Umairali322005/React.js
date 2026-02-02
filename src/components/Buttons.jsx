import React from 'react'

const Buttons = (props) => {
  return (
    <div>
         <div className='flex justify-center items-center '>
      <button 
      style={{opacity:props.index==1?0.5:1}}
      
      onClick={()=>{
        if(props.index>1){
          props.setUserData([])
          props.setIndex(props.index-1)
        }
        
      }} className='bg-amber-500 rounded-2xl  cursor-pointer  px-4 py-2 text-sm m-5'>Prev</button>
      <h3>Page {props.index}</h3>
      <button onClick={()=>{
        props.setUserData([])
        props.setIndex(props.index+1)
      }} className='bg-amber-500 rounded-2xl  cursor-pointer px-4 py-2 text-sm m-5'>Next</button>
     </div>
    </div>
  )
}

export default Buttons