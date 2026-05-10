// anjali code

import React from "react";
import "./botmsg.css";
import bot_profile from "../../../imgs/answer.svg";
import nomsgimg from "../../../imgs/groupbot.svg"

const BotMsg = ({val}) => {

  return (
    val?.text && (
      <div className="botmsg">
      <img src={nomsgimg} alt='.'  width="32px"/>
          <p className="botmsg_div"><bdo dir="auto">{val.text}</bdo></p>
      </div>
    )
  );
};

export default BotMsg;


// chatgpt code

// import React from "react";
// import "./botmsg.css";
// import bot_profile from "../../../imgs/answer.svg";
// import nomsgimg from "../../../imgs/groupbot.svg"

// const BotMsg = ({val}) => {
//   const splitContent = (content) => {
//     const arabicRegex = /[\u0600-\u06FF]/;
//     let arabicPart = '';
//     let nonArabicPart = '';
    
//     // Loop through each character in the content
//     for (let char of content) {
//       if (arabicRegex.test(char)) {
//         // If the character is Arabic, add it to the Arabic part
//         arabicPart += char;
//       } else {
//         // If the character is non-Arabic, add it to the non-Arabic part
//         nonArabicPart += char;
//       }
//     }
    
//     return { arabic: arabicPart, nonArabic: nonArabicPart };
//   };

//   // Get the Arabic and non-Arabic parts of the content
//   const { arabic, nonArabic } = splitContent(val.text);

//   return (
//     val?.text && (
//       <div className="botmsg">
//         <img src={nomsgimg} alt='.'  width="32px"/>
//         <p className="botmsg_div">
//           <span style={{ direction: 'rtl', display: 'inline-block' }}>{arabic}</span>
//           {nonArabic}
//         </p>
//       </div>
//     )
//   );
// };

// export default BotMsg;
