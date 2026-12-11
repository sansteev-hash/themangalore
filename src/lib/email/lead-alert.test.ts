import { describe, expect, it } from "vitest";
import { buildLeadAlert } from "./lead-alert";

const lead = {
  name: "Asha Rao",
  email: "asha@example.com",
  phone: undefined,
  company: "Example Pvt Ltd",
  interest: "ai-agents",
  message: "We'd like an AI agent.\nPlease call me.",
};

describe("buildLeadAlert", () => {
  it("includes the enquiry details in a readable plain-text email", () => {
    const { subject, text } = buildLeadAlert(lead, "AI Agents");
    expect(subject).toBe("New Tideveda enquiry: AI Agents — Asha Rao");
    expect(text).toContain("Email:    asha@example.com");
    expect(text).toContain("Phone:    —");
    expect(text).toContain("We'd like an AI agent.\nPlease call me.");
  });

  it("strips line breaks from the subject so visitor text can't add headers", () => {
    const { subject } = buildLeadAlert(
      { ...lead, name: "Asha\r\nBcc: victim@example.com" },
      "AI Agents",
    );
    expect(subject).not.toMatch(/[\r\n]/);
  });

  it("puts the landing page's lead score at the start of the subject", () => {
    const { subject } = buildLeadAlert(
      {
        ...lead,
        message: "LEAD SCORE: HOT (9/11)\nTreatment: Knee replacement",
      },
      "Knee replacement",
    );
    expect(subject).toBe(
      "[HOT] New Tideveda enquiry: Knee replacement — Asha Rao",
    );
  });

  it("ignores a score that isn't at the start of the message", () => {
    const { subject } = buildLeadAlert(
      { ...lead, message: "Hello\nLEAD SCORE: HOT" },
      "Knee replacement",
    );
    expect(subject.startsWith("New Tideveda enquiry")).toBe(true);
  });

  it("keeps the subject to a reasonable length", () => {
    const { subject } = buildLeadAlert(
      { ...lead, name: "A".repeat(100) },
      "AI Agents",
    );
    expect(subject.length).toBeLessThanOrEqual(150);
  });
});
