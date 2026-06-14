import axios from 'axios';

const AI_CLICHES = [
  'furthermore', 'moreover', 'additionally', 'utilize', 'utilization',
  'facilitate', 'leverage', 'paradigm', 'delve into', 'multifaceted',
  'comprehensive', 'in conclusion', 'it is important to note',
  'firstly', 'secondly', 'synergy', 'robust', 'actionable',
  'holistic', 'seamless', 'cutting-edge', 'transformative', 'state-of-the-art'
];

function analyzeText(text) {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const totalWords = words.length || 1;
  const totalSentences = sentences.length || 1;

  const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z0-9]/g, ''))).size;

  const sentenceLengths = sentences.map(s => s.split(/\s+/).filter(w => w.length > 0).length);
  const meanLength = sentenceLengths.reduce((a, b) => a + b, 0) / totalSentences;
  const variance = sentenceLengths.reduce((sum, len) => sum + Math.pow(len - meanLength, 2), 0) / totalSentences;
  const burstiness = meanLength > 0 ? (Math.sqrt(variance) / meanLength) * 100 : 0;

  const lexicalDiversity = Math.min((uniqueWords / totalWords) * 150, 99);

  const contractionPattern = /\b(can't|won't|don't|it's|that's|i'm|you're|we're|they're|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|doesn't|didn't|there's|here's|let's|i'd|you'd|he'd|she'd|we'd|they'd|i'll|you'll|he'll|she'll|we'll|they'll|i've|you've|we've|they've)\b/gi;
  const contractionCount = (text.match(contractionPattern) || []).length;
  const contractionRate = (contractionCount / totalSentences) * 70;

  const clicheCount = AI_CLICHES.reduce((count, cliche) => {
    const regex = new RegExp(`\\b${cliche}\\b`, 'gi');
    const matches = text.match(regex);
    return count + (matches ? matches.length : 0);
  }, 0);
  const clichePenalty = clicheCount * 8;

  const humanScore = Math.min(Math.max(
    burstiness * 0.35 + lexicalDiversity * 0.30 + contractionRate * 0.25 - clichePenalty * 0.10,
    0
  ), 100);
  const aiLikelihood = Math.round(100 - humanScore);

  return {
    metrics: {
      humanization: Math.round(humanScore),
      burstiness: Math.min(Math.round(burstiness), 100),
      lexicalDiversity: Math.round(lexicalDiversity),
      contractionRate: Math.round(contractionRate),
    },
    aiLikelihood,
    wordCount: totalWords,
    sentenceCount: totalSentences,
    clicheCount,
  };
}

function getTonePrompt(tone) {
  const prompts = {
    casual: 'Rewrite in a VERY CASUAL, conversational tone — like a friend chatting. Use contractions heavily (it\'s, don\'t, gonna, wanna), slang, sentence fragments, and even start sentences with "And", "But", "So", "Honestly". Keep it loose and natural. Avoid any formal words whatsoever.',
    formal: 'Rewrite in a FORMAL, professional tone. Use sophisticated vocabulary, complete sentences, and proper grammar. Avoid contractions (write "do not" not "don\'t"). Maintain a polished, business-appropriate style while still sounding like a human expert, not a robot.',
    academic: 'Rewrite in an ACADEMIC tone suitable for research papers. Use scholarly terminology, complex sentence structures, and formal academic conventions. Avoid contractions entirely. Maintain rigorous logical flow with appropriate hedging and citation-ready phrasing.',
    balanced: 'Rewrite in a NATURAL, balanced tone — like an educated professional explaining something clearly. Mix formal and casual elements naturally. Use some contractions but not excessive slang. Professional but approachable.',
  };
  return prompts[tone] || prompts.balanced;
}

export const humanize = async (req, res) => {
  try {
    const { text, tone = 'balanced' } = req.body;

    if (!text || text.trim().length < 10) {
      return res.status(400).json({ error: 'Text must be at least 10 characters' });
    }

    const analysis = analyzeText(text);

    const systemPrompt = `You are a text humanization assistant. Your job is to rewrite AI-generated text to sound like it was written by a human.

Rules:
1. Remove AI clichés: ${AI_CLICHES.join(', ')}
2. Vary sentence length (mix very short and long sentences)
3. Start sentences with natural connectors like "And", "But", "So", "That said", "Honestly"
4. Use contractions (it's, don't, can't, I'm, you're, etc.)
5. Add rhetorical questions, direct statements, and conversational phrases
6. ${getTonePrompt(tone)}
7. Preserve the original meaning and all key information
8. Return ONLY the rewritten text, no explanations or prefixes`;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: text },
        ],
        temperature: tone === 'casual' ? 0.9 : tone === 'formal' || tone === 'academic' ? 0.5 : 0.7,
        max_tokens: 2000,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.CLIENT_URL || 'http://localhost:5173',
        },
      }
    );

    const humanizedText = response.data.choices[0].message.content.trim();
    const humanizedAnalysis = analyzeText(humanizedText);

    res.json({
      original: {
        text,
        ...analysis,
      },
      humanized: {
        text: humanizedText,
        ...humanizedAnalysis,
      },
    });
  } catch (error) {
    console.error('Humanize error:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Failed to humanize text',
      details: error.response?.data?.error?.message || error.message,
    });
  }
};

export const detect = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || text.trim().length < 10) {
      return res.status(400).json({ error: 'Text must be at least 10 characters' });
    }

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an AI detection expert. Analyze the given text and determine how likely it is to be AI-generated.

Rate the text on these factors (0-100):
1. aiLikelihood: Overall probability the text is AI-generated
2. burstiness: Sentence length variety (low = robotic uniform lengths)
3. lexicalDiversity: Vocabulary richness (low = repetitive word choice)
4. contractionRate: Use of contractions like it's, don't (low = stiff/formal)
5. clicheCount: Number of AI buzzwords found (furthermore, utilize, leverage, paradigm, etc.)

Return ONLY a valid JSON object with these exact keys and nothing else:
{"aiLikelihood": number, "metrics": {"humanization": number, "burstiness": number, "lexicalDiversity": number, "contractionRate": number}, "wordCount": number, "sentenceCount": number, "clicheCount": number}`,
          },
          { role: 'user', content: text },
        ],
        temperature: 0.3,
        max_tokens: 500,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.CLIENT_URL || 'http://localhost:5173',
        },
      }
    );

    let aiAnalysis;
    try {
      const content = response.data.choices[0].message.content.trim();
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      aiAnalysis = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
    } catch (e) {
      aiAnalysis = null;
    }

    if (!aiAnalysis) {
      const analysis = analyzeText(text);
      return res.json(analysis);
    }

    res.json(aiAnalysis);
  } catch (error) {
    console.error('Detect error:', error.response?.data || error.message);
    const analysis = analyzeText(req.body.text);
    res.json(analysis);
  }
};
