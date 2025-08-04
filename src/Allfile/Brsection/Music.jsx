import React from 'react'
import de1 from './Brimage/music1.png'
import de2 from './Brimage/music2.png'
import de3 from './Brimage/music3.png'
const Music = () => {
  return (
    <>
    <div className="mainMusic">
            <div className='threebox'>
    
                <div className="box_wrap">
                    <div className='titl_num'>
                    <h2>Composing Song</h2>
                    <p>45</p> 
                    </div>
                    <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                    <img src={de1}/>
                </div>
    
                 <div className="box_wrap">
                    <div className='titl_num'>
                    <h2>Online Music</h2>
                    <p>45</p> 
                    </div>
                    <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                    <img src={de3}/>
                </div>
                 <div className="box_wrap">
                    <div className='titl_num'>
                    <h2>Podcast</h2>
                    <p>20</p> 
                    </div>
                    <p className='grayline'>Topic Listing Template based on Bootstrap 5</p>
                    <img src={de2}/>
                </div>
            </div>
        </div>
    </>
  )
}

export default Music    