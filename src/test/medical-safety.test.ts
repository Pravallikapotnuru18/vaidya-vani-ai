import { describe, expect, it } from "vitest";
import { requiresUrgentClinician } from "@/lib/health";

describe("medical urgency guidance", () => {
  it("asks the user to seek urgent clinician care when a report is marked urgent", () => {
    expect(requiresUrgentClinician("urgent")).toBe(true);
  });

  it("does not label routine follow-up as urgent", () => {
    expect(requiresUrgentClinician("follow_up")).toBe(false);
  });
});