"use client";

import { useEffect } from "react";

const GameWidget = ({
  url,
  session_uid,
  leaderboard = false,
}: {
  url: string;
  session_uid: string;
  leaderboard?: boolean;
}) => {
  const gameUrl = `${url}?session_uid=${session_uid}`;

  useEffect(() => {
    let widget: any;
    const createWidget = () => {
      if (window.DigitaService?.Widget) {
        widget = window.DigitaService.Widget.Create({
          autoscroll: true,
          element: "gamification-widget",
          engine: "https://apps.drimify.com/nDNexshn/?session_uid=abank123",
          fixed: false,
          height: ["auto"],
          sharingurl: url,
          width: "100%",
        });
        widget.onComplete = function (event: any) {
          console.log("On Game Complete: ", event.data);

          setTimeout(() => {
            window.location.href = "http://localhost:3000";
          }, 5000);
        };
        widget.load();
      }
    };

    const existingScript = document.querySelector("script[src*='drimify']");
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://cdn-apps.drimify.com/prod/widget/index.js";
      script.async = true;
      script.onload = createWidget;
      document.body.appendChild(script);
    } else {
      createWidget();
    }

    return () => {
      if (window.DigitaService?.Widget) {
        window.DigitaService.Widget.Destroy();
      }
    };
  }, [gameUrl, url]);

  return <div id="gamification-widget" />;
};

export default GameWidget;
