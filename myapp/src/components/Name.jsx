import {Button} from'@mui/material'
import React, { useEffect, useState } from 'react'

const Name = () => {
    var[a,seta]=useState()

const input1=()=>{
    seta("react")
}

const input2=() => {
    seta("angular")
}

const input3=() => {
    seta("python")

} 

useEffect(() => {
    input2() 
},[])

  return (
    <div>
        <br /><br /><br /><br />
        <h2>Welcome {a}</h2>
            <br /><br /><br />
            <Button variant='contained'color='error'onClick={input1}>react</Button>
            &nbsp; &nbsp;

            <Button variant='contained'color='secondary'onClick={input2}>angular</Button>
            &nbsp;&nbsp;

            <Button variant='contained'color='success'onClick={input3}>python</Button>
            &nbsp;&nbsp;

    </div>
  )
}

export default Name