export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Handle CORS for form submissions
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Handle OPTIONS request for CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Handle API routes
    if (url.pathname === '/api/submit-lead' && request.method === 'POST') {
      try {
        const formData = await request.json();

        // Validate required fields
        if (!formData.name || !formData.phone) {
          return new Response(
            JSON.stringify({ success: false, error: 'Name and phone are required' }),
            {
              status: 400,
              headers: { 'Content-Type': 'application/json', ...corsHeaders },
            }
          );
        }

        // Insert lead into D1
        const result = await env.DB.prepare(
          'INSERT INTO leads (name, email, phone, service_type, message) VALUES (?, ?, ?, ?, ?)'
        )
          .bind(
            formData.name,
            formData.email || null,
            formData.phone,
            formData.service_type || null,
            formData.message || null
          )
          .run();

        return new Response(
          JSON.stringify({ success: true, id: result.meta.last_row_id }),
          {
            headers: { 'Content-Type': 'application/json', ...corsHeaders },
          }
        );
      } catch (error) {
        return new Response(
          JSON.stringify({ success: false, error: error.message }),
          {
            status: 500,
            headers: { 'Content-Type': 'application/json', ...corsHeaders },
          }
        );
      }
    }

    // API endpoint to retrieve leads (optional - for admin viewing)
    if (url.pathname === '/api/leads' && request.method === 'GET') {
      try {
        const { results } = await env.DB.prepare(
          'SELECT * FROM leads ORDER BY created_at DESC LIMIT 100'
        ).all();

        return new Response(
          JSON.stringify({ success: true, leads: results }),
          {
            headers: { 'Content-Type': 'application/json', ...corsHeaders },
          }
        );
      } catch (error) {
        return new Response(
          JSON.stringify({ success: false, error: error.message }),
          {
            status: 500,
            headers: { 'Content-Type': 'application/json', ...corsHeaders },
          }
        );
      }
    }

    // Serve static assets
    return env.ASSETS.fetch(request);
  },
};
