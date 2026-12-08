import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {factualFixture} from "./fixtures/factual-profile.ts";
import {factValue,factClaimsSchema,supportedFact} from "../lib/catalog-facts.ts";
import {getCatalogEntryProposal} from "../lib/catalog-maintenance-proposals.ts";
import {getSportsPerformanceProposal} from "../lib/catalog-sports-proposals.ts";
import {exclusionReasons,matchedGoals} from "../lib/matching.ts";
import {apps} from "../lib/catalog.ts";
import {finderGoalOptions,normalizeFinderAnswers} from "../lib/finder-questions.ts";
import {developerUserGoalsSchema} from "../lib/developer-offers.ts";

function claim(app,field){app.factClaims=[...(app.factClaims??[]).filter(c=>c.field!==field),{field,value:factValue(app,field),status:"Officially documented",statement:"Synthetic fixture evidence.",url:"https://example.com/",checkedAt:"2026-12-08",context:"Synthetic test only."}];}

test("Aldo has evidence-bound pricing, free logging and unknown free adaptation",()=>{
 const saved=factualFixture();saved.id="aldo-coach";const before=structuredClone(saved);
 const proposal=getCatalogEntryProposal(saved);
 assert.deepEqual(saved,before);assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
 assert.equal(proposal.monthlyPrice,4.99);assert.equal(proposal.hasUsableFreeTier,true);
 assert.equal(proposal.freeTierCapabilities.completeProgram,false);
 assert.equal(proposal.freeTierCapabilities.adaptiveProgramming,null);
 assert.equal(supportedFact(proposal,"freeTierCapabilities.adaptiveProgramming"),false);
 assert.ok(exclusionReasons(proposal,{budget:"Free only",planning:"Adjust the workout based on my recent training"}).some(x=>/Free access/.test(x)));
 proposal.deliversCompleteProgram=true;claim(proposal,"deliversCompleteProgram");
 assert.ok(exclusionReasons(proposal,{budget:"Up to $5 monthly",planning:"Show me the next workout, with no decisions needed"}).some(x=>/more than/.test(x)));
 assert.deepEqual(exclusionReasons(proposal,{budget:"Up to $20 monthly",planning:"Show me the next workout, with no decisions needed"}),[]);
});

test("corrected StrongLifts access and SmartGym free boundaries remain selectable proposals",()=>{
 const strongSaved=apps.find(a=>a.id==="stronglifts"),before=structuredClone(strongSaved),strong=getCatalogEntryProposal(strongSaved);
 assert.deepEqual(strongSaved,before);assert.equal(strong.hasUsableFreeTier,false);assert.equal(strong.monthlyPrice,11.99);
 assert.ok(exclusionReasons(strong,{budget:"Free only"}).length);
 const smart=getCatalogEntryProposal(apps.find(a=>a.id==="smartgym"));
 assert.equal(smart.hasUsableFreeTier,true);assert.equal(smart.freeTierCapabilities.adaptiveProgramming,false);
 assert.ok(exclusionReasons(smart,{budget:"Free only",planning:"Adjust the workout based on my recent training"}).length);
});

test("Sports performance is shared and paid marketplace goals cannot satisfy Free only",()=>{
 assert.ok(finderGoalOptions.includes("Sports performance"));
 assert.equal(developerUserGoalsSchema.safeParse(["Sports performance"]).success,true);
 assert.equal(normalizeFinderAnswers({goal:"Sports performance|General fitness"}).goal,"Sports performance|General fitness");
 const train=getCatalogEntryProposal(apps.find(a=>a.id==="trainheroic"));
 assert.deepEqual(matchedGoals(train,"Sports performance"),["Sports performance"]);
 assert.ok(exclusionReasons(train,{budget:"Free only",goal:"Cardio"}).some(x=>/cardio training/.test(x)));
 assert.ok(exclusionReasons(train,{budget:"Free only",goal:"Sports performance"}).some(x=>/sport-specific/.test(x)));
 assert.equal(exclusionReasons(train,{goal:"Sports performance"}).length,0);
 assert.equal(getSportsPerformanceProposal(apps.find(a=>a.id==="hevy")),undefined);
 assert.ok(readFileSync("components/factual-profile-content.tsx","utf8").includes("Unlisted capabilities and limitations remain unconfirmed"));
});
