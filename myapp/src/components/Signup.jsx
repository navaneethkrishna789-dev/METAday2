import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h3>Signup page</h3><br /><br />
        <TextField id="filled-basic" label="Filled" variant="filled" /><br /><br /><br />
        <Button variant="contained">Contained</Button>
    </div>
  )
}

export default Signup