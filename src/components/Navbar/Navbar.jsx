import React, { useContext, useState } from "react";
import "./nav.css";
import "react-toastify/dist/ReactToastify.css";
import profile from '../../imgs/profile.svg'
import ctlogo from "../../imgs/logos.svg";
import ChatShow from "../../Pages/ChatShow/ChatShow";
import Pdfsection from "../../components/Pdfsection/Pdfsection";
import {GlobalContext} from "../../context/GlobalStates";

const Navbar = () => {
   // Set 'documents' as the default active component
   const { 
    activeComponent, setActiveComponent
  } = useContext(GlobalContext)
  const handleComponentChange = (component) => {
    setActiveComponent(component);
  };

  return (
    <div className="navbar_bar w-100 px-3 pe-1 d-flex align-items-center gap-3">
      <div>
        <img
          src={ctlogo}
          className="navbar_img p-1"
          alt=""
        />
      </div>
      <div className='d-flex w-100 align-items-center justify-content-end pe-3 gap-5' style={{fontWeight : '500', height : '50px'}}>
        <div onClick={() => handleComponentChange('documents')} className={activeComponent === 'documents' ? 'active' : ''} style={{cursor : 'pointer'}}>Documents</div>
        <div onClick={() => handleComponentChange('qa')} className={activeComponent === 'qa' ? 'active' : ''} style={{cursor : 'pointer'}}>Q&A</div>
        <div><img src={profile} alt=''/></div>
      </div>
      <div className="active-component">
       
      </div>
    </div>
  );
};

export default Navbar;



 // {activeComponent === 'documents' && <ChatShow/>}
        // {activeComponent === 'qa' && <Pdfsection />}