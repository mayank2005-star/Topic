import React from 'react'
import { Link } from 'react-router-dom'
import './Brnav.css'



const Brnav = () => {
  return (
   <>
   <div className='br_nav'>
    <h1 className='heading'>Browse Topics</h1>
     <ul>
        <li id='dd'><Link to="/">DESIGN</Link></li>
        <li><Link to="/marketing">MARKETING</Link></li>
        <li><Link to="/finance">FINANCE</Link></li>
        <li><Link to="/music">MUSIC</Link></li>
        <li><Link to="/education">EDUCATION</Link></li>
    </ul>
   </div>
   {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28016.521742765002!2d77.3077985!3d28.627807400000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb4fa19e3b0f%3A0xc2a9176bb9060570!2sGufa%20Wala%20temple!5e0!3m2!1sen!2sin!4v1747975389404!5m2!1sen!2sin" width="600" height="450" allowFullscreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe> */}
   </>
  )
}

export default Brnav
