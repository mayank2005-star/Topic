import React from 'react'
import './Home.css'
import img1 from './image/1st.png'
import img2 from './image/2nd.jpg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark, faFaceAngry, faMagnifyingGlass, faSquareEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faAtom, faUser, faFaceDizzy} from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faSave } from '@fortawesome/free-regular-svg-icons/faSave'
import { Link } from 'react-router-dom'




window.addEventListener('scroll', function(){
  var navbr = this.document.querySelector('.main_nav');
  if(window.scrollY >1){
    navbr.classList.add('active');
  }
  else{
    navbr.classList.remove('active');
  }
})
const Home = () => {
  return (
    <><div className="main">
        
    <div className="main_nav">
    
    <div className="logo">
      <FontAwesomeIcon icon={faAtom} id='logo_icon'></FontAwesomeIcon>
    
    
    <span>TOPIC</span>
    </div>

    <div className='acker'>
      <ul>
        <li><a href="#" id='home'>HOME</a></li>
        <li><a href="#">BROWS TOPIC</a></li>
        <li><a href="#">HOW IT WORKS</a></li>
        <li><a href="#">FAQS</a></li>
        <li><a href="#">CONTACT</a></li>
        <li><a href="#">PAGE</a>
          <ul>
            <li><a href="#">TOPICS LISTING</a></li>
            <li><a href="#">CONTACT FORM</a></li>
          </ul>
        </li>
      </ul>
    </div>

    <div className="usr">
     <a href="https://getcssscan.com/css-box-shadow-examples"> <FontAwesomeIcon icon={faUser} id='ussr'>   </FontAwesomeIcon></a>
     
      
    </div>
  </div>
<div className="mainhome">
  <h1>Discover. Learn. Enjoy</h1>
  <p>platform for creatives around the world</p>
  <div id='srchbox'>
      <FontAwesomeIcon icon={faMagnifyingGlass} id='serch_icon'></FontAwesomeIcon>
      <input type="text" placeholder='Design,Code,Marketing,Finance....' id='inp' style={{ fontSize: '20px', padding: '10px', borderRadius: '999px', width: '100%' }}/>
      <button id='srch'>SEARCH</button>
  </div>
</div>
    </div>

    <div className='down_home'>
        <div className='down_hwrap'>
            <div className='con' id='left_wrap'>
                <h2>WEB DESIGN</h2>
                <p className='con_p'> 
                When you search for free CSS templates, you will notice that TemplateMo is one of the best websites.</p>
            <img src={img1}/>
            </div>

            <div className='con' id='right_wrap'>
              <h2>FINANCE</h2>
              <p className='con_p'>Topic Listing Template includes homepage, listing page, detail page, and contact page. You can feel free to edit and adapt for your CMS requirements.</p>
            <button>LEARN MORE</button>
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
    </div>
    </>
  )
}

export default Home
