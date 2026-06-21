// ── 사용량 제한 설정 ──────────────────────────────────────────────────────
// IP당 허용 횟수 (필요시 숫자만 조정하세요)
const LIMIT_PER_MINUTE = 3;   // 1분에 3회까지
const LIMIT_PER_DAY = 20;     // 하루 20회까지

// Upstash Redis REST API 사용 (무료 티어로 충분)
// Vercel 환경변수에 UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN 추가 필요
async function checkRateLimit(ip) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Upstash가 설정되지 않았다면 제한 없이 통과 (개발/테스트용)
  if (!url || !token) return { allowed: true };

  const minuteKey = `rl:min:${ip}:${Math.floor(Date.now() / 60000)}`;
  const dayKey = `rl:day:${ip}:${new Date().toISOString().slice(0, 10)}`;

  const headers = { Authorization: `Bearer ${token}` };

  // 분당 카운트 증가 + 만료 설정 (파이프라인으로 한 번에 처리)
  const pipeline = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["INCR", minuteKey],
      ["EXPIRE", minuteKey, 60],
      ["INCR", dayKey],
      ["EXPIRE", dayKey, 86400],
    ]),
  });

  const results = await pipeline.json();
  const minuteCount = results?.[0]?.result ?? 0;
  const dayCount = results?.[2]?.result ?? 0;

  if (minuteCount > LIMIT_PER_MINUTE) {
    return { allowed: false, reason: "분당 요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요." };
  }
  if (dayCount > LIMIT_PER_DAY) {
    return { allowed: false, reason: "일일 요청 한도를 초과했습니다. 내일 다시 시도해 주세요." };
  }
  return { allowed: true };
}

export default async function handler(req, res) {
  // CORS 헤더
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  // ── 요청자 IP 확인 및 사용량 제한 체크 ──────────────────────────────────
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  const rateCheck = await checkRateLimit(ip);
  if (!rateCheck.allowed) {
    return res.status(429).json({ error: rateCheck.reason });
  }

  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
    }

    const userPrompt = messages.map((message) => message.content).join("\n\n");
    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: userPrompt }],
            },
          ],
          generationConfig: {
            maxOutputTokens: 1000,
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      return res.status(response.status).json({ error: err });
    }

    const data = await response.json();
    const text =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("") || "";

    return res.status(200).json({
      content: [{ type: "text", text }],
      raw: data,
    });
  } catch (error) {
    console.error("API error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
