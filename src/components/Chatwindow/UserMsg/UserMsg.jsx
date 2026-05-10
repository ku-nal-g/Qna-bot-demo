import React from 'react';
import "./usermsg.css";
import user_profile from "../../../imgs/q.svg";

const UserMsg = ({text}) => {
  return (
    text && 
    <div className='usermsg'>
        <p className='usermsg_para'><bdo dir='auto'>{text}</bdo></p>
        <div className='d-flex '>
        <img src={user_profile} alt='' />
        </div>
    </div>
  )
}

export default UserMsg