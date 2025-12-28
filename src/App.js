import React, { useEffect, useState } from "react";
import { CometChatUIKit } from "@cometchat/chat-uikit-react";
import { COMETCHAT_CONSTANTS } from "./cometChatConfig";

export default function App() {
  const [status, setStatus] = useState("Starting...");

  useEffect(() => {
    const { APP_ID, REGION, AUTH_KEY } = COMETCHAT_CONSTANTS;

    console.log("Init starting...");

    try {
      CometChatUIKit.init({
        appId: APP_ID,
        region: REGION
      });

      console.log("Init success");
      setStatus("Logging in...");

      CometChatUIKit.login({ uid: "user1" }, AUTH_KEY)
        .then(() => {
          console.log("Login success");
          setStatus("READY");
        })
        .catch(err => {
          console.error("Login error:", err);
          setStatus("ERROR");
        });

    } catch (err) {
      console.error("Init error:", err);
      setStatus("ERROR");
    }
  }, []);

  return <h2 style={{ padding: 20 }}>Status: {status}</h2>;
}
