import type { AppRecord, FactClaim } from "./catalog.ts";
import type { AdjacentFeatureFinding } from "./adjacent-features.ts";
import { currentClaim, isFactual, supportedFact, publicCatalogRecord } from "./catalog-facts.ts";

const checkedAt = "2026-12-07";
type CardioUpdate = {
  checkedAt?:string;
  goalsToAdd:string[];
  environmentsToAdd:string[];
  source:string;
  environmentSource?:string;
  sourceClass?:"Officially documented"|"App-store documented";
  supports:string;
  cardio:AdjacentFeatureFinding;
  wearable:AdjacentFeatureFinding;
  humanCheck:string;
};
const finding = (summary:string,sourceUrls:string[],platforms:string[],requiresPaid?:boolean,reviewedAt=checkedAt):AdjacentFeatureFinding => ({
  status:"Documented",summary,sourceUrls,platforms,checkedAt:reviewedAt,evidenceClass:"Officially documented",
  ...(requiresPaid===undefined?{}:{requiresPaid}),
});

// Local proposals only. Nothing here updates private saves or public snapshots.
export const cardioResearchUpdates:Record<string,CardioUpdate> = {
  "ignyro-gym-fitness":{
    checkedAt:"2026-12-08",goalsToAdd:[],environmentsToAdd:[],source:"https://ignyro.app/en/",
    supports:"IGNYRO documents cardio entries inside its strength-oriented workout logger, without a dedicated endurance plan. Saved goals/settings remain unchanged.",
    cardio:finding("Cardio can be logged alongside bodyweight, holds and strength sets. The checked scope does not establish prescribed cardio programs, GPS routes or live sensors. The current launch offer is free for a limited time.",["https://ignyro.app/en/"],["Android"],false,"2026-12-08"),
    wearable:{status:"Not available",summary:"Watch apps and health-platform/sensor connections are not described in the checked official scope. Not available follows WAI's documentary convention, not a device test.",sourceUrls:["https://ignyro.app/en/"],platforms:["Android"],checkedAt:"2026-12-08",evidenceClass:"Officially documented"},
    humanCheck:"The site says data stays on the phone, Android cloud backup is disabled, and transfer requires a backup file. Verify backup/restore and interrupted-session retention. Recheck the time-limited free launch offer before release; do not describe local storage as automatic cloud protection.",
  },
  "ironlog-gym-workout-tracker":{
    checkedAt:"2026-12-08",goalsToAdd:[],environmentsToAdd:[],source:"https://ironlog.co/",
    supports:"IronLog describes strength logging, routines and records. Current Apple Watch compatibility does not establish watch workout functions; saved goals/settings remain unchanged.",
    cardio:{status:"Not available",summary:"Dedicated cardio programming or recording is not described in the checked site and US store scope. Not available follows WAI's documentary convention; strength circuits do not by themselves establish a cardio program.",sourceUrls:["https://ironlog.co/","https://apps.apple.com/us/app/ironlog-gym-workout-tracker/id6759731114"],platforms:["iOS"],checkedAt:"2026-12-08",evidenceClass:"Officially documented"},
    wearable:{status:"Not established",summary:"The US store lists Apple Watch compatibility, but the checked product text does not establish watch logging, metric capture, phone synchronization or tier access. Preserve the saved uncertainty; compatibility alone is not confirmed integration.",sourceUrls:["https://apps.apple.com/us/app/ironlog-gym-workout-tracker/id6759731114","https://ironlog.co/"],platforms:["iOS"],checkedAt:"2026-12-08",evidenceClass:"App-store documented"},
    humanCheck:"Test the actual watch experience and retention. The site says CSV export is not a complete backup of every app datum, and development previews may differ from the store build. Android is invite-only beta, not a public platform addition. Preserve saved platform/access values.",
  },
  stark:{
    checkedAt:"2026-12-08",goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/stark-gym-workout-planner/id6806627360",sourceClass:"App-store documented",
    supports:"The store describes cardio logging and program setup with optional cardio before or after workouts. This supports a cardio purpose without establishing a dedicated endurance coach or native GPS recording.",
    cardio:{...finding("Cardio logging and optional cardio before/after programmed workouts are documented. The previously saved privacy source described optional GPS outings, but that page did not load in this pass; do not treat GPS as reconfirmed or infer an outdoor setting from logging alone.",["https://apps.apple.com/us/app/stark-gym-workout-planner/id6806627360","https://starkworkout.app/privacy-policy"],["iOS"],undefined,"2026-12-08"),evidenceClass:"App-store documented"},
    wearable:{...finding("The watch shows the current set and controls rest timers; finished workouts write to Apple Health and permitted bodyweight/heart rate can be read. Release notes explicitly make the watch and Health workout writes free. This does not establish standalone GPS or Android support.",["https://apps.apple.com/us/app/stark-gym-workout-planner/id6806627360","https://starkworkout.app/features"],["iOS"],false,"2026-12-08"),evidenceClass:"App-store documented"},
    humanCheck:"Verify optional-cardio entitlement, phone dependence, imported metrics and interruption recovery. Reopen the inaccessible privacy page and verify actual GPS behavior before adding Outdoors. Account sync, guest local storage and CSV import/export need recovery testing; no new firsthand finding is claimed.",
  },
  counterups:{
    checkedAt:"2026-12-08",goalsToAdd:[],environmentsToAdd:[],source:"https://apps.apple.com/us/app/counterups-push-up-counter/id1488091840",sourceClass:"App-store documented",
    supports:"CounterUps is a push-up counter with timed, interval and calorie-target modes. Preserve the owner's November 23 correction: those modes do not establish dedicated cardio tracking or a cardio training goal.",
    cardio:{status:"Not available",summary:"Preserves the owner's November 23, 2026 correction: dedicated cardio tracking is not available. Push-up time, interval and calorie-target modes do not establish running/cycling plans or recording. This source review does not create a new hands-on finding.",sourceUrls:["https://apps.apple.com/us/app/counterups-push-up-counter/id1488091840"],platforms:["iOS"],checkedAt:"2026-12-08",evidenceClass:"App-store documented"},
    wearable:{...finding("The store documents Apple Watch motion-sensor push-up counting and optional Apple Health calorie sync. Watch counting is distinct from phone camera/proximity counting. Exact watch-tier access, accuracy and phone dependence remain untested; no Android/Wear OS support is inferred.",["https://apps.apple.com/us/app/counterups-push-up-counter/id1488091840"],["iOS"],undefined,"2026-12-08"),evidenceClass:"App-store documented"},
    humanCheck:"Preserve the owner-confirmed cardio absence and saved goals. Verify counting accuracy, interrupted sessions and cross-device records. The current listing puts iCloud sync and deeper statistics in Pro, so free counting does not imply free cloud retention. Watch entitlement needs checking.",
  },
  "gymnastics-tools":{
    checkedAt:"2026-12-08",goalsToAdd:[],environmentsToAdd:[],source:"https://members.gymnasticstools.com/",
    supports:"The current public scope is gymnastics coach education, skill progressions and planning/video tools. It does not establish a dedicated cardio purpose or wearable tracking; saved goals/settings remain unchanged.",
    cardio:{status:"Not available",summary:"Dedicated cardio planning or recording is not described in the checked public coaching-platform scope. Not available uses WAI's documentary convention; gymnastics skill/conditioning content alone is not treated as a cardio tracker.",sourceUrls:["https://members.gymnasticstools.com/"],platforms:["Web"],checkedAt:"2026-12-08",evidenceClass:"Officially documented"},
    wearable:{status:"Not available",summary:"Watch apps and health-platform/sensor connections are not described in the checked public scope. Not available follows WAI's documentary convention; a browser or phone home-screen shortcut is not wearable integration.",sourceUrls:["https://members.gymnasticstools.com/"],platforms:["Web"],checkedAt:"2026-12-08",evidenceClass:"Officially documented"},
    humanCheck:"The tools URL had no readable body in this pass; member-only functionality and course quality were not tested. The current landing page distinguishes free drills/planning/video tools from paid programs/courses. Do not infer cardio recording or wearables from generic coaching tools.",
  },
  "gir-iron":{
    checkedAt:"2026-12-08",goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://www.aegirlab.com/programs/",
    supports:"The official free program library includes First 5K, 5K/10K Performance and Half Marathon plans. These support a cardio training purpose, without establishing GPS or connected-machine recording.",
    cardio:finding("Free running plans and sport conditioning support cardio training. Time/distance records are distinct from GPS route capture. Individual running-plan detail pages did not load, so outdoor versus treadmill scope remains unconfirmed.",["https://www.aegirlab.com/programs/"],["iOS","Android","Web"],false,"2026-12-08"),
    wearable:{...finding("The iOS listing documents an Apple Watch companion with next-session information, progress and rest timers. The privacy policy specifies read-only Apple Health bodyweight/sleep imports and explicitly no workout/calorie writes. This does not establish a watch GPS recorder or live cardio sensor capture.",["https://apps.apple.com/us/app/%C3%A6gir-iron/id6763792846","https://www.aegirlab.com/privacy/"],["iOS"],false,"2026-12-08"),evidenceClass:"App-store documented"},
    humanCheck:"Confirm current program content, outdoor/machine scope and watch behavior. Apple Health is read-only; do not promise workout export or native GPS from watch compatibility. This source-only proposal does not alter prior owner observations, editorial decisions or publication state. Test sync and retained records separately.",
  },
  fitnessai:{
    checkedAt:"2026-12-08",goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/fitness-ai-gym-workout-planner/id1446224156",sourceClass:"App-store documented",
    supports:"The current US store description explicitly offers personalized lifting/cardio plans and a weight-loss goal. These establish intended training purposes, not verified outcomes, GPS recording or cardio-machine connections.",
    cardio:{...finding("Personalized daily lifting and cardio plans are explicitly described, alongside a weight-loss goal. Exact cardio modalities and recorded metrics need confirmation; generic gym machines do not establish connected cardio equipment or native GPS.",["https://apps.apple.com/us/app/fitness-ai-gym-workout-planner/id1446224156"],["iOS"],true,"2026-12-08"),evidenceClass:"App-store documented"},
    wearable:{...finding("The current store lists Apple Watch compatibility and Apple Health workout sync through HealthKit. Specific watch controls, live cardio metrics, phone dependence and standalone recording are not established by that listing. No Android watch parity is inferred.",["https://apps.apple.com/us/app/fitness-ai-gym-workout-planner/id1446224156"],["iOS"],true,"2026-12-08"),evidenceClass:"App-store documented"},
    humanCheck:"Verify cardio modalities, watch controls/metrics, entitlement, phone dependence and retained workouts. Treat weight loss as a stated goal, not a guaranteed result. Do not infer cardio-machine support from generic gym equipment or recording accuracy from Apple Watch compatibility.",
  },
  seven:{
    checkedAt:"2026-12-08",goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/seven-7-minute-workout/id650276551",sourceClass:"App-store documented",
    supports:"Seven documents short HIIT/bodyweight workouts and a Lose Weight goal. Basic content and paid 7 Club personalized plans have different access; workout purpose does not establish native GPS or verified weight-loss outcomes.",
    cardio:{...finding("Short HIIT/bodyweight instruction supports cardio; Lose Weight is a stated goal. Basic and 7 Club content differ. External activity entries store chosen activity/start time/duration, or sync through Apple Health; these are not native GPS route recordings.",["https://apps.apple.com/us/app/seven-7-minute-workout/id650276551","https://seven.app/articles/explore-seven/how-to-track-your-other-workouts-with-seven"],["iOS","Android"],undefined,"2026-12-08"),evidenceClass:"App-store documented"},
    wearable:finding("Seven documents an independent Apple Watch app that launches/guides workouts, plus Apple Health workout sharing. The reviewed pages do not establish watch-specific free-tier entitlement or GPS recording. Android app availability does not establish Wear OS support.",["https://seven.app/","https://seven.app/articles/explore-seven/how-to-track-your-other-workouts-with-seven"],["iOS"],undefined,"2026-12-08"),
    humanCheck:"Confirm free versus 7 Club access for selected workouts and the watch app, recorded metrics, offline completion and sync. Keep manual/external activity records distinct from native GPS. Current Android health connector parity needs a platform-specific source; saved goals/settings otherwise remain intact.",
  },
  "home-workout-leap":{
    checkedAt:"2026-12-08",goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://play.google.com/store/apps/details?id=homeworkout.homeworkouts.noequipment",sourceClass:"App-store documented",
    supports:"Leap's exact Android Home Workout package advertises no-equipment HIIT and fat-burning/weight-loss workouts. This establishes exercise purpose, not guaranteed results, height growth, native GPS or live sensor measurement.",
    cardio:{...finding("The Android listing includes bodyweight HIIT and weight-loss workouts with exercise guidance/history. Exact free/premium content needs checking. Workout completion and calorie estimates do not establish live heart rate, GPS or connected-machine data.",["https://play.google.com/store/apps/details?id=homeworkout.homeworkouts.noequipment"],["Android"],undefined,"2026-12-08"),evidenceClass:"App-store documented"},
    wearable:finding("The app-specific privacy policy documents Health Connect: read height/weight and write exercise sessions/calories; it also describes optional Google Fit uploads. This is health-platform sharing, not a dedicated watch app or live heart-rate recording. The policy is dated December 2023; current connector behavior needs checking.",["https://leap.app/privacypolicy.html?pkg=homeworkout.homeworkouts.noequipment"],["Android"],undefined,"2026-12-08"),
    humanCheck:"Check current Health Connect permissions, tier access and data direction against the dated policy. It says backup is triggered by login/manual action rather than real-time sync, and local data is lost on uninstall without backup: verify recovery. The store's adult height-growth claims require separate editorial scrutiny; they are not adopted as verified facts.",
  },
  "aldo-coach":{
    checkedAt:"2026-12-08",goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://aldo-coach.app/",
    supports:"The current official site names run-farther and lose-weight goals, conditioning circuits, live watch runs/swims and Apple Health imports. Coaching is paid while logging is advertised as free; exact feature entitlement needs review.",
    cardio:finding("The current site includes run-farther/weight-loss goals, timed conditioning and live watch runs/swims. GPS route collection, navigation and exact distance sources are not established by the current site; older indexed release notes are not treated as current verification.",["https://aldo-coach.app/"],["iOS"],undefined,"2026-12-08"),
    wearable:finding("The site describes Apple Watch set logging, rest timers, coaching replies and live runs/swims. Apple Health brings external workouts into the iPhone app; Garmin/Strava records arrive through Health rather than native Aldo watch apps on those devices. Watch-specific free/paid access remains unestablished.",["https://aldo-coach.app/","https://apps.apple.com/us/app/aldo-coach-ai-workout-plan/id6802822375"],["iOS"],undefined,"2026-12-08"),
    humanCheck:"Pricing/free logging are corrected in the owner-requested access proposal. Free first-three-set coaching does not establish free adaptive programming. Check exact Apple Health metrics, watch entitlement, GPS/outdoor recording and interruptions; other wearable apps are not confirmed. Browser/platform scope remains a separate review item.",
  },
  fitduel:{
    checkedAt:"2026-12-08",goalsToAdd:["Cardio"],environmentsToAdd:["Bodyweight"],source:"https://thefitduel.com/",
    supports:"FitDuel explicitly offers equipment-free jumping-jack and high-knee camera-counted duels. These support bodyweight cardio activity; camera rep counting does not establish GPS, heart-rate tracking or validated form assessment. Existing Weight loss and other owner goal labels are retained.",
    cardio:finding("Camera-counted jumping jacks/high knees and timed duels support bodyweight conditioning. Recorded repetitions and duel results are distinct from route/distance or heart-rate metrics. Rep-count/form accuracy and the claimed privacy behavior were not independently tested.",["https://thefitduel.com/","https://play.google.com/store/apps/details?id=com.thefitduel"],["iOS","Android"],false,"2026-12-08"),
    wearable:{status:"Not available",summary:"Dedicated watch apps and health-platform/sensor connections are not described in the checked official product scope. Not available uses WAI's documentary convention, not a device-tested absence. Camera movement detection is a different capability from wearable integration.",sourceUrls:["https://thefitduel.com/","https://play.google.com/store/apps/details?id=com.thefitduel"],platforms:["iOS","Android"],checkedAt:"2026-12-08",evidenceClass:"Officially documented"},
    humanCheck:"Confirm camera rep counting, stored workout history and interruption recovery on the selected platform. Core duels are advertised as free; current site also lists paid-style analytics/coaching features requiring separate entitlement review. The site mixes live-store claims with a launch-notification form; verify present availability without rewriting saved status.",
  },
  future:{
    goalsToAdd:[],environmentsToAdd:[],source:"https://faq.future.co/health/en/articles/18706484-here-for-personal-training-future-pro-is-now-future-health-coach",
    supports:"Future's official transition guide says Future Pro has become Future Health Coach, and the same US store ID now carries that name. This review retains saved goals/settings while flagging the changed product scope for owner review.",
    cardio:{status:"Not established",summary:"The current product includes weekly coach-created fitness workouts, but the reviewed current Health Coach description does not specify cardio programming or native GPS/machine recording. Older Future Pro guidance may no longer describe the current offer; classification needs a product-scope review.",sourceUrls:["https://apps.apple.com/us/app/future-health-coaching/id1288178982","https://faq.future.co/health/en/articles/18706484-here-for-personal-training-future-pro-is-now-future-health-coach"],platforms:["iOS"],checkedAt,evidenceClass:"Officially documented"},
    wearable:{...finding("The current US Health Coaching listing includes Apple Watch compatibility. Older Future Pro help describes coach-visible heart rate but does not establish current Health Coach watch controls, standalone recording or Android parity. Current watch functions and entitlement need confirmation after the product transition.",["https://apps.apple.com/us/app/future-health-coaching/id1288178982","https://faq.future.co/health/en/articles/18706484-here-for-personal-training-future-pro-is-now-future-health-coach"],["iOS"],true),evidenceClass:"App-store documented"},
    humanCheck:"Broader owner review required: Future Pro has become Future Health Coach at the same store ID, with changed service/pricing scope. Preserve saved fields until reviewed. Do not extend old Pro cardio/Android/watch claims to Health Coach; confirm current app features and data continuity. Compatibility is documented, not tested.",
  },
  gravl:{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://gravl.ai/help/sweat-it-out-create-a-cardio-workout",
    supports:"Gravl has a dedicated Cardio session builder: choose cardio exercises, start a session and log time/distance per interval. This is a user-built cardio workflow, not a documented adaptive endurance plan or native GPS recorder.",
    cardio:finding("Build a cardio session and enter time/distance per interval. Separately, Apple Health/Health Connect can import externally recorded runs/rides/swims and available metrics, sometimes including routes. Imported workouts are read-only and cannot be forwarded to Strava; an imported map does not establish native GPS.",["https://gravl.ai/help/sweat-it-out-create-a-cardio-workout","https://gravl.ai/help/connected-apps-apple-health-health-connect-and-strava"],["iOS","Android"]),
    wearable:finding("Apple Watch, Wear OS and Garmin apps log sets, edit reps/weights, run rest timers and report heart rate/calories with phone sync. Start behavior differs: Apple Watch can initiate; Wear OS/Garmin start from the phone. The phone must be in reach to start; watch access follows phone subscription rules.",["https://gravl.ai/help/gravl-on-your-watch-apple-watch-wear-os-and-garmin"],["iOS","Android"]),
    humanCheck:"Owner review: proposed Cardio reflects a dedicated user-built session workflow, not adaptive endurance coaching. Confirm cardio/watch entitlement, supported devices, phone dependence, sync interruptions and retained records. Imported routes are external records; recovery adjustments are estimates, not independently verified physiology.",
  },
  smartgym:{
    goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/smartgym-gym-home-workouts/id922744883",sourceClass:"App-store documented",
    supports:"The store explicitly describes weight-loss/endurance goals and HIIT with voice guidance. Current pricing includes HIIT and basic watch logging in Free within tight routine/history limits; personalized programming and independent watch operation are paid features.",
    cardio:{...finding("HIIT with voice guidance supports a cardio purpose, and weight loss/endurance are stated goals. Free includes HIIT within two routines and three logged workouts; Smart Trainer and pre-made programs require Premium+. Native route recording or connected-machine data are not established.",["https://apps.apple.com/us/app/smartgym-gym-home-workouts/id922744883","https://smartgymapp.com/pricing"],["iOS"],false),evidenceClass:"App-store documented"},
    wearable:finding("Free includes basic Apple Watch routines/logging within two routines and three workouts. Premium+ adds operation without iPhone/internet, advanced logging and cloud sync/backup. The watch page's independence claim therefore has a paid boundary. Health integration and heart-rate features do not establish native GPS or machine capture.",["https://smartgymapp.com/watch","https://smartgymapp.com/pricing"],["iOS"],false),
    humanCheck:"Confirm that the three-workout history limit meets WAI's usable-free-tier criteria before release; saved free-tier fields remain unchanged. Distinguish free companion logging from paid independent watch use and cloud backup. Check reconnection/retention and actual cardio metrics; no Android parity is documented.",
  },
  evolve:{
    goalsToAdd:["Fat burn"],environmentsToAdd:[],source:"https://www.evolvetrainingapp.com/",
    supports:"This specific Evolve product explicitly includes a shed-fat nutrition goal alongside strength programming and peaking. That supports a weight-loss purpose, not guaranteed outcomes or a cardio program. Similarly named EvolveYou and other products are separate.",
    cardio:{status:"Not available",summary:"Dedicated cardio programming or recording is not described in the checked Evolve Training App product scope. A fat-loss nutrition goal does not establish cardio. Not available follows WAI's documentary absence convention, not a device-tested absence.",sourceUrls:["https://www.evolvetrainingapp.com/"],platforms:["iOS","Android"],checkedAt,evidenceClass:"Officially documented"},
    wearable:{status:"Not available",summary:"Watch apps and health-platform/sensor connections are not described on the checked Evolve Training App site. Not available uses WAI's documentary convention. Wearable capabilities from similarly named apps are not assigned to this product.",sourceUrls:["https://www.evolvetrainingapp.com/"],platforms:["iOS","Android"],checkedAt,evidenceClass:"Officially documented"},
    humanCheck:"Keep the evolvetrainingapp.com identity separate from EvolveYou and unrelated Evolve apps. Proposed Fat burn is based on its stated nutrition goal, not cardio or a verified result. Current device/version behavior and data retention remain untested.",
  },
  "volt-athletics":{
    goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:["Outdoors","Cardio machines"],source:"https://help.voltathletics.com/what-training-programs-are-available-on-volt",environmentSource:"https://help.voltathletics.com/how-do-i-use-conditioning-workouts",
    supports:"Volt explicitly offers aerobic/HIIT and Weight Loss programs combining strength and cardio. Its conditioning guide prescribes timed intervals using treadmills, bikes, rowers, ellipticals or outdoor running without equipment. These are training purposes/settings, not verified outcomes or sensor recording.",
    cardio:finding("Conditioning includes effort-based timed cardio, indoors on machines or running outdoors. The program guide explicitly includes a strength/cardio Weight Loss plan. This is prescribed cardio training; native GPS, machine telemetry and live wearable metrics are not established.",["https://help.voltathletics.com/how-do-i-use-conditioning-workouts","https://help.voltathletics.com/what-training-programs-are-available-on-volt"],["iOS","Android"],true),
    wearable:{status:"Not available",summary:"Volt's device-support guide explicitly says the app is not available on smartwatches, including Apple Watch, Garmin and Fitbit. The checked sources do not establish a separate wearable-workout or sensor connection. This is documented product scope, not a device test.",sourceUrls:["https://help.voltathletics.com/what-devices-are-supported-for-volt-apps"],platforms:["iOS","Android"],checkedAt,evidenceClass:"Officially documented"},
    humanCheck:"Verify selected conditioning program and tier; timed effort guidance is not automatic pace/distance recording. No watch app is supported. The program guide also lists no-equipment bodyweight training, while the saved settings omit Bodyweight: retain that field discrepancy for owner review rather than infer it from cardio alone.",
  },
  fitnotes:{
    goalsToAdd:[],environmentsToAdd:[],source:"https://play.google.com/store/apps/details?id=com.github.jamesgay.fitnotes",sourceClass:"App-store documented",
    supports:"James Gay's Android FitNotes documents manually recorded cardio distance and time, not prescribed cardio training. Saved goals/settings remain unchanged; similarly named iOS products are separate identities.",
    cardio:{...finding("Free cardio exercise records store entered distance and time, alongside resistance records and user-created routines. This is manual logging, not documented GPS routes, live sensors or prescribed cardio training.",["https://play.google.com/store/apps/details?id=com.github.jamesgay.fitnotes"],["Android"],false),evidenceClass:"App-store documented"},
    wearable:{status:"Not available",summary:"Watch apps, health-platform sync and live sensor connections are not described in the checked Android store/product scope. Not available follows WAI's documentary absence convention; Google Drive backup is data protection, not wearable integration.",sourceUrls:["https://play.google.com/store/apps/details?id=com.github.jamesgay.fitnotes","https://www.fitnotesapp.com/","https://www.fitnotesapp.com/privacy/"],platforms:["Android"],checkedAt,evidenceClass:"App-store documented"},
    humanCheck:"Use the correct James Gay Android identity. The publisher says records are local with optional Google Drive automatic backup and CSV export; backup completion and restoration need device verification. Do not equate a manual distance entry or calendar filter for outdoor runs with GPS recording.",
  },
  "rp-hypertrophy":{
    goalsToAdd:[],environmentsToAdd:[],source:"https://help.rpstrength.com/hc/en-us/articles/45229212986775-Cardio-With-Your-Training-Plan",
    supports:"RP's current Hypertrophy help article explicitly says the app does not program or track cardio; cardio is planned separately around lifting. Saved goals/settings remain unchanged, and the separate Diet Coach app is not treated as a Hypertrophy feature.",
    cardio:{status:"Not available",summary:"RP explicitly states that the Hypertrophy app does not program or track cardio. Its advice about arranging cardio around lifting is educational guidance, not an in-app cardio plan or recorder. RP Diet Coach is a separate product.",sourceUrls:["https://help.rpstrength.com/hc/en-us/articles/45229212986775-Cardio-With-Your-Training-Plan"],platforms:["Web","iOS","Android"],checkedAt,evidenceClass:"Officially documented"},
    wearable:{status:"Not available",summary:"Dedicated watch apps or wearable/health-platform connections are not described in the checked Hypertrophy product scope. Not available uses WAI's documentary convention, not a device-tested absence. Do not assign separate RP Diet Coach integrations to this product.",sourceUrls:["https://rpstrength.com/pages/hypertrophy-app"],platforms:["Web","iOS","Android"],checkedAt,evidenceClass:"Officially documented"},
    humanCheck:"Keep Hypertrophy distinct from RP Diet Coach and bundle offers. No cardio goal, machine setting or wearable feature is added from general cardio advice or a separate product. Existing platform/access fields are preserved; no device test was performed.",
  },
  ladder:{
    goalsToAdd:["Cardio"],environmentsToAdd:["Cardio machines"],source:"https://www.joinladder.com/help-center/teams",
    supports:"Ladder's team guide explicitly lists HIIT/cardio and strength-running teams; Movewell and Project Alpha list a treadmill. Cardio purpose and machine support depend on the selected team's programming, not universal inclusion in every strength plan.",
    cardio:finding("Selected paid teams include HIIT, cardio and strength-running programming, with treadmill equipment specified for Movewell and Project Alpha. This is instruction; reviewed sources do not establish native GPS routes or connected-treadmill speed/distance.",["https://www.joinladder.com/help-center/teams","https://www.joinladder.com/pricing"],["iOS"],true),
    wearable:finding("Paid Apple Watch support provides workout interaction and automatic metric sync. Garmin, WHOOP, Oura and Fitbit use Apple Health as a bridge: record externally, sync to Health, then manually match the workout in Ladder for heart rate/calories. These are not equivalent direct watch integrations; the iPhone handles starting/completing sessions.",["https://www.joinladder.com/help-center/connecting-wearables","https://www.joinladder.com/help-center/apple-watch-basics","https://www.joinladder.com/pricing"],["iOS"],true),
    humanCheck:"Confirm selected team, equipment and membership. Non-Apple workouts need matching timestamps, Apple Health permissions and manual matching. The watch basics page inconsistently describes downloads and phone-free connectivity: do not promise standalone operation. Verify final sync and retained metrics; Android parity is not established.",
  },
  "juggernaut-ai":{
    goalsToAdd:[],environmentsToAdd:[],source:"https://www.juggernautai.app/",
    supports:"The current product/site and US iOS store describe adaptive powerlifting and powerbuilding, not dedicated cardio programming or recording. Readiness answers about sleep/nutrition do not establish wearable imports. Saved goals/settings remain unchanged.",
    cardio:{status:"Not available",summary:"Dedicated cardio plans or recording are not described in the checked strength/powerlifting product scope. Not available follows WAI's documentary absence convention; this is not a device test or a judgment about the conditioning effect of lifting.",sourceUrls:["https://www.juggernautai.app/","https://apps.apple.com/us/app/juggernautai/id1515756471"],platforms:["iOS","Android"],checkedAt,evidenceClass:"Officially documented"},
    wearable:{status:"Not available",summary:"Watch apps and health-platform/sensor integrations are not described in the checked official site and US store product scope. Readiness check-ins and manually tracked sleep/bodyweight do not establish a wearable connection. Not available uses WAI's documentary convention, not tested technical absence.",sourceUrls:["https://www.juggernautai.app/","https://apps.apple.com/us/app/juggernautai/id1515756471"],platforms:["iOS","Android"],checkedAt,evidenceClass:"App-store documented"},
    humanCheck:"Do not infer sensor-based recovery or cardio recording from adaptive strength programming, sleep fields or readiness check-ins. Any future wearable claim needs a current product-specific source or device check; saved owner fields remain unchanged.",
  },
  trainheroic:{
    goalsToAdd:["Cardio"],environmentsToAdd:["Cardio machines"],source:"https://marketplace.trainheroic.com/workout-plan/program/kujat-program-1588104522",
    supports:"The paid Peak Sports Performance Cardio marketplace plan explicitly prescribes treadmill, bike, rowing erg, elliptical or stair-stepper work. This supports a cardio purpose and machine setting, but the plan is a separate purchase rather than an included free-app program.",
    cardio:finding("A paid marketplace cardio plan includes HIIT/circuits and timed machine sessions with a target sustainable pace. The app is used to view/log the plan. This establishes prescribed cardio content, not automatic machine data, live heart-rate capture or GPS recording.",["https://marketplace.trainheroic.com/workout-plan/program/kujat-program-1588104522"],["iOS","Android"],true),
    wearable:{status:"Not available",summary:"The checked integration guide documents Apple Health nutrition imports for Athlete Pro, not wearable workout, heart-rate or GPS recording. No dedicated watch or wearable-workout integration is described in that guide or the athlete product page. Not available follows WAI's documentary convention.",sourceUrls:["https://support.trainheroic.com/hc/en-us/articles/18156689314701-Does-TrainHeroic-support-integrations-with-other-apps","https://www.trainheroic.com/athlete/"],platforms:["iOS","Android"],checkedAt,evidenceClass:"Officially documented"},
    humanCheck:"The cardio plan is a separate paid purchase; free app access does not include it. Finder goals currently use app-level free access, not per-goal entitlement: review free-only Cardio suggestions before accepting this goal. Confirm plan/logging access. Apple Health nutrition imports do not establish wearable workout metrics; recording, sync and retention remain untested.",
  },
  "lift-league":{
    goalsToAdd:[],environmentsToAdd:[],source:"https://theliftleague.com/",
    supports:"The current site and Android store describe strength blocks, set/rep/weight logging and performance scores. They do not establish dedicated cardio programming, cardio recording or wearable connectivity; saved goals and settings are retained.",
    cardio:{status:"Not available",summary:"The current site/store describe strength blocks and set/rep/weight logging without dedicated cardio programming or recording. Not available follows WAI's documentary absence convention; this is not a device-tested absence or a judgment about strength training's conditioning effects.",sourceUrls:["https://theliftleague.com/","https://play.google.com/store/apps/details?id=com.theliftleague.app"],platforms:["Android"],checkedAt,evidenceClass:"Officially documented"},
    wearable:{status:"Not available",summary:"Watch apps and health-platform connections are not described in the checked current site/store scope. Not available uses WAI's documentary convention, not a device test. The Lift League and WAI share Turf King ownership.",sourceUrls:["https://theliftleague.com/","https://play.google.com/store/apps/details?id=com.theliftleague.app"],platforms:["Android"],checkedAt,evidenceClass:"Officially documented"},
    humanCheck:"Preserve shared-ownership disclosure and all saved owner values. Strength blocks, carries and performance scores do not by themselves establish a cardio plan or wearable capture. No new firsthand verification is claimed.",
  },
  jefit:{
    goalsToAdd:["Cardio"],environmentsToAdd:["Cardio machines"],source:"https://www.jefit.com/routines/246660/cardio-intervals-rowing-",
    supports:"JefitTeam's published Cardio Intervals: Rowing workout explicitly prescribes rowing-machine intervals. This supports a cardio purpose and cardio-machine setting, without establishing connected-rower measurements or native GPS recording.",
    cardio:finding("The JefitTeam library includes prescribed rowing-machine intervals; other routines include treadmill running. This is cardio workout content. The routine recommends observing heart rate with a watch/monitor but does not establish automatic machine data, GPS routes or native sensor capture.",["https://www.jefit.com/routines/246660/cardio-intervals-rowing-","https://www.jefit.com/routines/112064/lean-and-large"],["iOS","Android"]),
    wearable:finding("JEFIT documents Apple Watch and Wear OS workout logging, planned routines, interval/rest timers and real-time phone sync. That establishes watch interaction, not standalone GPS, measured rowing distance or identical sensor support across watch platforms. Watch-specific paid access is not established by this page.",["https://www.jefit.com/watch"],["iOS","Android"]),
    humanCheck:"Check exact routine/watch entitlement, recorded cardio fields, phone dependence and sync retention. Separate JefitTeam instruction from community routines and separate recommended external heart-rate observation from an automatic in-app sensor connection.",
  },
  strengthlog:{
    goalsToAdd:[],environmentsToAdd:[],source:"https://www.strengthlog.com/",
    supports:"StrengthLog explicitly supports cardio logging and statistics but describes itself as strength-first. This review retains saved goals/settings and updates wearable evidence to include current Apple Watch and Wear OS support.",
    cardio:finding("Cardio sessions, exercise instructions, history and performance statistics are documented. The publisher distinguishes this logger from a dedicated running/cycling app. Reviewed sources do not establish native GPS route recording or connected-machine metrics.",["https://www.strengthlog.com/"],["iOS","Android"],false),
    wearable:finding("Both Apple Watch and Wear OS are included in Free. Follow/edit workouts, weights, reps, sets and exercises, with rest notifications. The finished workout still needs review and saving on the phone. Watch logging does not establish standalone cardio GPS or sensor parity.",["https://www.strengthlog.com/"],["iOS","Android"],false),
    humanCheck:"Current official evidence adds Wear OS beyond the saved iOS-only finding. Verify phone final-saving and offline reconnection before relying on retained records. The site says offline workouts are not backed up until online; do not describe offline use as confirmed cloud retention.",
  },
  stronglifts:{
    goalsToAdd:[],environmentsToAdd:[],source:"https://stronglifts.com/app/",
    supports:"The checked current product page documents strength programming and Apple Watch logging, not dedicated cardio programming or recording. Saved goals, settings and pricing fields remain unchanged pending owner review of the free-tier discrepancy.",
    cardio:{status:"Not established",summary:"The owner reports manual cardio logging. The checked product/support pages do not establish dedicated cardio programming, automatic pace/distance capture or GPS. Cardio logging and active sensor tracking remain distinct; manual cardio fields need a direct app check.",sourceUrls:["https://stronglifts.com/app/"],platforms:["iOS","Android"],checkedAt:"2026-12-08",evidenceClass:"Officially documented"},
    wearable:finding("Apple Watch logs sets, rest alerts, heart rate and duration, and syncs to Apple Health. Official support says a prepared workout works away from the phone; the watch retains sets until the nearby iPhone saves them and supplies the next workout. Current support says Pro is required, with no free tier.",["https://stronglifts.com/app/","https://support.stronglifts.com/article/198-apple-watch-without-iphone","https://support.stronglifts.com/article/188-power-pack"],["iOS"],true),
    humanCheck:"Current access proposal corrects Pro pricing/no free tier. Owner requested a fresh hands-on review of paywall/upgrade prompts, manual cardio fields, watch actions, historical Power Pack versus Pro Lifetime treatment and data recovery. Docs explicitly list watch heart rate/timers/Health sync; automatic rep counting is not documented. Corporate-location claims still need verification.",
  },
  "alpha-progression":{
    goalsToAdd:[],environmentsToAdd:[],source:"https://alphaprogression.com/en/blog/alpha-progression-guide",
    supports:"The official guide includes cardio exercises and distance/duration records within a strength-focused logger. It documents Apple Health/Health Connect but explicitly no dedicated watch workout app; saved goals/settings remain unchanged.",
    cardio:finding("The exercise library includes cardio; manual distance/duration records include running. This establishes logging support, not native GPS or a prescribed endurance program. Strength endurance in the plan generator describes lifting rep targets, not running/cycling coaching.",["https://alphaprogression.com/en/blog/alpha-progression-guide"],["iOS","Android"]),
    wearable:finding("Optional Apple Health and Android Health Connect connections share supported workout/calorie, bodyweight and body-fat data. The guide explicitly says no dedicated Apple Watch or Wear OS workout app is available. Phone Live Activities/notifications are distinct from watch controls or live sensor recording.",["https://alphaprogression.com/en/blog/alpha-progression-guide"],["iOS","Android"]),
    humanCheck:"Confirm connector directions, tier access, field coverage and duplicates. No dedicated watch app is documented. CSV export is free; the publisher says account-based sync is needed to restore data after local loss. These are publisher claims, not tested recovery guarantees.",
  },
  hevy:{
    goalsToAdd:[],environmentsToAdd:[],source:"https://help.hevyapp.com/hc/en-us/articles/35382889578135-Exercise-Performance-Tracking-in-Library-Weight-Bodyweight-Cardio-and-Duration-Based-Exercises",
    supports:"Hevy documents cardio exercise records and pace/distance/time history. This supplemental review does not establish a cardio training plan, so it leaves the saved goal and setting classifications unchanged.",
    cardio:finding("Cardio exercise history includes best pace, longest distance and longest time. These are logged exercise statistics; the reviewed documentation does not establish native GPS routes or a cardio training plan.",["https://help.hevyapp.com/hc/en-us/articles/35382889578135-Exercise-Performance-Tracking-in-Library-Weight-Bodyweight-Cardio-and-Duration-Based-Exercises"],["Android","iOS"]),
    wearable:finding("Apple Watch and Wear OS workout logging are documented, including heart rate and calories. Compatible BLE sensors can also send heart rate to Hevy on iOS and Android when actively broadcasting. Wear OS excludes older Tizen-based Samsung watches; phone/watch versions and active connections matter.",["https://www.hevyapp.com/features/workout-log/","https://www.hevyapp.com/features/hevy-heart-rate/","https://help.hevyapp.com/hc/en-us/articles/34895840771479-WearOS-Watch-Compatibility-and-Syncing-Troubleshooting"],["iOS","Android"]),
    humanCheck:"Confirm watch/sensor entitlement, interrupted-session retention and sync on the chosen device. Do not interpret entered distance or live heart rate as measured GPS routes, machine data or a cardio program; saved goals/settings remain unchanged.",
  },
  boostcamp:{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://www.boostcamp.app/users/Tt0rF5-body-fat-loss-hiit",
    supports:"The community library includes a free six-week HIIT routine with timed runs, jogging and jumping jacks. This is limited user-published cardio content, not a claim that Boostcamp provides dedicated running coaching or that WAI assessed the program's quality or outcomes.",
    cardio:finding("A free user-published HIIT routine includes timed runs, jogging and jumping jacks. This establishes limited cardio instruction in the library, not GPS recording, verified outcomes or a professionally reviewed cardio program.",["https://www.boostcamp.app/users/Tt0rF5-body-fat-loss-hiit"],["iOS","Android"],false),
    wearable:finding("Free Apple Health and Android Health Connect sync exports completed workouts as strength sessions with date/duration and syncs bodyweight both ways. It does not import workouts or sync heart rate, calories or body fat. No Apple Watch app is documented; this is a health-platform connection, not watch recording.",["https://www.boostcamp.app/features/apple-health"],["iOS","Android"],false),
    humanCheck:"Owner review: Cardio is proposed on limited community-program evidence. The routine's efficacy and weight-loss targets were not assessed; no Fat burn goal is added from that user claim. Test sync/duplicate behavior; do not present health-platform export as live wearable capture.",
  },
  fitbod:{
    goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://help.fitbod.me/hc/en-us/articles/360006427673-Cardio-Recommendations",
    supports:"Fitbod adds cardio before or after strength workouts and sets its duration. Its Reduce Bodyweight and Improve Fitness goals allocate more cardio. These establish training purposes, not guaranteed weight-loss outcomes.",
    cardio:finding("Optional cardio recommendations choose from selected activities and assign duration before or after strength work. Reduce Bodyweight and Improve Fitness allocate more cardio. Health-platform imports are distinct from native GPS or connected-machine recording.",["https://help.fitbod.me/hc/en-us/articles/360006427673-Cardio-Recommendations"],["Android","iOS"],true),
    wearable:finding("Apple Watch supports workout logging and live heart rate; the iPhone starts and saves sessions. Wear OS supports set logging but final saving requires the Android phone. Live HR uses Apple Health on iOS or compatible BLE broadcasts on Android; the live-HR guide explicitly excludes Wear OS sensors. Wear OS phone-range guidance is contradictory.",["https://help.fitbod.me/hc/en-us/articles/360006499194-Apple-Watch","https://help.fitbod.me/hc/en-us/sections/35305345636375-Integrations","https://help.fitbod.me/hc/en-us/articles/39224086573207-Live-Heart-Rate-Tracking"],["iOS","Android"],true),
    humanCheck:"Verify phone-dependent final saving before relying on a watch. Official Wear OS instructions disagree on phone-range requirements; Apple Watch and live-HR guides also differ on calorie use. Do not promise standalone recording, Wear OS live HR or HR-driven workout adaptation. Exact cardio-machine/outdoor exercise scope needs separate confirmation.",
  },
  strong:{
    goalsToAdd:[],environmentsToAdd:[],source:"https://apps.apple.com/us/app/strong-workout-tracker-gym-log/id464254577",sourceClass:"App-store documented",
    supports:"Strong lists cardio exercises and duration-based workout logging within its strength-oriented tracker. This review leaves saved goals/settings unchanged rather than inferring a cardio training program from logging support.",
    cardio:{...finding("Cardio exercises and duration-based records can be included in user-created workouts. The reviewed store description does not establish a dedicated cardio plan, GPS route recorder or connected-machine measurements.",["https://apps.apple.com/us/app/strong-workout-tracker-gym-log/id464254577"],["iOS","Android"]),evidenceClass:"App-store documented"},
    wearable:finding("Apple Watch records/controls workouts, shows heart rate and calories, and can log without the iPhone after setup. Optional Live Sync reflects edits between watch and phone. Apple Health export needs app/system permissions and does not backfill historical sessions. Android watch support is not established.",["https://help.strongapp.io/article/222-strong-for-apple-watch","https://apps.apple.com/us/app/strong-workout-tracker-gym-log/id464254577","https://help.strongapp.io/article/212-apple-health-permissions"],["iOS"]),
    humanCheck:"Confirm watch-tier access and retained workouts after disconnection. Live Sync, standalone watch logging and Apple Health export are distinct. Do not infer a cardio training program or Android watch support; saved goals/settings remain unchanged.",
  },
  caliber:{
    goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://caliberstrong.com/",
    supports:"Caliber explicitly describes weight-loss goals and personalized strength/cardio programming through paid coaching. The app also supports activity records; free logging/imports and paid coaching have different scope. Outcomes were not independently verified.",
    cardio:finding("Paid coaching explicitly combines strength and cardio programming. Cardio records can be manually logged or imported; an older logging guide lists time, distance and calories, but does not establish today's manual-logging entitlement. Free Apple Health cardio imports are documented in the current iOS listing.",["https://caliberstrong.com/","https://caliberstrong.freshdesk.com/support/solutions/articles/48001152382-how-do-i-log-a-cardio-workout-","https://apps.apple.com/us/app/caliber-strength-training/id1482405410"],["iOS","Android"]),
    wearable:{...finding("The iOS store explicitly includes free Apple Health imports of cardio, steps and body stats from wearables/connected devices. This is health-platform data sharing, not a native Caliber watch logger or live heart-rate connection. The older help guide discusses Garmin via Apple Health; Android connector parity needs a current source.",["https://apps.apple.com/us/app/caliber-strength-training/id1482405410","https://caliberstrong.freshdesk.com/support/solutions/articles/48001257617-connected-apps-and-data-syncing-user-guide"],["iOS"],false),evidenceClass:"App-store documented"},
    humanCheck:"Separate free activity imports, manual cardio logging and paid coaching. Check present manual-logging entitlement and Android Health Connect support; the 2024 help guide still names Google Fit. Do not copy its public Garmin-privacy advice into user guidance or promise native/live watch recording.",
  },
  runpaceplan:{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://runpaceplan.com/app/",
    supports:"Running race plans and treadmill tools support a cardio training use case. Completed runs can be imported through read-only Android Health Connect; this does not establish native GPS recording or a watch app.",
    cardio:finding("Running plans, pace tools and completed-run imports. Health Connect can mark a planned run complete; native route recording and live sensor capture are not established by this source.",["https://runpaceplan.com/app/"],["Android","Web"]),
    wearable:finding("Android Health Connect imports completed runs. This can consume a record from another compatible recorder; it is not a dedicated watch app or proof of live watch metrics. Apple phone/tablet versions remain unreleased.",["https://runpaceplan.com/app/"],["Android"]),
    humanCheck:"Check import deduplication, run-to-plan assignment and retained metrics on a real supported device before claiming reliable tracking. No cardio-machine sensor connection is established.",
  },
  kinoku:{
    goalsToAdd:["Cardio"],environmentsToAdd:["Outdoors"],source:"https://kinoku.app/features",
    supports:"The publisher documents GPS runs with pace, splits and route maps, plus standalone Wear OS run recording. Core run recording and the watch app are free; advanced run analytics and zone training are Pro.",
    cardio:finding("Phone GPS recording with pace, splits, route map and audio cues. Core recording is free; advanced run analysis and zone training are Pro. Recording accuracy and recovery after interruption were not tested.",["https://kinoku.app/features"],["Android"],false),
    wearable:finding("Free Android/Wear OS watch app records runs without the phone, including pace, distance, splits and heart-rate summaries. Records sync when watch and phone reconnect; until then the run remains on the watch. No Apple Watch app is documented.",["https://kinoku.app/features/wear-os"],["Android"],false),
    humanCheck:"Verify supported watch models, GPS/heart-rate behavior, interrupted-run retention and reconnection sync. Publisher descriptions and screenshots are not firsthand test results.",
  },
  "active-quests":{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://activequests.app/",
    supports:"Outdoor walking and hiking quests record location check-ins and reward completion. This does not establish continuous route, pace, distance or heart-rate recording.",
    cardio:finding("Outdoor walking/hiking quests and GPS checkpoint check-ins support activity completion. Continuous workout recording, measured pace and heart-rate tracking are not established by the reviewed sources.",["https://activequests.app/","https://apps.apple.com/au/app/active-quests/id6745851751"],["iOS"],false),
    wearable:{status:"Not available",summary:"The reviewed official site and iPhone store description do not list a watch app or health-platform sync. Recorded as not available under WAI's documentary absence convention; no device test established technical absence.",sourceUrls:["https://activequests.app/","https://apps.apple.com/au/app/active-quests/id6745851751"],platforms:["iOS"],checkedAt,evidenceClass:"App-store documented"},
    humanCheck:"Owner-approved Cardio classification covers walking/hiking activity. Do not describe checkpoint completion as continuous route, pace, distance or heart-rate recording. Device-tested tracking and retention remain unverified.",
  },
  "peloton-app":{
    goalsToAdd:["Cardio"],environmentsToAdd:["Outdoors","Cardio machines"],source:"https://www.onepeloton.com/blog/peloton-apple-watch-fire-tv",
    supports:"Peloton documents outdoor running/walking and indoor Bike, Tread and Row workouts, with compatible watch recording and heart-rate connections. Exact device and membership access still matters.",
    cardio:finding("Outdoor classes document GPS route, distance, pace, elevation and splits. Indoor cardio classes and machine experiences depend on the selected membership and equipment; machine output is not established for every app-only setup.",["https://www.onepeloton.com/blog/peloton-digital-outdoor-features","https://www.onepeloton.com/blog/peloton-apple-watch-fire-tv"],["iOS","Android"]),
    wearable:finding("Peloton documents Apple Watch and compatible Wear OS Samsung/Pixel devices: outdoor run/walk recording without carrying a phone, plus indoor live heart rate and later profile sync. Device setup, permissions and membership scope apply; accuracy and sync reliability are untested.",["https://www.onepeloton.com/blog/peloton-apple-watch-fire-tv"],["iOS","Android"]),
    humanCheck:"Confirm current membership entitlement and exact supported watch models/OS. Do not promise cycling power/cadence or treadmill distance from a heart-rate connection alone.",
  },
  "apple-fitness-plus":{
    goalsToAdd:["Cardio"],environmentsToAdd:["Cardio machines"],source:"https://www.apple.com/apple-fitness-plus/",
    supports:"Fitness+ documents treadmill running, cycling and rowing workouts, with compatible Apple Watch or heart-rate accessories for live personal metrics. Subscription and hardware requirements apply.",
    cardio:finding("Subscription cardio instruction includes treadmill running, cycling, rowing and HIIT. Equipment depends on the workout. An instructional class does not establish connected-machine speed, distance, cadence or power capture.",["https://www.apple.com/apple-fitness-plus/"],["iOS"],true),
    wearable:finding("Apple Watch supplies live personal metrics; supported heart-rate earbuds and Bluetooth heart-rate monitors are additional options. Fitness+ can be used on iPhone without a watch. Heart rate is not proof of connected-machine data or recording accuracy.",["https://www.apple.com/apple-fitness-plus/"],["iOS"],true),
    humanCheck:"Check the chosen Apple hardware and workout workflow before claiming route, distance or machine metrics. Outdoor audio-workout scope is not added as a blanket Outdoors capability in this proposal.",
  },
  ifit:{
    goalsToAdd:["Cardio"],environmentsToAdd:["Cardio machines"],source:"https://apps.apple.com/us/app/ifit-workouts/id1274601042",sourceClass:"App-store documented",
    supports:"The store documents cardio programs for treadmill, bike, elliptical and rower, plus walking and HIIT. Connected-machine behavior depends on compatible hardware and membership.",
    cardio:{...finding("Trainer-led cardio and progressive running programs, with recorded workout statistics. Compatible machines can supply speed, incline or resistance control; scenic outdoor video does not establish native outdoor GPS recording.",["https://apps.apple.com/us/app/ifit-workouts/id1274601042"],["Android","iOS"],true),evidenceClass:"App-store documented"},
    wearable:finding("Apple Watch pairing supplies live heart rate and zones to select NordicTrack/ProForm equipment, with Apple Health workout sync. Setup requires compatible devices, permissions and notifications; ActivePulse adjustments are treadmill-specific. This does not establish standalone watch GPS recording.",["https://www3.ifit.com/en-gb/blog/connect/apple-watch-ifit-compatibility-is-here"],["iOS"],true),
    humanCheck:"Confirm the customer's machine, membership and Apple Watch compatibility. Do not infer outdoor recording from filmed outdoor routes or extend Apple Watch behavior to Android watches.",
  },
  "les-mills-plus":{
    goalsToAdd:["Cardio"],environmentsToAdd:["Cardio machines"],source:"https://www.lesmills.com/ondemand",
    supports:"LES MILLS+ documents cardio and HIIT classes; the Premium catalog includes cycling. Its indoor-cycling guide explicitly requires a stationary bike.",
    cardio:finding("Cardio, HIIT and stationary-bike classes help users do cardio. Premium includes cycle workouts; Base has a limited selection. Strava receives workout names and duration for cardio classes, not measured heart rate or machine metrics.",["https://www.lesmills.com/ondemand","https://support.lesmillsondemand.com/support/solutions/articles/6000242221-indoor-cycling-classes"],["Android","iOS","Web"],true),
    wearable:{status:"Not available",summary:"Direct wearable capture is not listed in the reviewed sources, and the Strava guide explicitly says LES MILLS+ does not capture heart rate. Its export sends class names/duration; a watch can record separately and create a duplicate Strava activity. Not available uses WAI's documentary convention, not a device-tested absence.",sourceUrls:["https://lesmillsondemand.freshdesk.com/support/solutions/articles/6000285944-connecting-les-mills-to-strava"],platforms:["Android","iOS","Web"],checkedAt,evidenceClass:"Officially documented"},
    humanCheck:"Check current membership and Strava setup. Separate wearable recordings are not native LES MILLS+ sensor tracking; Strava has no historical backfill and may contain duplicate or partially watched sessions.",
  },
  bodi:{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://www.bodi.com/products/bodi-subscription",
    supports:"The paid subscription includes structured HIIT, cardio and dance-cardio workouts alongside other training. This is a cardio exercise purpose independent of whether a watch is used.",
    cardio:finding("Structured home cardio, HIIT and dance-cardio programs are included in the subscription. Current watch support does not establish native route, connected-machine metrics or recording accuracy.",["https://www.bodi.com/products/bodi-subscription","https://www.bodi.com/blog/stream-beachbody-demand-tv"],["Android","iOS","Web"],true),
    wearable:{...finding("The current US App Store listing includes Apple Watch and Apple Health integration; release notes describe watch playback controls and added program support. This is a specific Apple-device connection, not universal wearable support or standalone GPS recording. Actual operation and free-tier watch access remain untested.",["https://apps.apple.com/us/app/bodi-fitness-home-workouts/id1031660123","https://faq.bodi.com/us/en/help?a=Supported-Apple-Watch-Devices-for-BODi---id--MazdCPp7RuSdxxX9Y6oQYg"],["iOS"],true),evidenceClass:"App-store documented"},
    humanCheck:"Owner requested a deeper product review: app identity, programming/authorship, subscription value, supplement promotion and sales pressure. Current subscription page offers a quarterly trial; US iOS separately advertises 120+ free samples. Verify that access in-app, along with watch/device/program eligibility and data retention. Brand history is not evidence of product quality.",
  },
  "nike-training-club":{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/nike-training-club/id301521403",sourceClass:"App-store documented",
    supports:"The current store description documents free conditioning, high-intensity interval and sprint-interval workouts. Cardio support comes from those workouts, not from assigning Nike Run Club's separate running recorder to NTC.",
    cardio:{...finding("Free conditioning, HIIT and sprint-interval instruction, with completed-workout history. Runs recorded in the separate Nike Run Club app can appear in NTC history; this does not make NTC a native GPS running recorder.",["https://apps.apple.com/us/app/nike-training-club/id301521403"],["Android","iOS"],false),evidenceClass:"App-store documented"},
    wearable:{...finding("The iOS listing documents Apple Watch movement controls, heart rate and calorie display, plus Apple Health workout/heart-rate sync. Nike distinguishes NTC watch prompts from the separate Nike Run Club running app. Android watch parity and standalone NTC route recording are not established.",["https://apps.apple.com/us/app/nike-training-club/id301521403","https://www.nike.com/apple-watch/"],["iOS"],false),evidenceClass:"App-store documented"},
    humanCheck:"Check regional content availability, current watch setup and workout retention. Do not import Nike Run Club's GPS capabilities into NTC's own feature claims.",
  },
  freeletics:{
    goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/freeletics-workouts-fitness/id654810212",sourceClass:"App-store documented",
    supports:"Freeletics explicitly offers weight-loss-focused training plans and cardio including running, cycling, rowing and bodyweight HIIT. These are documented training purposes, not verified outcomes. Free content and paid Coach differ.",
    cardio:{...finding("The free offer includes bodyweight HIIT; the paid Coach description includes running, cycling and rowing options and weight-loss-focused plans. Workout purpose does not establish which devices record metrics or that a weight-loss result will occur.",["https://apps.apple.com/us/app/freeletics-workouts-fitness/id654810212"],["Android","iOS"]),evidenceClass:"App-store documented"},
    wearable:finding("Apple Watch can control a workout started on a nearby iPhone. Freeletics' help page explicitly excludes heart-rate monitoring, live calories, phone-free run tracking and standalone functionality in this watch app. Coach access is paid; Apple Health/Health Connect are separate data connections.",["https://help.freeletics.com/hc/en-us/articles/4402770222866-How-to-train-with-the-Apple-Watch","https://help.freeletics.com/hc/en-us/articles/360016992140-Connect-Freeletics-with-Health-Connect"],["iOS"],true),
    humanCheck:"Distinguish watch remote controls from sensors or standalone recording. Confirm which cardio modalities and logging functions are available on the selected tier and phone platform; do not infer cardio-machine support from a generic gym-machines label.",
  },
  sweat:{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/sweat-fitness-app-for-women/id1049234587",sourceClass:"App-store documented",
    supports:"The subscription includes cardio, HIIT and circuit workouts. Documented cardio instruction supports this purpose independently of the selected recording device.",
    cardio:finding("Cardio sessions include low-intensity activity and HIIT. The phone app offers activity/session timers; workout instruction does not establish connected-machine metrics or native route recording.",["https://support.sweat.com/hc/en-us/articles/360001610515-How-do-I-navigate-the-Sweat-app"],["Android","iOS"],true),
    wearable:finding("Apple Watch guides supported sessions with exercise prompts, videos and haptics. LISS/HIIT sessions record heart rate, calories, steps and distance. Guided Runs and some follow-along programs are unavailable on watch; completed workouts may require refreshing the phone app to update goals.",["https://support.sweat.com/hc/en-us/articles/115007208168-Apple-Watch"],["iOS"],true),
    humanCheck:"Test supported programs, permissions, distance accuracy and completion sync. Watch guidance and distance reporting do not establish native GPS routes, machine connections or Android watch parity.",
  },
  centr:{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://help.centr.com/en-US/what-is-centr-coach-and-how-does-it-work-5977034",
    supports:"Subscription training includes HIIT, boxing, MMA and hybrid conditioning alongside strength and other disciplines. Those workouts support a cardio purpose without establishing a particular cardio machine or outdoor recorder.",
    cardio:finding("Subscription conditioning includes HIIT, boxing and hybrid workouts. Class and plan availability does not establish native GPS, connected-machine metrics or exercise measurement accuracy.",["https://help.centr.com/en-US/what-is-centr-coach-and-how-does-it-work-5977034"],["Android","iOS"],true),
    wearable:finding("Centr documents an Apple Health/HealthKit connection with a paired iPhone and Apple Watch for heart rate, calories, duration and activity records. Workouts start on the phone; the guide describes Apple Workout detection or manual recording. This is not proof of standalone Centr watch coaching or GPS.",["https://help.centr.com/en-US/how-do-i-connect-my-apple-watch-3233662"],["iOS"],true),
    humanCheck:"Confirm which metrics actually appear in Centr versus Apple Health, recording direction, duplicate handling and interruptions. Do not assume a native standalone watch app from HealthKit connectivity.",
  },
  "alo-wellness-club":{
    goalsToAdd:["Cardio"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/alo-wellness-club/id601617403",sourceClass:"App-store documented",
    supports:"The current store listing describes free cardio, HIIT and dance classes, with an account required. This establishes a cardio exercise purpose, not measured cardio tracking.",
    cardio:{...finding("Free cardio, HIIT and dance instruction with class/program access. The listing does not establish native route recording, connected-machine data or live heart-rate measurement.",["https://apps.apple.com/us/app/alo-wellness-club/id601617403"],["iOS","Web"],false),evidenceClass:"App-store documented"},
    wearable:{...finding("The current iOS store listing includes Apple Watch compatibility. It does not describe the watch's controls, recorded metrics, sync behavior or independent recording. Compatibility alone should not be presented as verified cardio sensor tracking.",["https://apps.apple.com/us/app/alo-wellness-club/id601617403"],["iOS"],false),evidenceClass:"App-store documented"},
    humanCheck:"Open the watch experience to establish what it actually does and whether records persist and sync. Retain the compatibility claim without inventing heart rate, GPS, controls or recording behavior.",
  },
  shred:{
    goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://apps.apple.com/us/app/shred-fitness-gym-workouts/id1439828095",sourceClass:"App-store documented",
    supports:"The store explicitly includes weight-loss goals and indoor cardio; official classes include HIIT and dance cardio. These describe training purposes, not guaranteed outcomes or connected-machine capture.",
    cardio:finding("HIIT, dance cardio and conditioning workouts support cardio training. Free access has a limited library and basic tracking; paid plans add personalized programming. Indoor cardio alone does not identify supported cardio machines.",["https://www.shred.app/","https://www.shred.app/pricing"],["Android","iOS"]),
    wearable:{...finding("The iOS listing describes Apple Watch heart rate, workout controls and sync, with Apple Health activity/calorie data. Official pricing places Apple Watch integration in paid plans. Standalone GPS and Android watch parity are not established.",["https://apps.apple.com/us/app/shred-fitness-gym-workouts/id1439828095","https://www.shred.app/pricing"],["iOS"],true),evidenceClass:"App-store documented"},
    humanCheck:"Test watch-to-phone sync and retained workouts on the selected plan. Do not award paid watch support to free-only users or interpret generic indoor cardio as connected-machine support.",
  },
  sworkit:{
    goalsToAdd:["Cardio","Fat burn"],environmentsToAdd:[],source:"https://sworkit.com/get-started/sworkit-user-guide",
    supports:"The official guide explicitly addresses weight loss and endurance, with Cardio workouts and Leaner/Fitter training plans. These establish intended training purposes, not verified outcomes.",
    cardio:finding("Adjustable cardio sessions and structured Leaner/Fitter plans support endurance and weight-loss goals with little or no equipment. Workout statistics do not establish native GPS routes or connected-machine measurements.",["https://sworkit.com/get-started/sworkit-user-guide"],["Android","iOS","Web"]),
    wearable:finding("Sworkit's published FAQ describes wearable connections through Apple Health, Google Fit and Fitbit, naming multiple watch brands. The article is dated February 2023; current connector availability, data direction and metric coverage need confirmation. This does not establish native watch controls or standalone GPS.",["https://sworkit.com/faq/does-sworkit-connect-to-wearable-devices-and-other-apps"],["iOS","Android"]),
    humanCheck:"The integration guide is dated 2023: verify current health connectors, supported metrics, import/export direction, membership entitlement and duplicate handling. Do not treat the broad device list as tested current compatibility.",
  },
};

export function getCardioResearchProposal(saved:AppRecord):AppRecord|undefined {
  const update=cardioResearchUpdates[saved.id];
  if(!update)return undefined;
  const proposed=structuredClone(saved);
  const claims=new Map((saved.factClaims??[]).map(claim=>[claim.field,claim]));
  for(const [field,additions] of [["goals",update.goalsToAdd],["supportedTrainingEnvironments",update.environmentsToAdd]] as const){
    // Never turn unsupported retained values into supported facts through an addition.
    if(isFactual(saved)&&saved[field].length&&!supportedFact(saved,field))continue;
    const next=[...new Set([...saved[field],...additions])];
    if(next.length===saved[field].length)continue;
    proposed[field]=next;
    const prior=currentClaim(saved,field);
    const claim:FactClaim={field,status:update.sourceClass??"Officially documented",value:next,statement:update.supports,
      url:field==="supportedTrainingEnvironments"?(update.environmentSource??update.source):update.source,checkedAt:update.checkedAt??checkedAt,context:`Supplemental public-source review only; no workout/device test. Retained values keep their prior scope${prior?`; prior check ${prior.checkedAt}: ${prior.url}`:"; legacy facts were not reverified"}.`.slice(0,500)};
    claims.set(field,claim);
  }
  proposed.factClaims=[...claims.values()];
  // Keep all other feature findings, owner fields and status/publication gates intact.
  const audit=saved.adjacentFeatureEvidence ?? publicCatalogRecord(saved).adjacentFeatureEvidence;
  if(audit)proposed.adjacentFeatureEvidence={...audit,ownerEdited:true,features:{...audit.features,Cardio:update.cardio,"Wearable integration":update.wearable},sourcesChecked:[...new Set([...audit.sourcesChecked,...update.cardio.sourceUrls,...update.wearable.sourceUrls])]};
  return proposed;
}
