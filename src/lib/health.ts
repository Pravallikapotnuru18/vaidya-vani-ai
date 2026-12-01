import { z } from "zod";
import type { Tables } from "@/integrations/supabase/types";
import type { Language } from "@/lib/translations";

export const parameterFlagSchema = z.enum([
  "low",
  "normal",
  "high",
  "critical",
  "unclear",
]);

export const labParameterSchema = z.object({
  name: z.string().trim().min(1).max(100),
  value: z.number().nullable(),
  unit: z.string().max(40),
  reference_range: z.string().max(100),
  flag: parameterFlagSchema,
  explanation: z.string().max(600),
});

export const recommendationSchema = z.object({
  kind: z.enum(["nutrition", "lifestyle", "follow_up"]),
  text: z.string().trim().min(1).max(500),
  clinician_review: z.boolean(),
});

export const medicalAnalysisSchema = z.object({
  report_type: z.string().trim().min(1).max(120),
  report_date: z.string().nullable(),
  summary: z.string().trim().min(1).max(4000),
  parameters: z.array(labParameterSchema).max(80),
  recommendations: z.array(recommendationSchema).max(20),
  urgency: z.enum(["routine", "follow_up", "urgent", "uncertain"]),
  urgency_note: z.string().max(600),
  quality_score: z.number().int().min(0).max(100),
  reupload_recommended: z.boolean(),
});

export type MedicalAnalysis = z.infer<typeof medicalAnalysisSchema>;
export type LabParameter = z.infer<typeof labParameterSchema>;
export type Recommendation = z.infer<typeof recommendationSchema>;

export type HealthReport = MedicalAnalysis & {
  id: string;
  user_id: string;
  created_at: string;
};

export type HealthProfile = {
  id: string;
  display_name: string;
  age: number | null;
  conditions: string;
  allergies: string;
  preferred_language: Language;
  updated_at: string;
};

export function requiresUrgentClinician(urgency: MedicalAnalysis["urgency"]): boolean {
  return urgency === "urgent";
}

export function parseStoredReport(row: Tables<"medical_reports">): HealthReport | null {
  const analysis = medicalAnalysisSchema.safeParse({
    report_type: row.report_type,
    report_date: row.report_date,
    summary: row.summary,
    parameters: row.parameters,
    recommendations: row.recommendations,
    urgency: row.urgency,
    urgency_note: row.urgency_note,
    quality_score: row.quality_score,
    reupload_recommended: row.reupload_recommended,
  });

  if (!analysis.success) return null;

  return {
    ...analysis.data,
    id: row.id,
    user_id: row.user_id,
    created_at: row.created_at,
  };
}

export type TrendSource = Pick<HealthReport, "report_date" | "created_at" | "parameters">;

export function makeTrendPoints(
  reports: TrendSource[],
  parameterName: string,
  unit: string,
): Array<{ date: string; value: number }> {
  return reports
    .flatMap((report) => {
      const parameter = report.parameters.find(
        (item) => item.name === parameterName && item.unit === unit,
      );
      if (!parameter || parameter.value === null) return [];

      const date = report.report_date ?? report.created_at.slice(0, 10);
      if (Number.isNaN(Date.parse(date))) return [];
      return [{ date, value: parameter.value }];
    })
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
}