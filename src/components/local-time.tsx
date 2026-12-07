import { useEffect, useState } from "react";
import { content } from "@/content";

export function LocalTime() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <div className="local-time"><span>{content.localTime}</span><time>{time}</time></div>;
}