import React, { createContext, useReducer, useState } from "react";
import AppReducer from "./AppReducer";
import config from "../config/config.json";
import "react-toastify/dist/ReactToastify.css";

const initialState = {
  messages: [],
};

export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);
  const [showIndiCator, setShowIndiCator] = useState(false);
  const [activeComponent, setActiveComponent] = useState('documents');
  //typed message of user
  const [searchStr, setSearchStr] = useState("");
  // function when user click on send icon after or before message type
  const handleQnAApiCallOnClick = async (Str_search) => {
    setShowIndiCator(true);
    if (Str_search?.length !== 0) {
      //set user message to message array
      dispatch({
        type: "USER_MESSAGE",
        payload: { message_from: "user", text: Str_search },
      });
    }

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    
   
    var raw = JSON.stringify({
      // "question": Str_search
    "conversation_id" : Math.floor(Math.random() * 30 + 1).toString(),
    "lang" : "ar",
    "query": searchStr
    });

    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow'
    };

    let bot_message;
    await fetch(config.urlQuery, requestOptions)
      .then((response) => response.text())
      .then((result) => {
        let res = JSON.parse(result)
        console.log(typeof res,res)
        bot_message = res.response;
        setShowIndiCator(false);
      })
      .catch((error) => {
        console.log("error", error);
        setShowIndiCator(false);
      });
    // set bot response (complete object) to message array
    dispatch({
      type: "BOT_MESSAGE",
      payload: { message_from: "bot", text: bot_message },
    });
  };

  return (
    <GlobalContext.Provider
      value={{
        dispatch,
        messages: state.messages,
        showIndiCator,
        setShowIndiCator,
        searchStr,
        setSearchStr,
        handleQnAApiCallOnClick,
        activeComponent, setActiveComponent
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
