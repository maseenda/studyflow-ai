
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST 요청만 허용됩니다." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({
      error: "OPENAI_API_KEY가 설정되지 않았습니다."
    });
  }

  try {
    const { subject, level, target, days, schedule } = req.body || {};

    const prompt = `
한국어 학습 코치로서 현실적인 공부 계획을 작성해줘.

과목: ${subject || "미정"}
현재 수준: ${level || "미정"}
목표: ${target || "미정"}
기간: ${days || "미정"}
공부 가능 일정: ${schedule || "미정"}

일별 공부 계획, 복습 일정, 주간 점검 및 체크리스트를
초보자도 이해하기 쉽게 작성해줘.
`;

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-5-mini",
          input: prompt
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "API 요청 실패"
      });
    }

    return res.status(200).json({
      plan: data.output_text || "결과를 가져오지 못했습니다."
    });

  } catch (error) {
    return res.status(500).json({
      error: "서버 오류"
    });
  }
}
