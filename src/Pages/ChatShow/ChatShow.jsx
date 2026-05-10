import React, { useContext, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Chatwindow from "../../components/Chatwindow/Chatwindow";
import {GlobalContext} from "../../context/GlobalStates";
import Pdfsection from "../../components/Pdfsection/Pdfsection";
import "./chatshow.css";

const ChatShow = () => {
  const { 
    activeComponent, setActiveComponent
  } = useContext(GlobalContext)
  return (
    <div>
      <Navbar/>
      <div className="w-100 pb-3 d-flex justify-content-center align-items-center">
        <div className="w-10 dropdownfile">
         { activeComponent === 'documents' ? <Pdfsection /> : <Chatwindow  /> 
         }
        </div>
      </div>
    </div>
  );
};

export default ChatShow;
