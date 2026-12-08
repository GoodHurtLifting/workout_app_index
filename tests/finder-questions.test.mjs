import assert from "node:assert/strict";
import test from "node:test";
import { finderQuestions,normalizeFinderAnswers,selectedAdjacentFeatures,validFinderAnswers } from "../lib/finder-questions.ts";
import { apps } from "../lib/catalog.ts";
import { exclusionReasons,fitScore,matchReasons,matchedAdjacentFeatures } from "../lib/matching.ts";
import { factualFixture } from "./fixtures/factual-profile.ts";
test("finder asks about platform once and combines the overlapping training questions",()=>{
 assert.deepEqual(finderQuestions.map(question=>question.key),["platform","goal","level","budget","equipment","planning","extras","ai"]);
 assert.equal(finderQuestions.filter(question=>question.key==="platform").length,1);
 assert.equal(finderQuestions.some(question=>question.key==="job"),false);
 for(const planning of finderQuestions.find(question=>question.key==="planning").options){const normalized=normalizeFinderAnswers({planning});assert.ok(normalized.job);assert.equal(normalized.planning,planning);for(const app of apps)assert.equal(fitScore(app,{planning}),fitScore(app,normalized));}
 assert.deepEqual(normalizeFinderAnswers({planning:"Not sure"}),{planning:"Not sure"});
});
test("platform is a hard constraint without adding preference points",()=>{
 const app={...apps[0],platforms:["Android"]};
 assert.deepEqual(exclusionReasons(app,{platform:"iPhone"}),["Not listed for iPhone"]);
 assert.equal(fitScore(app,{platform:"iPhone"}),0);
 assert.equal(fitScore(app,{platform:"Android"}),fitScore(app,{}));
 const unknown=factualFixture();unknown.platforms=["Web"];
 assert.match(exclusionReasons(unknown,{platform:"Web"})[0],/not established/);
});

test("outdoor cardio and cardio machines require their own supported setting",()=>{
 const question=finderQuestions.find(question=>question.key==="equipment");
 const settings=["Outdoors","Cardio machines"];
 const saved=Object.fromEntries(finderQuestions.filter(question=>question.key!=="extras").map(question=>[question.key,question.options[0]]));
 for(const equipment of settings){
  assert.ok(question.options.includes(equipment));
  assert.equal(validFinderAnswers({...saved,equipment}),true);
  const app={...apps[0],supportedTrainingEnvironments:["Commercial gym","Bodyweight"],features:["Cardio tracking"]};
  assert.match(exclusionReasons(app,{equipment})[0],/not established/);
  assert.equal(fitScore(app,{equipment}),0);
  assert.deepEqual(exclusionReasons({...app,supportedTrainingEnvironments:[equipment]},{equipment}),[]);
  const factual=factualFixture();factual.supportedTrainingEnvironments=[equipment];
  assert.match(exclusionReasons(factual,{equipment})[0],/not established/);
 }
});

test("equivalent recorded terms match without rewriting records or bypassing evidence",()=>{
 const app={...apps[0],goals:["Strength","Muscle building","Stay consistent"],supportedTrainingEnvironments:["Outdoor running","Treadmill"]};
 const before=structuredClone(app),base=fitScore(app,{});
 assert.equal(fitScore(app,{goal:"Get stronger|Build muscle|Stay consistent"}),base+14);
 assert.deepEqual(exclusionReasons(app,{equipment:"Outdoors"}),[]);
 assert.deepEqual(exclusionReasons(app,{equipment:"Cardio machines"}),[]);
 assert.match(exclusionReasons({...app,supportedTrainingEnvironments:["Machines"]},{equipment:"Cardio machines"})[0],/not established/);
 assert.equal(fitScore({...app,goals:["Track workouts"],features:["Cardio tracking"]},{goal:"Cardio"}),base);
 assert.deepEqual(app,before);
 const factual=factualFixture();factual.goals=app.goals;factual.supportedTrainingEnvironments=app.supportedTrainingEnvironments;
 assert.equal(fitScore(factual,{goal:"Get stronger"}),fitScore(factual,{}));
 assert.match(exclusionReasons(factual,{equipment:"Outdoors"})[0],/not established/);
});

