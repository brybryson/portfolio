import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/notify-visit")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const token = process.env.TELEGRAM_BOT_TOKEN;
          let chatId = process.env.TELEGRAM_CHAT_ID;

          if (!token) {
            return json({ ok: false, error: "TELEGRAM_BOT_TOKEN not configured" }, 200);
          }

          // Resolve chat id from env, or auto-discover the latest chat that messaged the bot.
          if (!chatId) {
            chatId = await resolveChatId(token);
          }
          if (!chatId) {
            return json({ ok: false, error: "TELEGRAM_CHAT_ID not set and no chat found" }, 200);
          }

          const body = await readJson(request);
          const page = typeof body?.page === "string" ? body.page : "/";
          const referrer = typeof body?.referrer === "string" && body.referrer ? body.referrer : "Direct";

          const ip = getClientIp(request);
          const geo = await geolocate(ip);
          const location = formatLocation(geo);

          const text = [
            "🔔 New Visitor Alert",
            "",
            `📍 Location: ${location}`,
            "",
            `🔗 Page: ${page}`,
            `📄 Referrer: ${referrer}`,
            `🕒 ${formatManilaTime(new Date())}`,
          ].join("\n");

          const sent = await sendTelegram(token, chatId, text);
          return json({ ok: sent, location }, 200);
        } catch (err) {
          return json({ ok: false, error: String(err) }, 200);
        }
      },
    },
  },
});

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    ""
  );
}

type Geo = {
  city?: string;
  region?: string;
  country?: string;
  country_code?: string;
  flagEmoji?: string;
};

async function geolocate(ip: string): Promise<Geo> {
  if (!ip) return {};
  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      headers: { accept: "application/json" },
    });
    if (!res.ok) return {};
    const data = (await res.json()) as {
      success?: boolean;
      city?: string;
      region?: string;
      country?: string;
      country_code?: string;
      flag?: { emoji?: string };
    };
    if (data.success === false) return {};
    return {
      city: data.city,
      region: data.region,
      country: data.country,
      country_code: data.country_code,
      flagEmoji: data.flag?.emoji,
    };
  } catch {
    return {};
  }
}

function formatLocation(geo: Geo): string {
  const parts = [geo.city, geo.region, geo.country].filter(
    (p): p is string => Boolean(p && p !== "Unknown"),
  );
  const base = parts.length > 0 ? parts.join(", ") : "Unknown location";
  return geo.flagEmoji ? `${base} ${geo.flagEmoji}` : base;
}

function formatManilaTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

async function sendTelegram(token: string, chatId: string, text: string): Promise<boolean> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function resolveChatId(token: string): Promise<string | null> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, {
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      result?: Array<{ message?: { chat?: { id?: number } } }>;
    };
    const updates = data.result ?? [];
    for (let i = updates.length - 1; i >= 0; i--) {
      const id = updates[i]?.message?.chat?.id;
      if (typeof id === "number") return String(id);
    }
    return null;
  } catch {
    return null;
  }
}