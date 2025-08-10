import React, { useEffect } from "react";

//import userImage from "../../images/user.svg";
import { agentKeyChatBot } from "../../src/slice/PrefixApi";
import styles from "./chat.module.css";

const SimpleForm = () => {
  useEffect(() => {

    let dfMessenger = document.querySelector('df-messenger');
    dfMessenger.addEventListener('df-messenger-loaded', () => {
      let chatIconIntervalId = setInterval(() => {
        let shadowRoot = dfMessenger.shadowRoot;
        if (shadowRoot) {
          let chatIcon = shadowRoot.querySelector('img.df-chat-icon');
          let dfMessengerWrapper = shadowRoot.querySelector('.df-messenger-wrapper');
          let dfMessengerChat = dfMessengerWrapper?.querySelector('df-messenger-chat');
          let chatWrapper = dfMessengerChat?.shadowRoot?.querySelector('.chat-wrapper')


          if (chatIcon && dfMessengerWrapper && chatWrapper) {
            if (window.matchMedia("(max-width: 480px)").matches) {
              dfMessengerWrapper.style.bottom = "60px";
              // dfMessengerWrapper.style.display = "none";
            }

            chatIcon.style.height = "80px";
            chatIcon.style.width = "80px";
            chatIcon.style.left = "-11px";
            chatIcon.style.top = "-8px";

            let style = document.createElement('style')
            style.innerHTML = '.chat-wrapper-custom { max-height: 500px;} @media(max-width : 480px){.chat-wrapper-custom { max-height : 90vh } }'
            dfMessengerChat.shadowRoot.appendChild(style);
            chatWrapper.classList.add('chat-wrapper-custom')

            // chatWrapper.style.maxHeight = "500px !important";
            // chatWrapper.style.bottom = "120px !important";

            clearInterval(chatIconIntervalId);
          }
        }
      }, 250)
    })
  }, []);


  return (
    <div className={styles.mainWrapper}>
      <df-messenger
        // chat-icon="https:&#x2F;&#x2F;redcliffelabs.com&#x2F;favicon.ico"
        chat-icon="https://staticcdn.redcliffelabs.com/media/gallary-file/None/48774221-7c23-40ed-90d1-f0fc771e1442.png"
        intent="WELCOME"
        chat-title="CareBuddy"
        agent-id={`${agentKeyChatBot}`}
        language-code="en"
      ></df-messenger>

        {/* <a href="https://api.whatsapp.com/send?phone=918988980303&amp;text=Hi"  
          className={styles.mainofChatIcon}>
          <img className={styles.chaticon} src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e53d5364-3916-4edf-b820-d32db8ad7b4e.svg" />
        </a> */}
    </div>
  );
};

export default SimpleForm;