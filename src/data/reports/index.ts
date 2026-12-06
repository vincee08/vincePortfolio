import { almiraprints } from "./almiraprints";
import { aquacare } from "./aquacare";
import { coffeePos } from "./coffee-pos";
import { hospitalManagement } from "./hospital-management";
import { instituteAwards } from "./institute-awards";
import { kwentongInteraktibo } from "./kwentong-interaktibo";
import { smartAttendance } from "./smart-attendance";
import type { ProjectReport } from "./types";

export const reports = {
  aquacare,
  almiraprints,
  "institute-awards": instituteAwards,
  "kwentong-interaktibo": kwentongInteraktibo,
  "facial-attendance": smartAttendance,
  "coffee-pos": coffeePos,
  "hospital-management": hospitalManagement,
} satisfies Record<string, ProjectReport>;

export type ProjectId = keyof typeof reports;
