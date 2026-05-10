import React, { useContext, useRef, useEffect, useState } from "react";
import "./chatwindow.css";
import UserMsg from "./UserMsg/UserMsg";
import BotMsg from "./BotMsg/BotMsg";
import send_img from "../../imgs/send1.svg";
import { GlobalContext } from "../../context/GlobalStates";
import TypingIndicator from "../typingindicator/TypingIndicator";
import NoMessage from "./NoMessage/NoMessage";

const Chatwindow = () => {
  //global states dispatch to set data and messages are bot and user side data
  const {
    messages,
    showIndiCator,
    handleQnAApiCallOnClick,
    searchStr,
    setSearchStr,
  } = useContext(GlobalContext);

  // always scroll bottom functionality function ...
  const AlwaysScrollToBottom = () => {
    const elementRef = useRef();
    useEffect(() => elementRef.current.scrollIntoView());
    return <div ref={elementRef} />;
  };

  // function when user press enter after or before message type
  const OnEnter = async () => {
    await handleQnAApiCallOnClick(searchStr);
  };

  return (
    <div className="chatwindow_pdf_main">
      <div className="chatwindow_main">
        {messages.length > 0 ?
          messages.map((val, i) => {
            return (
              <div
                key={i}
                className={`${
                  val?.message_from === "user"
                    ? "chatwindow_user_msg"
                    : "chatwindow_bot_msg"
                } px-4`}
              >
                {val?.message_from === "user" ? (
                  <UserMsg text={val?.text} />
                ) : (
                    <BotMsg val={val} />
                )}
                <AlwaysScrollToBottom />
              </div>
            );
          }) :
          <div className="file_input"><NoMessage /></div>
        }
        {showIndiCator && <TypingIndicator />}
      </div>
      <div className='d-flex justify-content-center w-100'>
      <div className="chatwindow_input">
        <input
          className="chatwindow_input_search"
          value={searchStr}
          placeholder="Ask Anything.."
          onChange={(e) => setSearchStr(e.target.value)}
          onKeyPress={(e) => (e.key === "Enter" ? setSearchStr("") : "")}
          onKeyDown={(e) => (e.key === "Enter" ? OnEnter() : null)}
        />
        <div className="chat_window_buttons_mic_send_upload">
          
          <button
            className="chatwindow_input_btn"
            onClick={() => {
              setSearchStr("");
              handleQnAApiCallOnClick(searchStr);
            }}
          >
            <img src={send_img} alt="" width="22px" />
          </button>
        </div>
      </div>
      </div> 
    </div>
  );
};

export default Chatwindow;
