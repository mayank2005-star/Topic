import React from 'react'
import de1 from './Brimage/design1.png'
import de2 from './Brimage/design2.png'
import de3 from './Brimage/design3.png'
import './Design.css'

const Design = () => {
  return (
   <>
    <div className="mainDesign">
        <div className='threebox'>

            <div className="box_wrap">
                <div className='titl_num'>
                <h2>Web Design</h2>
                <p>14</p> 
                </div>
                <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                <img src={de1}/>
            </div>

             <div className="box_wrap">
                <div className='titl_num'>
                <h2>Graphic</h2>
                <p>75</p> 
                </div>
                <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                <img src={de3}/>
            </div>
             <div className="box_wrap">
                <div className='titl_num'>
                <h2>Logo Design</h2>
                <p>100</p> 
                </div>
                <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                <img src={de2}/>
            </div>
        </div>
    </div>
   </>
  )
}

export default Design
