import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { birthday, gender } = await request.json();

    // 🧠 核心：这里插入你驯化好的 Prompt
    const userPrompt = `【你的详细 Prompt 规则】用户生日：${birthday}，性别：${gender}`;

    // 调用 DeepSeek API
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: userPrompt }],
        max_tokens: 2000,
      }),
    });

    const data = await response.json();
    const result = data.choices[0]?.message?.content || 'AI 生成失败，请重试。';

    return NextResponse.json({ result });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ result: '服务器内部错误' }, { status: 500 });
  }
}