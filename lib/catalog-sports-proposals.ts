import type { AppRecord, FactClaim } from "./catalog.ts";
import { isFactual, supportedFact, currentClaim } from "./catalog-facts.ts";

// Sport-specific program evidence, not a blanket label for strength or cardio.
export const sportsPerformanceResearch:Record<string,{source:string;statement:string}>={
  "volt-athletics":{source:"https://help.voltathletics.com/what-training-programs-are-available-on-volt",statement:"The official program guide explicitly offers sport-specific preparation across team and individual sports, including tactical and all-around athlete programs."},
  trainheroic:{source:"https://marketplace.trainheroic.com/workout-plan/program/boyle-program-1705528549",statement:"Mike Boyle's paid 12 Week Basketball Program explicitly targets sprinting, jumping and agility. This establishes sport-specific marketplace content; the program is separately purchased, not included in free logging."},
  "gir-iron":{source:"https://www.aegirlab.com/programs/",statement:"The official program library includes basketball, football, soccer, volleyball, wrestling and mountain-bike preparation alongside running and strength sports. Program quality and outcomes were not tested."},
  ladder:{source:"https://www.joinladder.com/help-center/teams",statement:"Selected paid teams explicitly target athletic performance: Varsity includes sprint mechanics, explosive work and plyometrics; Versa describes hybrid performance. This does not apply equally to every team."},
};
export function getSportsPerformanceProposal(saved:AppRecord):AppRecord|undefined {
  const update=sportsPerformanceResearch[saved.id];if(!update)return undefined;
  if(isFactual(saved)&&saved.goals.length&&!supportedFact(saved,"goals"))return undefined;
  if(saved.goals.includes("Sports performance"))return undefined;
  const proposed=structuredClone(saved);proposed.goals.push("Sports performance");
  const previous=currentClaim(saved,"goals");
  const claim:FactClaim={field:"goals",value:proposed.goals,status:"Officially documented",url:update.source,statement:update.statement,checkedAt:"2026-12-08",context:`Supplemental sport-specific source review; retained goals keep their previous scope. ${previous?`Prior goal check: ${previous.checkedAt}, ${previous.url}`:"Legacy goals not reverified."}`.slice(0,500)};
  proposed.factClaims=[...(saved.factClaims??[]).filter(c=>c.field!=="goals"),claim];return proposed;
}

export function requiresPaidSportsProgram(app:AppRecord):boolean {
  const research=sportsPerformanceResearch[app.id];
  return Boolean(app.id==="trainheroic" && research && app.goals.includes("Sports performance") &&
    supportedFact(app,"goals") && currentClaim(app,"goals")?.url===research.source);
}
