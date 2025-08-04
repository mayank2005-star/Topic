import React from 'react'
import './Style.css'

const Firstpart = ({isliked}) => {
    if(isliked){
        return(
            <div id='Log in' className='mn'>
                <h1>LogIn</h1>
                <label htmlFor="Username">Enter your userame</label><br></br>
                <input type="text" placeholder='Username'/><br></br>
                <label htmlFor="password">Enter your Password</label><br></br>
                <input type="password" placeholder='Enter your paasword'/>
                <p>Remember me <input type="checkbox" id='che'/> </p> 
                <button>Log In</button>
                <p id='fgpass'>Forgot Password</p>
            </div>
        )
    }
    else{
        return(
            <div id='signup' className='mn'>
            <h1>SignUp</h1>
            <label htmlFor="">First Name</label><br></br>
            <input type="text" placeholder='Enter your First Name' /><br></br>

            <label htmlFor="">Second Name</label><br></br>
            <input type="text" placeholder='Enter your Second Name' /><br></br>

            <label htmlFor="">Email</label><br></br>
            <input type="email" placeholder='Enter your Email' /><br></br>

            <label htmlFor="">Create Your Paasword</label><br></br>
            <input type="password" placeholder='Create your paasword' /><br></br>

            <label htmlFor="">Conferm Your Password</label><br></br>
            <input type="password" placeholder='Confirm Your Password' /><br></br>
            <button>Sign Up</button>
        </div>
        )
    }
    // {isliked ? <div>
    //     <h2>Log in</h2>
    // </div>:
    // <div>
    //     <h1>SignUp</h1>
    // </div>
    // }
}

export default Firstpart
