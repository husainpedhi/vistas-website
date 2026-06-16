import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ApplicationRequest {
  role: string;
  fullName: string;
  email: string;
  phone?: string;
  linkedIn?: string;
  gitPortfolio?: string;
  message: string;
  resumeBase64?: string;
  resumeName?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      role,
      fullName,
      email,
      phone,
      linkedIn,
      gitPortfolio,
      message,
      resumeBase64,
      resumeName,
    }: ApplicationRequest = await req.json();

    console.log(`Processing application from ${fullName} for ${role}`);

    // Build the email content
    const emailHtml = `
      <h1>New Job Application: ${role}</h1>
      <h2>Applicant Information</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Name</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${fullName}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Email</td>
          <td style="padding: 8px; border: 1px solid #ddd;"><a href="mailto:${email}">${email}</a></td>
        </tr>
        ${phone ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Phone</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${phone}</td>
        </tr>
        ` : ""}
        ${linkedIn ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">LinkedIn</td>
          <td style="padding: 8px; border: 1px solid #ddd;"><a href="${linkedIn}">${linkedIn}</a></td>
        </tr>
        ` : ""}
        ${gitPortfolio ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Git Portfolio</td>
          <td style="padding: 8px; border: 1px solid #ddd;"><a href="${gitPortfolio}">${gitPortfolio}</a></td>
        </tr>
        ` : ""}
      </table>
      
      <h2>Message from Applicant</h2>
      <div style="background: #f5f5f5; padding: 16px; border-radius: 8px; white-space: pre-wrap;">
        ${message}
      </div>
      
      ${resumeName ? `<p style="margin-top: 16px;"><strong>Resume attached:</strong> ${resumeName}</p>` : ""}
    `;

    // Prepare attachments if resume is provided
    const attachments = resumeBase64 && resumeName
      ? [
          {
            filename: resumeName,
            content: resumeBase64,
          },
        ]
      : [];

    // Send email using Resend API
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Vistas Careers <onboarding@resend.dev>",
        to: ["huspedhi@gmail.com"], // TODO: Change to vistaspartners@gmail.com after domain verification
        subject: `New Application: ${role} - ${fullName}`,
        html: emailHtml,
        attachments,
      }),
    });

    const emailResponse = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("Resend API error:", emailResponse);
      throw new Error(emailResponse.message || "Failed to send email");
    }

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-application function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
