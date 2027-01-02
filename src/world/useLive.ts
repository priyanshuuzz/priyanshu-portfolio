import { useEffect, useRef, useState } from "react";
export function useLive(
  host: string | undefined,
  key: string | undefined,
  refresh: () => void,
  channel = "world",
) {
  const [online, setOnline] = useState(false);
  const latest = useRef(refresh);
  useEffect(() => {
    latest.current = refresh;
  }, [refresh]);
  useEffect(() => {
    if (!host || !key) return;
    let closed = false,
      socket: WebSocket,
      attempt = 0,
      retry: number,
      watch: number;
    const authorization = { host, "x-api-key": key };
    const header = btoa(JSON.stringify(authorization))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
    function connect() {
      if (closed) return;
      const ws = new WebSocket(
        "wss://" + host!.replace(".appsync-api.", ".appsync-realtime-api.") + "/event/realtime",
        ["aws-appsync-event-ws", "header-" + header],
      );
      socket = ws;
      const timeout = (ms: number) => {
        clearTimeout(watch);
        watch = window.setTimeout(() => ws.close(), ms);
      };
      timeout(12000);
      ws.onopen = () => ws.send(JSON.stringify({ type: "connection_init" }));
      ws.onmessage = ({ data }) => {
        if (closed) return;
        const event = JSON.parse(data);
        timeout(90000);
        if (event.type === "connection_ack")
          ws.send(
            JSON.stringify({ type: "subscribe", id: "island", channel: "/pip/" + channel, authorization }),
          );
        if (event.type === "subscribe_success") {
          attempt = 0;
          setOnline(true);
          latest.current();
        }
        if (event.type === "data") latest.current();
        if (event.type?.includes("error")) ws.close();
      };
      ws.onclose = () => {
        clearTimeout(watch);
        if (closed) return;
        setOnline(false);
        retry = window.setTimeout(connect, Math.min(30000, 1200 * 2 ** attempt++));
      };
    }
    connect();
    return () => {
      closed = true;
      clearTimeout(retry);
      clearTimeout(watch);
      socket?.close();
      setOnline(false);
    };
  }, [host, key, channel]);
  return online;
}
