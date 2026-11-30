
import { withSupabase } from "@supabase/server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

export default {
  fetch: withSupabase({ auth: ["publishable"] }, async (req, ctx) => {
    if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
    }

    if (req.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    try {
      const contentLength = Number(
        req.headers.get("content-length") || 0
      );

      if (contentLength > 10_000) {
        return jsonResponse({ error: "Request too large" }, 413);
      }

      const body = await req.json();

      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return jsonResponse({ error: "Invalid request" }, 400);
      }

      const name =
        typeof body.name === "string" ? body.name.trim() : "";

      const email =
        typeof body.email === "string" ? body.email.trim() : "";

      const phone =
        typeof body.phone === "string" ? body.phone.trim() : "";

      const subject =
        typeof body.subject === "string" ? body.subject.trim() : "";

      const message =
        typeof body.message === "string" ? body.message.trim() : "";

      if (name.length < 2 || name.length > 100) {
        return jsonResponse({ error: "Invalid name" }, 400);
      }

      if (
        email.length < 5 ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        return jsonResponse({ error: "Invalid email" }, 400);
      }

      if (phone.length > 30) {
        return jsonResponse({ error: "Invalid phone number" }, 400);
      }

      if (subject.length > 200) {
        return jsonResponse({ error: "Invalid subject" }, 400);
      }

      if (message.length < 10 || message.length > 5000) {
        return jsonResponse({ error: "Invalid message" }, 400);
      }

      const { error } = await ctx.supabase
        .from("contacts")
        .insert({
          name,
          email,
          phone,
          subject,
          message,
        });

      if (error) {
        console.error("Contact insert error:", error.message);

        return jsonResponse(
          { error: "Unable to submit your enquiry" },
          500
        );
      }

      return jsonResponse(
        { message: "Enquiry submitted successfully" },
        201
      );
    } catch {
      return jsonResponse({ error: "Invalid request" }, 400);
    }
  }),
};
