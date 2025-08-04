import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark, faBookOpen, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import './Hiw.css'
import React from 'react'

const Hiw = () => {
  return (
   <>
    <div className='mainHiw'>
      <h1 className='heading'>How does it work?</h1>
    <div className='hiwIcon'>
    <div className='mkk'><FontAwesomeIcon icon={faMagnifyingGlass} className='icn'/></div>
   <div className="mkk"> <FontAwesomeIcon icon={faBookmark} className='icn'/></div>
    <div className="mkk"><FontAwesomeIcon icon={faBookOpen} className='icn'/></div>
    </div>

    <div className='hiwCon'>
        <h2>Search your favourite topic</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, cumque magnam? Sequi, cupiditate quibusdam alias illum sed esse ad dignissimos libero sunt, quisquam numquam aliquam? Voluptas, accusamus omnis?</p>
    </div>

    <div className='hiwCon'>
        <h2>Bookmark & Keep it for yourself</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, cumque magnam? Sequi, cupiditate quibusdam alias illum sed esse ad dignissimos libero sunt, quisquam numquam aliquam? Voluptas, accusamus omnis?</p>
    </div>

    <div className='hiwCon'>
        <h2>Read & Enjoy</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, cumque magnam? Sequi, cupiditate quibusdam alias illum sed esse ad dignissimos libero sunt, quisquam numquam aliquam? Voluptas, accusamus omnis?</p>
    </div>

    <div className='hiw_btn'>
        <p>Want to learn more? </p>
        <button>Check Out Youtube</button>
    </div>
    </div>
       {/* <input
  type="text"
  placeholder="Design, Code, Marketing, Finance ..."
  style={{ fontSize: '20px', padding: '10px', borderRadius: '999px', width: '100%' }}
/> */}
   </>
  )
}

export default Hiw
