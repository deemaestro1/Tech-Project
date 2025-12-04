import React from 'react'
import './Hero.css'
import { Toolbar } from '@mui/material'
import bg from '../Landingpage.jpg'
import {useNavigate} from 'react-router-dom'


const Hero = () => {
  const navigate = useNavigate()
  
  return (
    <>
    <Toolbar/>
   <section className='hero' style={{
    backgroundImage: `url(${bg})`,
    backgroundRepeat: "no-repeat",
    backgroundsize: "cover",
    backgroundPosition: "center",
   }}
   >
     <h1 className='Title'>Welecome To EliteTech</h1>
     <h1 className='Title-2'>Solution</h1>
     <h2 className='Hero-text'>We Provide Numerous Services In Tech</h2>

     
    <button
  className="Btn"
  onClick={() => navigate("/Services")}
>
  Our Service
</button>

    

  
    </section> 
  
  
    </>
  )
}

export default Hero