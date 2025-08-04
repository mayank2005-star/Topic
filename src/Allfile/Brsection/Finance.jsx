import React from 'react'
import img1 from './Brimage/finance.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark, faFaceAngry, faMagnifyingGlass, faSquareEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faAtom, faUser, faFaceDizzy} from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'

const Finance = () => {
  return (
    <>
    <div className='mainFinance'>

        <div className='twobox' id='fs'>
          <div className='tttwoboxtitle mkk'>
            <h2>Investment</h2>
            <p>30</p>
          </div>
            <p className='grayline'>Lorem Ipsum dolor sit amet consectetur</p>
            <img src={img1} alt="" />
        </div>

          <div className='twobox' id='ss'>
          <div className='tttwoboxtitle mkk' c>
            <h2>Investment</h2>
            <p>25</p>
          </div>
            <p className='grayline'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint animi necessitatibus aperiam repudiandae nam omnis</p>
          <button className='btnx'>Learn More</button>
           <div id='iconcont'>
              <p>Share <span> :</span></p>
              <div id="iconn">
                <FontAwesomeIcon icon={faFacebook} className='icon'></FontAwesomeIcon>
              <FontAwesomeIcon icon={faInstagram} className='icon' />
              <FontAwesomeIcon icon={faTwitter} className='icon'/>
              </div>
          </div>
          <FontAwesomeIcon icon={faBookmark} id='la_icon'></FontAwesomeIcon>
          </div>
        </div>
    </>
  )
}

export default Finance
