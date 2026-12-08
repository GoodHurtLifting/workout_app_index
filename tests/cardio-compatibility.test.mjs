import test from "node:test";
import assert from "node:assert/strict";
import { apps } from "../lib/catalog.ts";
import { factValue, factClaimsSchema, publicCatalogRecord } from "../lib/catalog-facts.ts";
import { getCardioResearchProposal,cardioResearchUpdates } from "../lib/cardio-research-proposals.ts";
import { getCatalogEntryProposal } from "../lib/catalog-maintenance-proposals.ts";
import { applyCatalogProposal } from "../lib/catalog-proposals.ts";
import { fitScore,exclusionReasons,matchedAdjacentFeatures,matchedGoals } from "../lib/matching.ts";
import { factualFixture } from "./fixtures/factual-profile.ts";

function source(record,field){
 record.factClaims=[...record.factClaims.filter(c=>c.field!==field),{field,value:factValue(record,field),status:"Officially documented",statement:"Synthetic saved support for this value.",checkedAt:"2026-11-24",url:"https://example.com/evidence",context:"Synthetic fixture only."}];
}
test("cardio proposals are additive, evidence-bound and separate from saved publication state",()=>{
 const saved=factualFixture();saved.id="runpaceplan";saved.goals=["General fitness","Stay consistent"];
 saved.supportedTrainingEnvironments=["Outdoor running","Treadmill"];source(saved,"goals");source(saved,"supportedTrainingEnvironments");
 const before=structuredClone(saved),proposal=getCatalogEntryProposal(saved);
 assert.deepEqual(saved,before);
 assert.deepEqual(proposal.goals,[...saved.goals,"Cardio"]);
 assert.equal(proposal.researchStatus,saved.researchStatus);
 assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
 assert.equal(fitScore(saved,{goal:"Cardio"}),fitScore(saved,{}));
 assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
 assert.deepEqual(exclusionReasons(proposal,{equipment:"Outdoors"}),[]);
 assert.deepEqual(exclusionReasons(proposal,{equipment:"Cardio machines"}),[]);
 const partiallyAccepted=applyCatalogProposal(saved,proposal,["goals"]);
 assert.equal(fitScore(partiallyAccepted,{goal:"Cardio"}),fitScore(partiallyAccepted,{}));
});
test("a supplemental cardio proposal cannot verify unsupported retained goals",()=>{
 const saved=factualFixture();saved.id="kinoku";saved.goals=["Unverified owner goal"];
 const proposal=getCardioResearchProposal(saved);
 assert.deepEqual(proposal.goals,saved.goals);
 assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{}));
});
test("partial goal matches expose only the supported selected goals",()=>{
 const app={...apps[0],goals:["Muscle building"]};
 assert.deepEqual(matchedGoals(app,"Build muscle|Cardio"),["Build muscle"]);
 const factual=factualFixture();factual.goals=["Cardio"];
 assert.deepEqual(matchedGoals(factual,"Cardio"),[]);
});
test("cardio and wearable proposals retain platform, paid access and recording distinctions",()=>{
 const apple=getCardioResearchProposal(apps.find(a=>a.id==="apple-fitness-plus"));
 assert.deepEqual(matchedAdjacentFeatures(apple,{goal:"Cardio",extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),[]);
 assert.deepEqual(matchedAdjacentFeatures(apple,{goal:"Cardio",extras:"Wearable integration",platform:"Android"}),[]);
 assert.deepEqual(matchedAdjacentFeatures(apple,{goal:"Cardio",extras:"Wearable integration",platform:"iPhone"}),["Wearable integration"]);
 assert.match(cardioResearchUpdates.runpaceplan.wearable.summary,/not a dedicated watch app/);
 assert.match(cardioResearchUpdates.kinoku.wearable.summary,/until then the run remains on the watch/);
 assert.deepEqual(cardioResearchUpdates["active-quests"].goalsToAdd,["Cardio"]);
 assert.equal(cardioResearchUpdates["active-quests"].wearable.status,"Not available");
});

test("second cohort gets cardio-purpose matches without requiring wearable support",()=>{
 for(const id of ["ifit","les-mills-plus","bodi","nike-training-club","freeletics"]){
  const saved=apps.find(app=>app.id===id),before=structuredClone(saved);
  const proposal=getCatalogEntryProposal(saved);
  assert.deepEqual(saved,before);
  assert.ok(saved.goals.every(goal=>proposal.goals.includes(goal)));
  assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
 }
 const lesMills=getCardioResearchProposal(apps.find(app=>app.id==="les-mills-plus"));
 assert.deepEqual(exclusionReasons(lesMills,{equipment:"Cardio machines"}),[]);
 assert.deepEqual(matchedAdjacentFeatures(lesMills,{goal:"Cardio",extras:"Wearable integration"}),[]);
 const nike=getCardioResearchProposal(apps.find(app=>app.id==="nike-training-club"));
 assert.deepEqual(matchedAdjacentFeatures(nike,{goal:"Cardio",extras:"Wearable integration",platform:"Android"}),[]);
 const freeletics=getCardioResearchProposal(apps.find(app=>app.id==="freeletics"));
 assert.equal(fitScore(freeletics,{goal:"Fat burn"}),fitScore(freeletics,{})+14);
 assert.deepEqual(matchedAdjacentFeatures(freeletics,{goal:"Cardio",extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),[]);
});

test("third cohort matches cardio purpose while preserving wearable access limits",()=>{
 for(const id of ["sweat","centr","alo-wellness-club","shred","sworkit"]){
  const saved=apps.find(app=>app.id===id),before=structuredClone(saved);
  const proposal=getCatalogEntryProposal(saved);
  assert.deepEqual(saved,before);
  assert.ok(saved.goals.every(goal=>proposal.goals.includes(goal)));
  assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
  assert.deepEqual(proposal.supportedTrainingEnvironments,saved.supportedTrainingEnvironments);
  assert.deepEqual(matchedAdjacentFeatures(proposal,{extras:"Wearable integration",platform:"Android"}),id==="sworkit"?["Wearable integration"]:[]);
 }
 for(const id of ["sweat","centr","shred"]){
  const proposal=getCardioResearchProposal(apps.find(app=>app.id===id));
  assert.deepEqual(matchedAdjacentFeatures(proposal,{extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),[]);
 }
 const alo=getCardioResearchProposal(apps.find(app=>app.id==="alo-wellness-club"));
 assert.deepEqual(matchedAdjacentFeatures(alo,{extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),["Wearable integration"]);
 for(const id of ["shred","sworkit"]){
  const proposal=getCardioResearchProposal(apps.find(app=>app.id===id));
  assert.equal(fitScore(proposal,{goal:"Fat burn"}),fitScore(proposal,{})+14);
 }
});

test("fourth cohort separates cardio logging, program content and health-platform sync",()=>{
 for(const id of ["hevy","boostcamp","fitbod","strong","caliber"]){
  const saved=apps.find(app=>app.id===id),before=structuredClone(saved);
  const proposal=getCatalogEntryProposal(saved);
  assert.deepEqual(saved,before);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
  assert.deepEqual(proposal.supportedTrainingEnvironments,saved.supportedTrainingEnvironments);
  if(id==="hevy"||id==="strong"){
   assert.deepEqual(proposal.goals,saved.goals);
   assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{}));
  }else{
   assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
  }
 }
 const boostcamp=getCardioResearchProposal(apps.find(app=>app.id==="boostcamp"));
 assert.deepEqual(matchedAdjacentFeatures(boostcamp,{extras:"Wearable integration",platform:"Android",budget:"Free only"}),["Wearable integration"]);
 const fitbod=getCardioResearchProposal(apps.find(app=>app.id==="fitbod"));
 assert.deepEqual(matchedAdjacentFeatures(fitbod,{extras:"Wearable integration",platform:"Android",budget:"Free only"}),[]);
 const caliber=getCardioResearchProposal(apps.find(app=>app.id==="caliber"));
 assert.deepEqual(matchedAdjacentFeatures(caliber,{extras:"Wearable integration",platform:"Android"}),[]);
 assert.deepEqual(matchedAdjacentFeatures(caliber,{extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),["Wearable integration"]);
});

test("fifth cohort preserves goals for loggers and respects current watch scope",()=>{
 for(const id of ["lift-league","jefit","strengthlog","stronglifts","alpha-progression"]){
  const saved=apps.find(app=>app.id===id),before=structuredClone(saved);
  const proposal=getCatalogEntryProposal(saved);
  assert.deepEqual(saved,before);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
  if(id!=="jefit"){
   assert.deepEqual(proposal.goals,saved.goals);
   assert.deepEqual(proposal.supportedTrainingEnvironments,saved.supportedTrainingEnvironments);
   assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{}));
  }else{
   assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
   assert.deepEqual(exclusionReasons(proposal,{equipment:"Cardio machines"}),[]);
  }
 }
 const strengthlog=getCardioResearchProposal(apps.find(app=>app.id==="strengthlog"));
 assert.deepEqual(matchedAdjacentFeatures(strengthlog,{extras:"Wearable integration",platform:"Android",budget:"Free only"}),["Wearable integration"]);
 const strongliftsSaved=apps.find(app=>app.id==="stronglifts"),stronglifts=getCardioResearchProposal(strongliftsSaved);
 assert.equal(stronglifts.hasUsableFreeTier,strongliftsSaved.hasUsableFreeTier);
 assert.deepEqual(matchedAdjacentFeatures(stronglifts,{extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),[]);
 assert.deepEqual(matchedAdjacentFeatures(stronglifts,{extras:"Wearable integration",platform:"Android"}),[]);
 const liftLeague=getCardioResearchProposal(apps.find(app=>app.id==="lift-league"));
 assert.deepEqual(matchedAdjacentFeatures(liftLeague,{extras:"Wearable integration",platform:"Android"}),[]);
});

test("sixth cohort distinguishes paid cardio programs, manual logs and nutrition imports",()=>{
 for(const id of ["fitnotes","rp-hypertrophy","ladder","juggernaut-ai","trainheroic"]){
  const saved=apps.find(app=>app.id===id),before=structuredClone(saved);
  const proposal=getCatalogEntryProposal(saved);
  assert.deepEqual(saved,before);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
  if(id==="ladder"||id==="trainheroic"){
   assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
   assert.deepEqual(exclusionReasons(proposal,{equipment:"Cardio machines"}),[]);
  }else{
   assert.deepEqual(proposal.goals,saved.goals);
   assert.deepEqual(proposal.supportedTrainingEnvironments,saved.supportedTrainingEnvironments);
   assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{}));
  }
  if(id!=="ladder")assert.deepEqual(matchedAdjacentFeatures(proposal,{extras:"Wearable integration"}),[]);
 }
 const ladder=getCardioResearchProposal(apps.find(app=>app.id==="ladder"));
 assert.deepEqual(matchedAdjacentFeatures(ladder,{extras:"Wearable integration",platform:"iPhone"}),["Wearable integration"]);
 assert.deepEqual(matchedAdjacentFeatures(ladder,{extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),[]);
 assert.deepEqual(matchedAdjacentFeatures(ladder,{extras:"Wearable integration",platform:"Android"}),[]);
 const trainheroic=getCardioResearchProposal(apps.find(app=>app.id==="trainheroic"));
 assert.equal(trainheroic.hasUsableFreeTier,apps.find(app=>app.id==="trainheroic").hasUsableFreeTier);
 assert.equal(trainheroic.adjacentFeatureEvidence.features.Cardio.requiresPaid,true);
});

test("seventh cohort retains product-transition uncertainty and scopes cardio/watch evidence",()=>{
 for(const id of ["future","gravl","smartgym","evolve","volt-athletics"]){
  const saved=apps.find(app=>app.id===id),before=structuredClone(saved);
  const proposal=getCatalogEntryProposal(saved);
  assert.deepEqual(saved,before);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
  assert.equal(proposal.hasUsableFreeTier,saved.hasUsableFreeTier);
  if(id==="future"||id==="evolve"){
   assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{}));
  }else assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
  if(id!=="volt-athletics")assert.deepEqual(proposal.supportedTrainingEnvironments,saved.supportedTrainingEnvironments);
 }
 const future=getCardioResearchProposal(apps.find(app=>app.id==="future"));
 assert.deepEqual(future.goals,apps.find(app=>app.id==="future").goals);
 assert.equal(future.adjacentFeatureEvidence.features.Cardio.status,"Not established");
 assert.deepEqual(matchedAdjacentFeatures(future,{extras:"Wearable integration",platform:"Android"}),[]);
 const smartgym=getCardioResearchProposal(apps.find(app=>app.id==="smartgym"));
 assert.deepEqual(matchedAdjacentFeatures(smartgym,{extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),["Wearable integration"]);
 assert.deepEqual(matchedAdjacentFeatures(smartgym,{extras:"Wearable integration",platform:"Android"}),[]);
 const volt=getCardioResearchProposal(apps.find(app=>app.id==="volt-athletics"));
 assert.deepEqual(exclusionReasons(volt,{equipment:"Outdoors"}),[]);
 assert.deepEqual(exclusionReasons(volt,{equipment:"Cardio machines"}),[]);
 assert.equal(volt.factClaims.find(c=>c.field==="supportedTrainingEnvironments").url,cardioResearchUpdates["volt-athletics"].environmentSource);
 assert.equal(volt.factClaims.find(c=>c.field==="goals").url,cardioResearchUpdates["volt-athletics"].source);
 assert.deepEqual(matchedAdjacentFeatures(volt,{extras:"Wearable integration"}),[]);
});

