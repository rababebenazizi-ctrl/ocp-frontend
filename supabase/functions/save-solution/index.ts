import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    // Initialize Supabase client with service role key for inserting
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Parse the webhook body
    const body = await req.json();
    console.log('Received webhook data:', body);

    // Extract the data from n8n webhook - flexible field mapping
    // Accept: text, solution, body, or pageContent
    const solutionText = body.text || body.solution || body.body || body.pageContent;
    const { timestamp, type } = body;

    if (!solutionText) {
      return new Response(
        JSON.stringify({
          error: 'Missing solution text. Please provide one of: text, solution, body, or pageContent',
          receivedFields: Object.keys(body)
        }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Insert the solution into the database
    const { data, error } = await supabase
      .from('webhook_solutions')
      .insert({
        text: solutionText,
        type: type || 'solution_user',
        source: 'n8n_webhook',
        raw_data: body,
        created_at: timestamp || new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to save solution', details: error.message }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    console.log('Solution saved successfully:', data);

    return new Response(
      JSON.stringify({
        message: 'Votre solution a été enregistrée avec succès dans le système OCP. Merci !',
        id: data.id,
        timestamp: data.created_at,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error processing webhook:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        details: error.message 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});