import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link, Links } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>BGMI</h3> &nbsp;  
                <Link to="/login">
                <Button variant='contained' color='error'>Login</Button> &nbsp;
                </Link>&nbsp;

                <Link to="/hi">
                <Button variant='contained' color='success'>Signup</Button> &nbsp; 
                </Link>&nbsp;

                <Link to="/state">
                <Button variant='contained' color='primary'>StateBasics</Button> &nbsp;
                </Link> &nbsp;

                
                <Link to="/name">
                <Button variant='contained' color='primary'>Name</Button> &nbsp;
                </Link> &nbsp;

                
                <Link to="/api">
                <Button variant='contained' color='primary'>Api</Button> &nbsp;
                </Link> &nbsp;
            </Toolbar>
        </AppBar>
    
    </div>
  )
}

export default NavBar