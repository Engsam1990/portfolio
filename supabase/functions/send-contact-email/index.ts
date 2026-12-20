import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://samuelmuthui.top",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Simple in-memory rate limiting (per function instance)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function checkRateLimit(email: string): { allowed: boolean; remainingSeconds: number } {
  const now = Date.now();
  const key = email.toLowerCase();
  const record = rateLimitMap.get(key);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remainingSeconds: 0 };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    const remainingSeconds = Math.ceil((record.resetTime - now) / 1000);
    return { allowed: false, remainingSeconds };
  }

  record.count++;
  return { allowed: true, remainingSeconds: 0 };
}

// Validation schemas
function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 255;
}

function validateName(name: string): boolean {
  const nameRegex = /^[a-zA-Z\s'-]+$/;
  return nameRegex.test(name) && name.length >= 1 && name.length <= 100;
}

function validateSubject(subject: string): boolean {
  return subject.trim().length >= 1 && subject.length <= 200;
}

function validateMessage(message: string): boolean {
  return message.trim().length >= 10 && message.length <= 2000;
}

// Sanitize HTML to prevent XSS
function sanitizeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/\n/g, '<br>');
}

interface ContactEmailRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { name, email, subject, message } = body as ContactEmailRequest;

    // Validate all inputs
    const errors: string[] = [];

    if (!name || !validateName(name.trim())) {
      errors.push("Invalid name. Use only letters, spaces, hyphens, and apostrophes (max 100 chars).");
    }

    if (!email || !validateEmail(email.trim())) {
      errors.push("Invalid email address.");
    }

    if (!subject || !validateSubject(subject)) {
      errors.push("Subject is required (max 200 chars).");
    }

    if (!message || !validateMessage(message)) {
      errors.push("Message must be between 10 and 2000 characters.");
    }

    if (errors.length > 0) {
      return new Response(
        JSON.stringify({ error: errors.join(" ") }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Check rate limit
    const rateCheck = checkRateLimit(email.trim());
    if (!rateCheck.allowed) {
      return new Response(
        JSON.stringify({ 
          error: `Too many submissions. Please wait ${Math.ceil(rateCheck.remainingSeconds / 60)} minutes.` 
        }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Sanitize inputs for email content
    const safeName = sanitizeHtml(name.trim());
    const emailAddress = email.trim();
    const safeEmail = sanitizeHtml(emailAddress);
    const safeMailtoHref = sanitizeHtml(`mailto:${emailAddress}`);
    const safeSubject = sanitizeHtml(subject.trim());
    const safeMessage = sanitizeHtml(message.trim());

    // Send notification email to portfolio owner
    const notificationResponse = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["info@samuelmuthui.top"],
      subject: `New Contact: ${subject.trim().substring(0, 100)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8B5CF6;">New Contact Form Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="${safeMailtoHref}">${safeEmail}</a></p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
          </div>
          <div style="background: #fff; border-left: 4px solid #8B5CF6; padding: 15px; margin: 20px 0;">
            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          </div>
          <p style="color: #666; font-size: 12px;">
            Sent from your portfolio contact form
          </p>
        </div>
      `,
    });

    console.log("Notification email sent:", notificationResponse);

    // Send confirmation email to the sender
    const confirmationResponse = await resend.emails.send({
      from: "Samuel Mwaniki Muthui <onboarding@resend.dev>",
      to: [emailAddress],
      subject: "Thanks for reaching out! ✉️",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8B5CF6;">Hi ${safeName}!</h2>
          <p>Thank you for getting in touch. I've received your message and will get back to you within 24 hours.</p>
          
          <div style="background: #f9fafb; border-left: 4px solid #8B5CF6; padding: 15px; margin: 20px 0;">
            <p style="margin: 0; color: #666;"><strong>Your message:</strong></p>
            <p style="margin: 10px 0 0 0;">${safeMessage}</p>
          </div>
          
          <p>In the meantime, feel free to:</p>
          <ul>
            <li>Check out my <a href="https://samuelmuthui.top" style="color: #8B5CF6;">portfolio</a></li>
            <li>Connect on <a href="https://linkedin.com/in/samuelmuthui" style="color: #8B5CF6;">LinkedIn</a></li>
            <li>Message me on <a href="https://wa.me/254704617912" style="color: #8B5CF6;">WhatsApp</a></li>
          </ul>
          
          <p>Best regards,<br><strong>Samuel Mwaniki Muthui</strong><br>Full Stack Developer</p>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
          <p style="color: #999; font-size: 12px;">
            This is an automated confirmation. Please do not reply to this email.
          </p>
        </div>
      `,
    });

    console.log("Confirmation email sent:", confirmationResponse);

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Email sent successfully. Check your inbox for confirmation."
      }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: "Failed to send email. Please try again later." }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
