import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { glassProducts } from '@/data/products';

function ruleBasedMatch(query: string) {
  const q = query.toLowerCase();

  let glassType = 'Float';
  let thickness = '6mm';
  let process = 'Standard';
  let reasoning = '';

  if (q.includes('shower') || q.includes('bathroom') || q.includes('enclosure')) {
    glassType = 'Tempered';
    thickness = '8mm';
    process = 'Tempered';
    reasoning = 'Tempered glass is mandatory for shower enclosures per IS 2553 safety standards. 8mm thickness provides adequate strength for frameless configurations.';
  } else if (q.includes('skylight') || q.includes('overhead') || q.includes('canopy') || q.includes('roof')) {
    glassType = 'Laminated';
    thickness = '10mm';
    process = 'Tempered+Laminated';
    reasoning = 'Overhead glazing requires laminated glass (or tempered+laminated) per building safety codes. The laminated construction ensures the glass holds together if broken, preventing falling shards.';
  } else if (q.includes('facade') || q.includes('curtain wall') || q.includes('building') || q.includes('commercial') || q.includes('high-rise')) {
    glassType = 'Low-E';
    thickness = '8mm';
    process = 'Tempered';
    reasoning = 'Low-E glass is recommended for commercial facades to maximize energy efficiency. The low-emissivity coating reflects heat while allowing natural light, reducing HVAC costs significantly.';
  } else if (q.includes('sound') || q.includes('noise') || q.includes('acoustic') || q.includes('highway') || q.includes('airport')) {
    glassType = 'Laminated';
    thickness = '10mm';
    process = 'Laminated';
    reasoning = 'Laminated glass with acoustic PVB interlayer provides superior sound insulation (STC 38+). The 10mm thickness with double-layered construction effectively dampens noise from highways and urban environments.';
  } else if (q.includes('privacy') || q.includes('partition') || q.includes('office') || q.includes('conference')) {
    glassType = 'Frosted';
    thickness = '6mm';
    process = 'Standard';
    reasoning = 'Frosted glass provides excellent privacy while allowing diffused natural light. Acid-etched finish is fingerprint-resistant, making it ideal for office partitions and conference rooms.';
  } else if (q.includes('railing') || q.includes('balcony') || q.includes('balustrade') || q.includes('staircase')) {
    glassType = 'Tempered';
    thickness = '12mm';
    process = 'Tempered';
    reasoning = 'Railing applications require tempered safety glass with minimum 12mm thickness per structural glazing codes. Tempered glass is 4-5x stronger than float and breaks safely into granular pieces.';
  } else if (q.includes('energy') || q.includes('insulation') || q.includes('thermal') || q.includes('heat') || q.includes('solar')) {
    glassType = 'Low-E';
    thickness = '6mm';
    process = 'Standard';
    reasoning = 'Low-E (low emissivity) glass is the optimal choice for energy efficiency. Its metallic oxide coating reflects infrared heat while transmitting visible light, significantly reducing cooling costs.';
  } else if (q.includes('tint') || q.includes('sun') || q.includes('glare') || q.includes('color')) {
    glassType = 'Tinted';
    thickness = '6mm';
    process = 'Standard';
    reasoning = 'Tinted glass provides effective solar control and reduces glare. Body-tinted glass absorbs solar energy, reducing heat gain by up to 50% while adding aesthetic appeal to the facade.';
  } else if (q.includes('security') || q.includes('bank') || q.includes('showroom') || q.includes('forced entry')) {
    glassType = 'Tempered';
    thickness = '8mm';
    process = 'Tempered+Laminated';
    reasoning = 'Security glazing requires tempered+laminated construction. The tempered layers provide impact resistance, while the PVB interlayer prevents penetration and holds the glass together upon breakage.';
  } else {
    glassType = 'Float';
    thickness = '6mm';
    process = 'Standard';
    reasoning = 'Standard float glass is a versatile choice for general-purpose glazing. It offers good optical clarity and can be further processed (tempered, laminated) based on specific requirements.';
  }

  const matchedProducts = glassProducts
    .filter((p) => p.type === glassType)
    .slice(0, 3)
    .map((p) => ({ name: p.name, id: p.id, price: p.basePrice }));

  return {
    glassType,
    thickness,
    process,
    reasoning,
    matchedProducts,
  };
}

export async function POST(request: Request) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (apiKey && apiKey !== 'your_openai_api_key_here') {
      try {
        const openai = new OpenAI({ apiKey });

        const systemPrompt = `You are an expert glass industry consultant for the Indian B2B glass market.
Given a user's requirement, recommend the most suitable glass product.

Available glass types: Float, Tempered, Laminated, Tinted, Low-E, Frosted
Available thicknesses: 3mm, 4mm, 5mm, 6mm, 8mm, 10mm, 12mm
Available processes: Standard, Tempered, Laminated, Tempered+Laminated

Respond with ONLY valid JSON in this exact format:
{
  "glassType": "one of the types above",
  "thickness": "e.g., 8mm",
  "process": "one of the processes above",
  "reasoning": "2-3 sentences explaining why this combination is ideal for the requirement, using glass industry terminology"
}`;

        const completion = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: query },
          ],
          temperature: 0.7,
          max_tokens: 300,
        });

        const content = completion.choices[0]?.message?.content;
        if (content) {
          const parsed = JSON.parse(content);

          const matchedProducts = glassProducts
            .filter((p) => p.type === parsed.glassType)
            .slice(0, 3)
            .map((p) => ({ name: p.name, id: p.id, price: p.basePrice }));

          return NextResponse.json({
            ...parsed,
            matchedProducts,
          });
        }
      } catch (aiError) {
        console.error('OpenAI API error, falling back to rule-based:', aiError);
      }
    }

    const result = ruleBasedMatch(query);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Match API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
