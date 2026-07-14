import { Resend } from "npm:resend";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {
    const { email, nombre, destino, hotel, total } = await req.json();

    console.log("EMAIL RECIBIDO:", email);

    const response = await resend.emails.send({
      ffrom: "Caribe Heritage <reservas@caribeheritage.com>",
      to: email,
      subject: "Confirmación de tu reserva",
      html: `
        <h2>Hola ${nombre}</h2>

        <p>Tu reserva fue realizada correctamente.</p>

        <p><strong>Destino:</strong> ${destino}</p>

        <p><strong>Hotel:</strong> ${hotel}</p>

        <p><strong>Total:</strong> ${total}</p>

        <br>

        <p>Gracias por confiar en Caribe Heritage.</p>
      `,
    });

    console.log("RESPUESTA RESEND:", JSON.stringify(response, null, 2));

    const { error } = response;

    if (error) {
      console.error("ERROR RESEND:", error);

      return new Response(JSON.stringify(error), {
        status: 400,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      });
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (err) {
    console.error("ERROR GENERAL:", err);

    return new Response(JSON.stringify(err), {
      status: 500,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });
  }
});