test("eighth cohort preserves review dates and distinguishes camera, health sync and watch support",()=>{
 for(const id of ["fitnessai","seven","home-workout-leap","aldo-coach","fitduel"]){
  const saved=structuredClone(apps.find(app=>app.id===id)??factualFixture());
  saved.id=id;
  if(id==="aldo-coach"||id==="fitduel"){
   saved.adjacentFeatureEvidence=structuredClone(publicCatalogRecord(apps[0]).adjacentFeatureEvidence);
   saved.goals=["Strength","Weight loss"];
   saved.supportedTrainingEnvironments=["Home","Gym"];
   source(saved,"goals");source(saved,"supportedTrainingEnvironments");
  }
  const before=structuredClone(saved),proposal=getCardioResearchProposal(saved);
  assert.deepEqual(saved,before);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
  assert.equal(proposal.hasUsableFreeTier,saved.hasUsableFreeTier);
  assert.deepEqual(proposal.platforms,saved.platforms);
  assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+14);
  assert.equal(proposal.factClaims.find(c=>c.field==="goals").checkedAt,"2026-12-08");
  assert.equal(proposal.adjacentFeatureEvidence.features.Cardio.checkedAt,"2026-12-08");
  if(id==="fitduel"){
   assert.deepEqual(exclusionReasons(proposal,{equipment:"Bodyweight"}),[]);
   assert.deepEqual(matchedAdjacentFeatures(proposal,{extras:"Wearable integration"}),[]);
   assert.ok(proposal.goals.includes("Weight loss"));
  }else assert.deepEqual(proposal.supportedTrainingEnvironments,saved.supportedTrainingEnvironments);
 }
 const leap=getCardioResearchProposal(apps.find(app=>app.id==="home-workout-leap"));
 assert.deepEqual(matchedAdjacentFeatures(leap,{extras:"Wearable integration",platform:"Android"}),["Wearable integration"]);
 assert.deepEqual(matchedAdjacentFeatures(leap,{extras:"Wearable integration",platform:"iPhone"}),[]);
 const fitnessai=getCardioResearchProposal(apps.find(app=>app.id==="fitnessai"));
 assert.deepEqual(matchedAdjacentFeatures(fitnessai,{extras:"Wearable integration",platform:"iPhone",budget:"Free only"}),[]);
 const earlier=getCardioResearchProposal(apps.find(app=>app.id==="smartgym"));
 assert.equal(earlier.factClaims.find(c=>c.field==="goals").checkedAt,"2026-12-07");
});

