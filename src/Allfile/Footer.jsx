import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAtom } from '@fortawesome/free-solid-svg-icons'
import './Footer.css'

const Footer = () => {
  return (
    <>
      <div className="mainFooter">
        <div className='footer_wrap'>
          <h1><FontAwesomeIcon icon={faAtom} id='logo_icon'></FontAwesomeIcon>
              <span>TOPIC</span></h1>
        </div>

        <div className='footer_wrap mak'>
          <h2>Resources</h2>
          <p>Home</p>
          <p>How it works</p>
          <p>FAQs</p>
          <p>Contact</p>
        </div>

        <div className='footer_wrap mak' >
          <h2>Information</h2>
          <p>305-240-9671</p>
          <p>info@company.com</p>
        </div>

        <div className='footer_wrap' id='huiii'>
          <button>English</button>
          <p>Copyright © 2048 Topic Listing Center. All rights reserved.</p>
          <p>Design: <span>TemplateMo</span></p>
        </div>
      </div>
    </>
  )
}

export default Footer
