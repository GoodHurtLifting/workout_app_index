import type { AppRecord, FactClaim } from "./catalog.ts";
import { factValue, currentClaim, supportedFact } from "./catalog-facts.ts";

type AccessUpdate = {
  values: Partial<Pick<AppRecord,"price"|"monthlyPrice"|"hasUsableFreeTier"|"supportsOneTimePurchase"|"freeTierCapabilities">>;
  url:string;
  statement:string;
  sources?:Record<string,string>;
  completeProgramMonthlyPrice?:number;
};
const strongAccess="https://support.stronglifts.com/article/188-power-pack";
const updates:Record<string,AccessUpdate>={
  "aldo-coach":{
    completeProgramMonthlyPrice:19.99,
    values:{price:"Free logging, history, PRs and backup; coaching on the first 3 sets each day. Coach $4.99/month or $39.99/year; Plus $19.99/month or $149.99/year (programs up to 4 weeks); Pro $39.99/month or $299.99/year (up to 16 weeks). First coaching week free; plans renew.",monthlyPrice:4.99,hasUsableFreeTier:true,supportsOneTimePurchase:false,freeTierCapabilities:{completeProgram:false,adaptiveProgramming:null,programLibrary:null}},
    url:"https://aldo-coach.app/#pricing",
    statement:"Free logging/history/backup and first-three-set coaching are documented. Paid Coach is day-by-day; Plus/Pro add multi-week programs. Whether limited free coaching provides adaptive programming is not established; no free program library is established. US website prices; confirm local App Store billing.",
  },
  stronglifts:{
    values:{price:"Pro required for new users; no ongoing free tier according to current support. US iOS: $11.99/month, $29.99/quarter or $59.99/year; yearly trial available. Previously purchased Pro Lifetime access is still supported; retired Power Pack is different.",monthlyPrice:11.99,hasUsableFreeTier:false,supportsOneTimePurchase:false,freeTierCapabilities:{completeProgram:false,adaptiveProgramming:false,programLibrary:false}},
    url:"https://apps.apple.com/us/app/stronglifts-5x5-workout-plan/id488580022",
    sources:{hasUsableFreeTier:strongAccess,"freeTierCapabilities.completeProgram":strongAccess,"freeTierCapabilities.adaptiveProgramming":strongAccess,"freeTierCapabilities.programLibrary":strongAccess,supportsOneTimePurchase:strongAccess},
    statement:"Current support says Pro-only since 2025 and distinguishes retired Power Pack from honored legacy Pro Lifetime. Current US iOS lists monthly, quarterly and annual Pro products; historical lifetime ownership is not a newly offered lifetime purchase. Prices vary by store/region.",
  },
  bodi:{
    values:{price:"Full subscription: $35/month or $179/year. Quarterly offer: 7-day trial, then $69 for the first 3 months, renewing at $89/quarter. US iOS also advertises 120+ free sample workouts; ongoing access and program/watch limits need checking.",monthlyPrice:35},
    url:"https://www.bodi.com/products/bodi-subscription",
    statement:"US website: $35 monthly, $179 annually; quarterly trial followed by $69 introductory term and $89 renewals. The separate US store advertises free samples, which have not established a usable free program experience. Saved free-tier classification is retained pending review.",
  },
  smartgym:{
    values:{hasUsableFreeTier:true,freeTierCapabilities:{completeProgram:false,adaptiveProgramming:false,programLibrary:false}},
    url:"https://smartgymapp.com/pricing",
    statement:"Owner accepts the limited usable free tier: 2 routines, 3 workouts of history and basic watch logging. Smart Trainer, pre-made workouts, independent watch use and cloud sync/backup require Premium+. Three workouts of history is a material limit, not a three-day limit.",
  },
};

export function requestedMonthlyPrice(app:AppRecord,job:string|undefined):number|null {
  const update=updates[app.id];
  if(job==="Give me a complete program" && update?.completeProgramMonthlyPrice!==undefined &&
    supportedFact(app,"pricing") && currentClaim(app,"pricing")?.url===update.url)
    return update.completeProgramMonthlyPrice;
  return app.monthlyPrice;
}

// Owner-requested corrections are local, per-field proposals, never remote writes.
export function getCatalogAccessProposal(saved:AppRecord):AppRecord|undefined {
  const update=updates[saved.id];if(!update)return undefined;
  const proposed=structuredClone(saved);
  Object.assign(proposed,update.values);
  const fields=new Set(Object.keys(update.values).flatMap(field=>field==="price"||field==="monthlyPrice"?["pricing"]:field==="freeTierCapabilities"?["freeTierCapabilities.completeProgram","freeTierCapabilities.adaptiveProgramming","freeTierCapabilities.programLibrary"]:[field]));
  const claims=new Map((saved.factClaims??[]).map(claim=>[claim.field,claim]));
  for(const field of fields){
    const value=factValue(proposed,field)??null;
    const claim:FactClaim={field,value,status:value===null?"Not established":"Officially documented",statement:update.statement,url:update.sources?.[field]??update.url,checkedAt:"2026-12-08",context:"Owner-requested access review. Public-source claims, not a purchase or device test. Saved records still require per-field acceptance."};
    if(saved.id==="stronglifts"&&field==="pricing")claim.status="App-store documented";
    claims.set(field,claim);
  }
  proposed.factClaims=[...claims.values()];return proposed;
}
