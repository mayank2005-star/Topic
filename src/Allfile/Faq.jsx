import React from 'react'
import img5 from "./Faqsection/faq_graphic.jpg"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FaqNav from './Faqsection/FaqNav'
import Faq1 from './Faqsection/Faq1'
import Faq2 from './Faqsection/Faq2'
import Faq3 from './Faqsection/Faq3'


const Faq = () => {
  return (
    <>
        <div className="mainFaq">
            <h1 className='kll'>Frequently Asked <br></br>Questions</h1>
            <div className="faq_wrap">
                <img src={img5} alt="" />
            <div className='faqNav'>
            <BrowserRouter>
                <FaqNav></FaqNav>
                <Routes>
                   <Route  path='/faq1' element={<Faq1></Faq1>}/>
                   <Route  path='/faq2' element={<Faq2></Faq2>}/>
                   <Route  path='/faq3' element={<Faq3></Faq3>}/>
                </Routes>
            </BrowserRouter>
            </div>
            </div>
        </div>    
    </>
  )
}

export default Faq
