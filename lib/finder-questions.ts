export type FinderQuestion = {key:string;title:string;help:string;options:string[];multiple?:boolean};
import { adjacentFeatureOptions } from "./adjacent-features.ts";
export { adjacentFeatureOptions } from "./adjacent-features.ts";
// Keep Cardio in the catalog evidence model and accept older saved extra preferences.
export const trainingFeatureOptions = ["Fast logging","Expert programs","Automatic progression","Detailed analytics","Built-in motivation","Community","Human coaching","Offline use"] as const;
export const finderExtraOptions = [...trainingFeatureOptions,...adjacentFeatureOptions.filter(option => option !== "Cardio")];
export const cardioTrainingEnvironments = ["Outdoors","Cardio machines"] as const;
export const finderGoalOptions = ["Build muscle","Get stronger","Fat burn","Cardio","Sports performance","Powerlifting","General fitness","Learn resistance training","Stay consistent"] as const;
export const finderQuestions:FinderQuestion[] = [
  {key:"platform",title:"Where will you use the app?",help:"We will keep apps that support your chosen platform. Choose No preference to explore across devices.",options:["Android","iPhone","Web","No preference"]},
  {key:"goal",title:"What do you want help with?",help:"Choose all that apply. Cardio includes running and cycling. Sports performance means training to improve at a sport. We will compare apps against the combination of goals you select.",options:[...finderGoalOptions],multiple:true},
  {key:"level",title:"How experienced are you?",help:"Think about your experience with the training you want to do.",options:["Completely new","Beginner","Intermediate","Advanced","Not sure"]},
  {key:"budget",title:"What access and price work for you?",help:"Free means the training experience you chose is usable without a paid subscription or time-limited trial. Check current offers before purchasing.",options:["Free only","Up to $5 monthly","Up to $10 monthly","Up to $20 monthly","One-time purchase","Price is not a major factor"]},
  {key:"equipment",title:"Where and with what will you train?",help:"Choose the setting or equipment you need the app to support. Outdoors includes running, walking or cycling without a gym. Cardio machines include a treadmill, bike or rower.",options:["Commercial gym","Home gym","Dumbbells only","Barbell and plates","Bodyweight",...cardioTrainingEnvironments,"It varies"]},
  {key:"planning",title:"How do you want the app to guide your training?",help:"Choose the relationship you want with the app, from a complete path to a simple logbook.",options:["Show me the next workout, with no decisions needed","Give me a few proven programs to choose from","Adjust the workout based on my recent training","Let me build exactly what I want","Just stay out of the way while I log"]},
  {key:"extras",title:"Which features matter to you?",help:"Optional: choose all that apply. These are preferences, not requirements. Some capabilities remain unconfirmed; check each profile for availability and paid-tier limits. Wearable integration can mean importing records, live metrics or a watch app; these are different capabilities.",options:[...finderExtraOptions],multiple:true},
  {key:"ai",title:"What role are you comfortable giving AI?",help:"We distinguish AI-generated training from optional AI features. Unknown AI use cannot satisfy Avoid all AI.",options:["Avoid all AI","Okay if it is optional","AI-assisted features are okay","I want AI-generated training","No preference"]},
];

const planningJobs:Record<string,string>={
  "Show me the next workout, with no decisions needed":"Give me a complete program",
  "Give me a few proven programs to choose from":"Let me choose a proven program",
  "Adjust the workout based on my recent training":"Adapt training for me",
  "Let me build exactly what I want":"Help me build my own workouts",
  "Just stay out of the way while I log":"Log workouts quickly",
};
export function normalizeFinderAnswers(answers:Record<string,string>):Record<string,string> {
  const normalized = {...answers};
  if (!normalized.job && planningJobs[normalized.planning]) normalized.job = planningJobs[normalized.planning];
  // Show a saved single-feature choice in the combined question so it can be edited.
  if (trainingFeatureOptions.some(option => option === normalized.priority)) {
    normalized.extras = [...new Set([...(normalized.extras ?? "").split("|").filter(Boolean),normalized.priority])].join("|");
  }
  delete normalized.priority;
  return normalized;
}


export function selectedAdjacentFeatures(value:string|undefined):Array<typeof adjacentFeatureOptions[number]> {
  const selected = new Set((value ?? "").split("|"));
  return adjacentFeatureOptions.filter(option => selected.has(option));
}

export function selectedQuestionOptions(question:FinderQuestion,value:string|undefined):string[] {
  const selected = new Set((value ?? "").split("|"));
  return question.options.filter(option => selected.has(option));
}

export function selectedGoals(value:string|undefined):string[] {
  return selectedQuestionOptions(finderQuestions.find(question => question.key === "goal")!,value);
}

export function validFinderAnswers(value:unknown):value is Record<string,string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const answers = value as Record<string,unknown>;
  return finderQuestions.every(question => {
    const answer = answers[question.key];
    // Older saved results may omit the optional adjacent-feature step.
    if (question.multiple) return answer === undefined && question.key === "extras" || typeof answer === "string" &&
      (answer === "" || answer === "Not sure" || answer.split("|").every(option => question.options.includes(option) || question.key === "extras" && option === "Cardio"));
    return typeof answer === "string" && (question.options.includes(answer) || answer === "Not sure");
  });
}
