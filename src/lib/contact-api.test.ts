// @vitest-environment node
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createContactHandler } from "../../server/contact";

const smtp = vi.hoisted(() => ({
  createTransport: vi.fn(),
  sendMail: vi.fn(),
}));

vi.mock("node:dns/promises", () => ({
  lookup: async () => ({ address: "192.0.2.1", family: 4 }),
}));

vi.mock("nodemailer", () => ({
  default: { createTransport: smtp.createTransport },
}));

const owner = "owner@example.com";
const visitor = "visitor@example.com";
const valid = {
  name: "Portfolio Visitor",
  email: visitor,
  message: "A valid test message.",
};

let server: Server;
let baseUrl: string;
let env: Record<string, string>;

beforeEach(async () => {
  vi.resetAllMocks();
  smtp.createTransport.mockReturnValue({ sendMail: smtp.sendMail });
  env = { CONTACT_GMAIL_USER: owner, CONTACT_GMAIL_APP_PASSWORD: " mock password " };
  const handler = createContactHandler(env);
  server = createServer((request, response) => {
    if (request.url === "/parsed") Object.assign(request, { body: valid });
    void handler(request, response);
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  baseUrl = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
});

afterEach(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  vi.restoreAllMocks();
});

function post(body: string, path = "/", contentType = "application/json") {
  return fetch(baseUrl + path, {
    method: "POST",
    headers: { "Content-Type": contentType },
    body,
  });
}

describe("portfolio contact endpoint", () => {
  it("rejects incorrect methods and invalid payloads before opening SMTP", async () => {
    const response = await fetch(baseUrl);
    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("POST");
    expect((await post("not JSON")).status).toBe(400);
    expect((await post("{}", "/", "text/plain")).status).toBe(415);
    expect((await post(JSON.stringify({ ...valid, email: "bad" }))).status).toBe(400);
    expect((await post(JSON.stringify({ message: "a".repeat(17000) }))).status).toBe(413);
    expect(smtp.createTransport).not.toHaveBeenCalled();
  });

  it("returns a usable error when Gmail has no credentials", async () => {
    delete env.CONTACT_GMAIL_APP_PASSWORD;
    const response = await post(JSON.stringify(valid));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: expect.stringContaining("email link") });
    expect(smtp.createTransport).not.toHaveBeenCalled();
  });

  it("sends to the configured account and uses the visitor as Reply-To", async () => {
    smtp.sendMail.mockResolvedValue({ accepted: [owner] });
    const response = await post(JSON.stringify({ ...valid, to: "other@example.com" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(smtp.createTransport).toHaveBeenCalledWith(expect.objectContaining({
      host: "192.0.2.1",
      port: 587,
      tls: { servername: "smtp.gmail.com" },
      requireTLS: true,
      auth: { user: owner, pass: "mockpassword" },
    }));
    expect(smtp.sendMail).toHaveBeenCalledWith(expect.objectContaining({
      to: { address: owner, name: "" },
      replyTo: { address: visitor, name: "" },
      text: expect.stringContaining(valid.message),
    }));
  });

  it("accepts a Vercel-parsed body and reports rejected deliveries as errors", async () => {
    smtp.sendMail.mockResolvedValueOnce({ accepted: [] });
    smtp.sendMail.mockRejectedValueOnce(Object.assign(new Error("Provider rejected"), { code: "EAUTH" }));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await post("{}", "/parsed")).status).toBe(502);
    const response = await post(JSON.stringify(valid));
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: expect.stringContaining("email link") });
    expect(log).toHaveBeenCalledWith("Portfolio contact email delivery failed", "EAUTH");
  });
});