import React from 'react'
import de1 from './Brimage/market1.png'
import de2 from './Brimage/market2.png'
import de3 from './Brimage/market3.png'


const Marketing = () => {
  return (
    <>
    <div className="mainMarketing">
            <div className='threebox'>
    
                <div className="box_wrap">
                    <div className='titl_num'>
                    <h2>Adeverising</h2>
                    <p>30</p> 
                    </div>
                    <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                    <img src={de1}/>
                </div>
    
                 <div className="box_wrap">
                    <div className='titl_num'>
                    <h2>Video Content</h2>
                    <p>65</p> 
                    </div>
                    <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                    <img src={de3}/>
                </div>
                 <div className="box_wrap">
                    <div className='titl_num'>
                    <h2>Viral Tweet</h2>
                    <p>50</p> 
                    </div>
                    <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                    <img src={de2}/>
                </div>
            </div>
        </div>
    </>
  )
}

export default Marketing