test("combined features share training points and retain adjacent evidence and old priorities",()=>{
 const question=finderQuestions.find(question=>question.key==="extras");
 assert.equal(question.multiple,true);
 assert.ok(question.options.includes("Fast logging"));
 assert.ok(question.options.includes("Nutrition"));
 assert.equal(finderQuestions.some(question=>question.key==="priority"),false);
 const saved=Object.fromEntries(finderQuestions.filter(question=>question.key!=="extras").map(question=>[question.key,question.options[0]]));
 assert.equal(validFinderAnswers({...saved,extras:"Fast logging|Nutrition|Offline use"}),true);
 assert.equal(validFinderAnswers({...saved,priority:"Fast logging",extras:"Nutrition"}),true);
 const app={...apps[0],features:["Fast logging","Nutrition guidance"]};const base=fitScore(app,{});
 assert.equal(fitScore(app,{extras:"Fast logging"}),base+12);
 assert.equal(fitScore(app,{extras:"Fast logging|Offline use"}),base+6);
 assert.equal(fitScore(app,{extras:"Fast logging|Nutrition"}),base+14);
 assert.equal(fitScore(app,{extras:"Fast logging|Fast logging"}),base+12);
 assert.equal(fitScore(app,{priority:"Fast logging",extras:"Fast logging"}),base+12);
 assert.deepEqual(exclusionReasons(app,{extras:"Offline use|Nutrition"}),[]);
 const factual=factualFixture();factual.features=["Fast logging"];
 assert.equal(fitScore(factual,{extras:"Fast logging"}),fitScore(factual,{}));
 assert.ok(matchReasons(app,{extras:"Fast logging|Nutrition"}).includes("Preferred features: Fast logging, Nutrition"));
 const old={...saved,priority:"Offline use",extras:"Nutrition"};
 const restored=normalizeFinderAnswers(old);
 assert.equal(restored.priority,undefined);
 assert.equal(restored.extras,"Nutrition|Offline use");
 assert.equal(validFinderAnswers(restored),true);
 assert.equal(fitScore(app,restored),fitScore(app,old));
 assert.deepEqual(normalizeFinderAnswers(restored),restored);
 assert.equal(old.priority,"Offline use");
 assert.equal(fitScore({...app,features:["Automatic progression"]},{extras:"Automatic progression"}),base+12);
});

test("multiple goals share a bounded weight and only explain supported selections",()=>{
 const goal=finderQuestions.find(question=>question.key==="goal");
 assert.equal(goal.multiple,true);
 assert.ok(goal.options.includes("Fat burn"));
 const saved=Object.fromEntries(finderQuestions.filter(question=>question.key!=="extras").map(question=>[question.key,question.options[0]]));
 assert.equal(validFinderAnswers({...saved,goal:"Build muscle|Fat burn"}),true);
 assert.equal(validFinderAnswers({...saved,goal:"Build muscle|Invented"}),false);
 assert.equal(validFinderAnswers({...saved,goal:["Build muscle"]}),false);
 assert.equal(validFinderAnswers({...saved,goal:""}),true);
 const app={...apps[0],goals:["Build muscle"]};const base=fitScore(app,{});
 assert.equal(fitScore(app,{goal:"Build muscle"}),base+14);
 assert.equal(fitScore(app,{goal:"Build muscle|Get stronger"}),base+7);
 assert.equal(fitScore(app,{goal:"Build muscle|Build muscle"}),base+14);
 assert.equal(fitScore(app,{goal:"Fat burn"}),base);
 assert.equal(fitScore({...app,goals:["Build muscle","Get stronger"]},{goal:"Build muscle|Get stronger"}),base+14);
 assert.equal(fitScore({...app,goals:["Fat loss"]},{goal:"Fat burn"}),base+14);
 assert.ok(matchReasons(app,{goal:"Build muscle|Fat burn"}).includes("Supports your goal: build muscle"));
 assert.equal(fitScore({...app,goals:["Consistency"]},{goal:"Stay consistent"}),base+14);
 const factual=factualFixture();factual.goals=["Fat burn"];
 assert.equal(fitScore(factual,{goal:"Fat burn"}),fitScore(factual,{}));
});
test("a compatible job alone does not produce a false training-style explanation",()=>{
 const app={...apps[0],deliversCompleteProgram:true,trainingRelationship:{...apps[0].trainingRelationship,planningStyle:"Build it yourself",secondaryStyles:[]}};
 assert.equal(matchReasons(app,{planning:"Show me the next workout, with no decisions needed"}).includes("Fits the way you want to plan training"),false);
 assert.ok(matchReasons(app,{platform:"Android"}).includes("Available for Android"));
});

