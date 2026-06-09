import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { contactMessages } from "../../db/schema.js";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, companyName, interestedIn, message } = body;

  if (!name || !email || !message) {
    return Response.json({ error: "Name, email, and message are required" }, { status: 400 });
  }

  try {
    await db.insert(contactMessages).values({
      name,
      email,
      companyName: companyName || null,
      interestedIn: interestedIn || null,
      message,
    });

    return Response.json({ message: "Message received successfully" });
  } catch (err) {
    console.error("Contact form error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/contact",
  method: "POST",
};
