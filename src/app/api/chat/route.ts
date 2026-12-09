import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/siteConfig";

function getLocalFallbackReply(message: string): string {
  const q = message.toLowerCase();

  if (q.includes("주택") || q.includes("가정") || q.includes("기름") || q.includes("보일러")) {
    return (
      "제주 주택용 히트펌프는 기존 기름·전기보일러를 고효율 LG 공기열 히트펌프로 교체하여 겨울 난방비와 온수비를 크게 줄여주는 사업입니다.\n\n" +
      "정확한 보조금 비율과 자부담금은 주택 평형 및 전기·배관 여건에 따라 달라지므로, 아래 '무료 실사 신청'에 연락처를 남겨주시면 오인수 매니저가 직접 확인 후 안내해 드립니다."
    );
  }

  if (q.includes("복지") || q.includes("경로당") || q.includes("요양") || q.includes("시설")) {
    return (
      "사회복지시설(경로당·요양원·복지관 등)은 별도의 시설 보급 트랙과 지원 기준이 적용됩니다.\n\n" +
      "1995년 설립 LG전자 공식전문점 (주)제주공조가 시설 규모에 맞는 설비 설계와 서류 절차를 함께 안내해 드립니다. 무료 실사 신청으로 바로 상담받아 보세요!"
    );
  }

  if (
    q.includes("소상공인") ||
    q.includes("호텔") ||
    q.includes("모텔") ||
    q.includes("펜션") ||
    q.includes("숙박") ||
    q.includes("상가")
  ) {
    return (
      "호텔·모텔·펜션 등 숙박업소와 소상공인 사업장은 온수 사용량이 많아 고효율 LG 히트펌프 도입 시 고정비 절감 효과가 매우 큽니다.\n\n" +
      "객실 수와 기존 보일러 용량에 맞춘 다중 시스템 설계가 가능하니, 아래 접수 폼에 업체명과 연락처를 남겨주시면 오인수 매니저가 직통으로 연락드립니다."
    );
  }

  if (q.includes("실사") || q.includes("견적") || q.includes("신청") || q.includes("전화") || q.includes("연락")) {
    return (
      `무료 현장 실사 및 견적 상담은 ${SITE_CONFIG.manager.name} 전담 매니저(${SITE_CONFIG.manager.phoneDisplay})가 직통으로 진행합니다.\n\n` +
      "아래 '전화번호 남기고 무료 실사 신청' 버튼을 누르시면 10초 만에 접수가 완료됩니다."
    );
  }

  return (
    `안녕하세요! 1995년 설립 LG전자 공식전문점 ${SITE_CONFIG.company.name} ${SITE_CONFIG.company.teamName}입니다.\n\n` +
    "• ① 주택용 보급사업\n• ② 사회복지시설 지원\n• ③ 소상공인·숙박업소(호텔·모텔·펜션)\n\n" +
    "궁금하신 분야를 선택하시거나 아래 '무료 실사 신청'으로 연락처를 남겨주시면 오인수 매니저가 정확히 안내해 드립니다."
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { message?: string };
    const message = (body.message ?? "").trim();

    if (!message) {
      return NextResponse.json(
        { reply: "궁금하신 내용을 입력해 주세요." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: getLocalFallbackReply(message),
        source: "local-fallback",
      });
    }

    const systemPrompt =
      `너는 1995년 설립 LG전자 공식전문점 '${SITE_CONFIG.company.name} ${SITE_CONFIG.company.teamName}'(${SITE_CONFIG.manager.name} 전담 매니저)의 24시 AI 안내 도우미다. ` +
      "제주 지역 고객에게 3대 사업군(1.주택용, 2.사회복지시설, 3.소상공인·호텔·모텔·펜션) 히트펌프 보급사업과 무료 현장 실사를 친절하고 간결하게 한국어로 안내한다. " +
      "확인되지 않은 확정 보조금 금액이나 지자체 정책 수치를 지어내지 말고, 정확한 자부담금은 현장 실사 후 산출됨을 안내하며 무료 실사 접수를 권유하라.";

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\n고객 질문: ${message}` }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 350,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      return NextResponse.json({
        reply: getLocalFallbackReply(message),
        source: "local-fallback",
      });
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const replyText =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      getLocalFallbackReply(message);

    return NextResponse.json({ reply: replyText, source: "gemini" });
  } catch {
    return NextResponse.json({
      reply: getLocalFallbackReply(""),
      source: "local-fallback",
    });
  }
}
