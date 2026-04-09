// Toggle this to true when you add your Gemini API key
const USE_REAL_AI = false;

// 🔹 Fake AI (safe fallback)
function fakeAI(grades, exams) {
  if (!grades || grades.length === 0) {
    return "No data available yet.";
  }

  const weakest = grades.reduce((min, g) =>
    g.grade < min.grade ? g : min
  );

  const avg =
    grades.reduce((sum, g) => sum + g.grade, 0) / grades.length;

  return `
You are currently weaker in ${weakest.module} (grade: ${weakest.grade}).

Your average is ${avg.toFixed(2)}.

Focus on improving this subject before upcoming exams.
`;
}

// 🔹 Real AI (Gemini)
async function realAI(grades, exams) {
  const prompt = `
You are an academic assistant.

Analyze this student data:

Grades:
${JSON.stringify(grades)}

Exams:
${JSON.stringify(exams)}

Give:
1. Weakest subject
2. Short improvement advice
3. Exam schedule summary

Keep it short and clear.
`;

  try {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await res.json();

    return (
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "AI insight unavailable"
    );
  } catch (error) {
    console.error(error);
    return "Failed to load AI insights";
  }
}

// 🔥 MAIN FUNCTION
export async function getAIAnalysis(grades, exams) {
  if (USE_REAL_AI) {
    return await realAI(grades, exams);
  }

  return fakeAI(grades, exams);
}