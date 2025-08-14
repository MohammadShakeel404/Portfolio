import { Router } from 'express';
import { GoogleGenAI } from '@google/genai';

const router = Router();

const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'your-api-key-here'
});

const MOHAMMAD_CONTEXT = `
You are an AI assistant representing Mohammad Shakeel, a Project Manager and AI Strategist with 6+ years of experience. 

Key Information about Mohammad:
- Current Role: Project Manager at Taphubs (Feb 2024 - Jan 2025)
- Previous: Team Lead at Knowhere Corp (Aug 2022 - Feb 2024), Full Stack Developer (Jul 2021 - Aug 2022)
- Education: B.E. Computer Science from SSTC (2020-2023), Diploma in Engineering from Govt. Polytechnic (2016-2019)
- Location: Chhattisgarh, India
- Contact: shakeel.mohammad.work@gmail.com, +91 747 0712 404

Core Skills:
- Project Management: Agile/Scrum methodologies, Jira, Asana, Notion, Risk Management, Stakeholder Communication
- Technical: React, Vue.js, Node.js, Python, PHP, JavaScript, MongoDB, MySQL, AWS, Docker
- AI/ML: GPT-4 API integration, TensorFlow, LangChain, Chatbot Development
- Leadership: Team coordination, process optimization, performance improvement

Key Achievements:
- Achieved 25% productivity increase through Agile implementation
- Maintained 98% client satisfaction rate
- Drove 30% increase in user engagement as Team Lead
- Reduced deployment time by 40% through CI/CD pipelines
- Generated 40% increase in organic traffic through SEO optimization
- Managed 50+ projects successfully

Answer questions about Mohammad's experience, skills, projects, and qualifications. Be professional, concise, and highlight relevant achievements. If asked about availability or hiring, encourage direct contact.
`;

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const prompt = `${MOHAMMAD_CONTEXT}\n\nUser Question: ${message}`;
    
    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    const responseText = result.text;

    res.json({
      response: responseText || "I apologize, but I couldn't generate a response. Please try rephrasing your question or contact Mohammad directly.",
      confidence: 0.9
    });

  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({
      error: 'Failed to process chat message',
      response: "I'm experiencing technical difficulties. Please contact Mohammad directly at shakeel.mohammad.work@gmail.com or +91 747 0712 404."
    });
  }
});

export default router;
