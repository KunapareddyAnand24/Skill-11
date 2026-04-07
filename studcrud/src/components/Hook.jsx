import React, { useEffect, useState } from 'react'

const Hook = () => {
    const[x,setX] = useState(100)
    useEffect(()=>{
        setX(200);
    }, [])
  return (
    <div>{x}</div>
  )
}

export default Hook