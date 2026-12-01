import { z } from "zod";

const level = z.number().int().min(0).max(3);

/** POST /onboarding/form request shape (SRS 6.5.1, FR-A02/A05/A06). */
export const onboardingSchema = z.object({
  qualification: z.string().min(1),
  yearOfStudy: z.number().int().positive(),
  targetRole: z.string().min(1),
  languagesAndTools: z.array(z.string()).default([]),
  syllabusSubjects: z.array(z.string()).default([]),
  skillClaims: z
    .array(
      z.object({
        skillKey: z.string().min(1),
        claimedLevel: level,
      }),
    )
    .default([]),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
