import React from 'react'
import img1 from './Brimage/educat1.png'
const Education = () => {
  return (
    <>
      <div className="mainEducation">
         <div className='twobox' id='fs'>
                  <div className='tttwoboxtitle' id='mk'>
                    <h2>Graduation</h2>
                    <p>80</p>
                  </div>
                    <p className='grayline'>Lorem Ipsum dolor sit amet consectetur</p>
                    <img src={img1} alt="" />
                </div>

                 <div className='twobox' id='fs'>
                  <div className='tttwoboxtitle' id='mm'>
                    <h2>Educator</h2>
                    <p>75</p>
                  </div>
                    <p className='grayline'>Lorem Ipsum dolor sit amet consectetur</p>
                    <img src={img1} alt="" />
                </div>
        
      </div>
    </>
  )
}

export default Education
