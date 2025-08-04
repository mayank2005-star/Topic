import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Brnav from './Brsection/Brnav'
import Design from './Brsection/Design'
import Marketing from './Brsection/Marketing'
import Finance from './Brsection/Finance'
import Music from './Brsection/Music'
import Education from './Brsection/Education'
import './Brsection/BrCss.css'

const Borowsepart = () => {
  return (
    <div className='maya'>
      <BrowserRouter>
        <Brnav></Brnav>

        <Routes>

            <Route path='/' element={<Design></Design>}></Route>
            <Route path='/marketing' element={<Marketing></Marketing>}></Route> 
            <Route path='/finance' element={<Finance></Finance>}></Route>   
            <Route path='/music' element={<Music></Music>}></Route> 
            <Route path='/education' element={<Education></Education>}></Route> 
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Borowsepart
