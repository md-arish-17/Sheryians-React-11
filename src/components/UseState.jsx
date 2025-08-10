import React, { useState } from 'react'
import "./UseState.css"

const UseState = () => {

    const [val, setVal] = useState([1,2,3,4,5,6,7,8,9,10,11])

  return (
    <div>
        {val.map((item)=>{return <h1>{item}</h1> })}
        <button onClick={()=>
        setVal(
          ()=>{return val.filter((item,index)=>{index != val.length - 1})}
        )}
        >Click It</button>
    </div>
  )
}

export default UseState


//yeh wali dekh lena or iske next wali bhi 9th video me h yeh