test("Cardio is a goal while legacy extra answers remain usable without double counting",()=>{
 assert.ok(finderQuestions.find(question=>question.key==="goal").options.includes("Cardio"));
 assert.equal(finderQuestions.find(question=>question.key==="extras").options.includes("Cardio"),false);
 const saved=Object.fromEntries(finderQuestions.filter(question=>question.key!=="extras").map(question=>[question.key,question.options[0]]));
 assert.equal(validFinderAnswers({...saved,goal:"Build muscle|Cardio"}),true);
 assert.equal(validFinderAnswers({...saved,extras:"Nutrition|Cardio"}),true);
 const app={...apps[0],goals:["Cardio"],features:["Cardio tracking"]};const base=fitScore(app,{});
 assert.equal(fitScore(app,{goal:"Cardio"}),base+14);
 assert.equal(fitScore(app,{goal:"Build muscle|Cardio"}),base+7);
 assert.equal(fitScore(app,{extras:"Cardio"}),base+2);
 assert.equal(fitScore(app,{goal:"Cardio",extras:"Cardio"}),base+14);
 assert.ok(matchReasons(app,{goal:"Cardio"}).includes("Supports your goal: cardio"));
 assert.equal(fitScore({...app,goals:[]},{goal:"Cardio"}),base);
 const factual=factualFixture();factual.goals=["Cardio"];
 assert.equal(fitScore(factual,{goal:"Cardio"}),fitScore(factual,{}));
});


test("optional adjacent preferences restore with multiple selections and older saved results",()=>{
 const saved=Object.fromEntries(finderQuestions.filter(question=>question.key!=="extras").map(question=>[question.key,question.options[0]]));
 assert.equal(validFinderAnswers(saved),true);
 assert.equal(validFinderAnswers({...saved,extras:"Nutrition|Recovery"}),true);
 assert.equal(validFinderAnswers({...saved,extras:""}),true);
 assert.equal(validFinderAnswers({...saved,extras:["Nutrition"]}),false);
 assert.equal(validFinderAnswers({...saved,extras:"Nutrition|Invented"}),false);
 assert.deepEqual(selectedAdjacentFeatures("Recovery|Nutrition|Nutrition|Invented"),["Nutrition","Recovery"]);
 assert.equal(finderQuestions.find(question=>question.key==="extras").multiple,true);
});

test("adjacent preferences add bounded points without changing eligibility or unselected results",()=>{
 const app={...apps[0],features:["Nutrition guidance","Recovery tracking","Meditation","Cardio workouts","Body fat tracking"]};
 const base=fitScore(app,{});
 assert.equal(fitScore(app,{extras:""}),base);
 assert.equal(fitScore(app,{extras:"Nutrition|Recovery"}),base+4);
 assert.equal(fitScore(app,{extras:"Nutrition|Recovery|Mindfulness|Cardio|Body composition"}),base+6);
 assert.equal(fitScore(app,{extras:"Nutrition|Nutrition|Invented"}),base+2);
 assert.deepEqual(exclusionReasons({...app,features:[]},{extras:"Nutrition|Recovery"}),[]);
 assert.equal(fitScore({...app,features:[]},{extras:"Nutrition|Recovery"}),base);
 assert.equal(fitScore({...app,platforms:["Android"]},{platform:"iPhone",extras:"Nutrition"}),0);
 assert.ok(matchReasons(app,{extras:"Nutrition|Recovery"}).includes("Preferred features: Nutrition, Recovery"));
 const generic={...app,features:["Health integration","Body measurements","Progress photos","Bodyweight training","Readiness feedback","Mobility"],description:"Nutrition, cardio, meditation, and body fat"};
 assert.deepEqual(matchedAdjacentFeatures(generic,{extras:"Nutrition|Recovery|Mindfulness|Cardio|Body composition"}),[]);
});

test("factual adjacent features require current documented or observed evidence",()=>{
 const app=factualFixture();app.features=["Nutrition guidance","Cardio workouts"];
 const answers={extras:"Nutrition|Cardio"};const base=fitScore(app,{});
 const claim={field:"features",status:"Officially documented",statement:"Documented features",checkedAt:"2026-11-04",url:"https://example.com/features",context:"Official product documentation",value:[...app.features]};
 app.factClaims=app.factClaims.filter(item=>item.field!=="features");
 assert.equal(fitScore(app,answers),base);
 app.factClaims.push(claim);
 assert.equal(fitScore(app,answers),base+4);
 for(const status of ["Developer-reported","Conflicting","Not established"]){claim.status=status;assert.equal(fitScore(app,answers),base);assert.deepEqual(matchedAdjacentFeatures(app,answers),[]);}
 claim.status="Officially documented";claim.value=["Older feature"];
 assert.equal(fitScore(app,answers),base);
});