test("final cohort preserves owner cardio corrections and uncertain watch integration",()=>{
 for(const id of ["ignyro-gym-fitness","ironlog-gym-workout-tracker","stark","counterups","gymnastics-tools","gir-iron"]){
  const saved=factualFixture();saved.id=id;
  saved.goals=["Get stronger"];
  source(saved,"goals");
  saved.adjacentFeatureEvidence=structuredClone(publicCatalogRecord(apps[0]).adjacentFeatureEvidence);
  const before=structuredClone(saved),proposal=getCardioResearchProposal(saved);
  assert.deepEqual(saved,before);
  assert.equal(factClaimsSchema.safeParse(proposal.factClaims).success,true);
  assert.deepEqual(proposal.supportedTrainingEnvironments,saved.supportedTrainingEnvironments);
  assert.equal(fitScore(proposal,{goal:"Cardio"}),fitScore(proposal,{})+(["stark","gir-iron"].includes(id)?14:0));
  if(id==="ironlog-gym-workout-tracker"){
   assert.equal(proposal.adjacentFeatureEvidence.features["Wearable integration"].status,"Not established");
   assert.deepEqual(matchedAdjacentFeatures(proposal,{extras:"Wearable integration"}),[]);
  }
  if(id==="counterups"){
   assert.deepEqual(proposal.goals,saved.goals);
   assert.equal(proposal.adjacentFeatureEvidence.features.Cardio.status,"Not available");
  }
 }
 assert.equal(Object.keys(cardioResearchUpdates).length,46);
});
