import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { source, destination, interests, budget, duration, travelMode } = await req.json();
    
    console.log('Generating itinerary for:', { source, destination, interests, budget, duration, travelMode });

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    const systemPrompt = `You are an expert travel planner specializing in creating personalized, optimized itineraries. 
Generate a detailed day-by-day itinerary that balances sightseeing, dining, and local experiences. 
Include specific recommendations for activities, restaurants, and practical travel tips.
Format the response as a structured JSON object with the following format:
{
  "summary": "Brief overview of the trip",
  "days": [
    {
      "day": 1,
      "title": "Day title",
      "activities": [
        {
          "time": "09:00 AM",
          "activity": "Activity name",
          "description": "Detailed description",
          "location": "Location name",
          "coordinates": {"lat": 0, "lng": 0},
          "duration": "2 hours",
          "cost": "Budget estimate"
        }
      ]
    }
  ],
  "tips": ["Practical tips for the trip"],
  "estimatedCost": "Total estimated cost range"
}`;

    const userPrompt = `Create a ${duration}-day itinerary from ${source} to ${destination}.
Traveler interests: ${interests.join(', ')}
Budget: ${budget} (in INR - Indian Rupees)
Preferred travel mode: ${travelMode}

Include morning, afternoon, and evening activities for each day. Consider the traveler's interests and budget level when making recommendations.
All costs should be displayed in INR (₹). Include travel time and transport suggestions from ${source} to ${destination} on Day 1.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI API error:', response.status, errorText);
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const itineraryText = data.choices[0].message.content;
    
    // Try to parse as JSON, fallback to text if needed
    let itinerary;
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = itineraryText.match(/```json\n([\s\S]*?)\n```/);
      const jsonText = jsonMatch ? jsonMatch[1] : itineraryText;
      itinerary = JSON.parse(jsonText);
    } catch (e) {
      console.log('Failed to parse as JSON, using text format');
      itinerary = { text: itineraryText };
    }

    console.log('Successfully generated itinerary');

    return new Response(JSON.stringify({ itinerary }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error generating itinerary:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Failed to generate itinerary' 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
