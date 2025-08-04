import React from 'react'
import './FaqNav.css'
import { Link } from 'react-router-dom'

const FaqNav = () => {
  return (
   <>
   
    <div className='mainNav'>
    <ul>
      <li><Link to='/faq1'>What is Topic Listing ?</Link> <p>^</p></li>
      <li><Link to='/faq2'>How to find a topic ?</Link><p>^</p></li>
      <li><Link to='/faq3'>Does it need to paid ?</Link><p>^</p></li>
    </ul>
    </div>
    </>
  )
}

export default FaqNav
