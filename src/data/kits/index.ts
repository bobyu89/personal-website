import type { Kit } from "./types";
import { firstTool } from "./first-tool";
import { beSeen } from "./be-seen";
import { aiTeam } from "./ai-team";

export type { Kit, KitStep, KitUnit } from "./types";
export const kits: Kit[] = [firstTool, beSeen, aiTeam];
