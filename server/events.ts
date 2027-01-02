const host = process.env.PIP_EVENT_HOST;
const key = process.env.PIP_SUBSCRIBE_KEY?.trim();
const publisher = process.env.PIP_PUBLISH_TOKEN?.trim();
export const live = host && key && publisher ? { host, key } : undefined;

// Only a refresh hint crosses the public subscription. Content stays behind the session cookie.
// The pip namespace checks the private publisher header and replaces all outbound payloads.
export async function notify(channel: "world" | "chat") {
  if (!host || !key || !publisher) return;
  const response = await fetch("https://" + host + "/event", {
    method: "POST",
    headers: { "x-api-key": key, "x-pip-publisher": publisher, "content-type": "application/json" },
    body: JSON.stringify({ channel: "/pip/" + channel, events: [JSON.stringify({ refresh: true })] }),
    signal: AbortSignal.timeout(2500),
  });
  if (!response.ok || ((await response.json()) as { failed?: unknown[] }).failed?.length)
    throw Error("Event rejected");
}
