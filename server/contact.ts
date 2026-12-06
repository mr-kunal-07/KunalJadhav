import { lookup } from "node:dns/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import nodemailer from "nodemailer";
import { CONTACT_FIELDS, validateContact, type ContactValues } from "../src/lib/contact-fields.js";

type ContactRequest = IncomingMessage & { body?: unknown };
type ContactEnvironment = Record<string, string | undefined>;

const MAX_BODY_BYTES = 16 * 1024;

function respond(response: ServerResponse, status: number, body: object) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

class RequestTooLarge extends Error {}

async function readBody(request: ContactRequest): Promise<unknown> {
  if (Number(request.headers["content-length"]) > MAX_BODY_BYTES) {
    throw new RequestTooLarge();
  }
  // Vercel parses JSON automatically. Vite hands the same handler a Node stream.
  if (request.body !== undefined) return request.body;

  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    const buffer: Buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    bytes += buffer.length;
    if (bytes > MAX_BODY_BYTES) {
      request.resume();
      throw new RequestTooLarge();
    }
    chunks.push(buffer);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function createContactHandler(env: ContactEnvironment) {
  return async function contactHandler(request: ContactRequest, response: ServerResponse) {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      respond(response, 405, { error: "Use POST to send a message." });
      return;
    }
    if (request.headers["content-type"]?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
      respond(response, 415, { error: "Send the contact form as JSON." });
      return;
    }

    let body: unknown;
    try {
      body = await readBody(request);
    } catch (error) {
      if (error instanceof RequestTooLarge) {
        respond(response, 413, { error: "The contact request is too large." });
      } else {
        respond(response, 400, { error: "The contact request could not be read." });
      }
      return;
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      respond(response, 400, { error: "Enter your name, email and message." });
      return;
    }

    const fields = body as Record<string, unknown>;
    const values: ContactValues = { name: "", email: "", message: "" };
    for (const field of CONTACT_FIELDS) {
      const raw = fields[field];
      values[field] = typeof raw === "string" ? raw.trim() : "";
      const error = validateContact(field, values[field]);
      if (error) {
        respond(response, 400, { error });
        return;
      }
    }

    const user = env.CONTACT_GMAIL_USER?.trim();
    const pass = env.CONTACT_GMAIL_APP_PASSWORD?.replace(/\s/g, "");
    if (!user || !pass) {
      respond(response, 503, { error: "The contact form is unavailable right now. Please use the email link." });
      return;
    }
    try {
      const smtpHost = "smtp.gmail.com";
      const { address } = await lookup(smtpHost, { family: 4 });
      const mailer = nodemailer.createTransport({
        host: address,
        port: 587,
        secure: false,
        requireTLS: true,
        tls: { servername: smtpHost },
        auth: { user, pass },
        connectionTimeout: 8000,
        greetingTimeout: 5000,
        socketTimeout: 10000,
      });
      const result = await mailer.sendMail({
        from: { name: "Portfolio contact form", address: user },
        to: { name: "", address: user },
        replyTo: { name: "", address: values.email },
        subject: "New message from your portfolio",
        text: ["Name: " + values.name, "Email: " + values.email, "", values.message].join("\n"),
      });
      if (result.accepted.length === 0) {
        respond(response, 502, { error: "The message could not be sent. Please use the email link." });
        return;
      }
      respond(response, 200, { success: true });
    } catch (error) {
      const code = error instanceof Error && "code" in error ? error.code : undefined;
      console.error("Portfolio contact email delivery failed", code ?? "SMTP_ERROR");
      respond(response, 502, { error: "The message could not be sent. Please use the email link." });
    }
  };
}