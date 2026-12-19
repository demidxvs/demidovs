"use client";

import { useEffect, useState } from "react";
import styles from "./profile.module.css";

const rigaClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Riga",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(rigaClock.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const hour = Number(time.slice(0, 2));
  const online = hour >= 6 && hour < 22;
  return (
    <div className={styles.clock}>
      {time && <span data-online={online}>{online ? "Online" : "Offline"}</span>}
      <time>{time}</time>
      Riga, Latvia
    </div>
  );
}

export function Email({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = "mailto:" + address;
    }
  }
  return <button onClick={copy} title="Copy email" aria-live="polite">{copied ? "Copied ✓" : address}</button>;
}
