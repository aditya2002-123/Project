import React, { useState } from "react";
export default function  Authform(){
    const[isLogin,setIsLogin] =useState(true);
    return(
        <div className="container">
             <div className="form-container">
                <div className="form-toggle">
                    <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active':''} onClick={() => setIsLogin(false)}>Sign up</button>
                </div>
                {isLogin ? <>
                <div className="form">
                    <h2>Login Form</h2>
                    <input type="email" placeholder="email" ></input>
                    <input type="password"placeholder="password"></input>
                    <a href="#">Forgot Password</a>
                    <button>Login </button>
                    <p>Not a member <a href="#" onClick={() => setIsLogin(false)}>sign up</a></p>
        
                </div>
                </> :<>
                 <h2>SignUp form </h2>
                 <div className="form">
                    <input type="email" placeholder="email" ></input>
                    <input type="password"placeholder="password"></input>
                     <input type="password"placeholder="ConfirmPassword"></input>
                     <a href="#">Sign up</a>
                </div>
                </>}
             </div>
        </div>
       
    )
}