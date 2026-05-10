import React from 'react';
import "./nomessage.css";
import nomsgimg from "../../../imgs/groupbot.svg"

const NoMessage = () => {
  return (
    <div className='d-flex flex-column align-items-center' style={{width:"35%"}}>
    <img src={nomsgimg} alt='.'  />
        <h2 className="Etisalat_login_head1 text-center m-1">Hi</h2>
        <p className=" text-center intro_login_para1 text-center mb-4">
        I'm your trusty Summarizer and Q&A Assistant! 
        <p style={{fontSize : '12px'}}> What would you like to know today ?</p>
        </p>
    </div>
  )
}

export default NoMessage