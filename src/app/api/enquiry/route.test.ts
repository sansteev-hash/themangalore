import { beforeEach, describe, expect, it, vi } from "vitest";

const saveLead = vi.fn();
const sendEmail = vi.fn();
let emailConfigured = true;

vi.mock("@/lib/data/submissions", () => ({ saveLead }));
vi.mock("@/lib/email/resend", () => ({
  isEmailConfigured: () => emailConfigured,
  sendEmail,
}));
vi.mock("@/lib/forms/config", () => ({ isFormsEnabled: () => true }));
vi.mock("@/lib/forms/client-key", () => ({
  getClientKey: async () => `test-${Math.random()}`,
}));

const { POST } = await import("./route");

function enquiry() {
  const fd = new FormData();
  fd.set("name", "Asha Rao");
  fd.set("email", "asha@example.com");
  fd.set("phone", "+44 7700 900123");
  fd.set("company", "United Kingdom");
  fd.set("interest", "knee-replacement");
  fd.set("message", "Please send me a quote for a knee replacement.");
  fd.set("website", "");
  return new Request("http://localhost/api/enquiry", {
    method: "POST",
    body: fd,
  });
}

describe("POST /api/enquiry", () => {
  beforeEach(() => {
    saveLead.mockReset();
    sendEmail.mockReset();
    emailConfigured = true;
    process.env.LEAD_ALERT_TO = "hello@themangalore.in";
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("succeeds when the lead is saved and emailed", async () => {
    const res = await (await POST(enquiry())).json();
    expect(res.status).toBe("success");
    expect(saveLead).toHaveBeenCalledOnce();
    expect(sendEmail).toHaveBeenCalledOnce();
  });

  it("still succeeds by email when the database save fails", async () => {
    saveLead.mockRejectedValue(new Error("relation leads does not exist"));
    const res = await (await POST(enquiry())).json();
    expect(res.status).toBe("success");
    expect(sendEmail).toHaveBeenCalledOnce();
  });

  it("still succeeds when saved but email is not set up", async () => {
    emailConfigured = false;
    const res = await (await POST(enquiry())).json();
    expect(res.status).toBe("success");
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("fails when the lead can be neither saved nor emailed", async () => {
    saveLead.mockRejectedValue(new Error("Supabase is not configured"));
    sendEmail.mockRejectedValue(new Error("Resend 401"));
    const res = await (await POST(enquiry())).json();
    expect(res.status).toBe("error");
  });
});
