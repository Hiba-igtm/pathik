import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import taxilaIntro from "@/assets/audio/taxila intro.mp3";
//import taxiladialogue1 from "@/assets/audio/td1.mp3";
//import taxiladialogue2 from "@/assets/audio/td2.mp3";
//import taxilachoice1 from "@/assets/audio/tc1.mp3";
//import taxilachoice2 from "@/assets/audio/tc2.mp3";
//import taxilaquestion1 from "@/assets/audio/tq1.mp3";
import dakshinapathIntro from "@/assets/audio/dakshinapath intro.mp3";
import pubbantapathIntro from "@/assets/audio/pubbantapath intro.mp3";
import apparantapathIntro from "@/assets/audio/apparantapath intro.mp3";
import tapToLearnMore from "@/assets/audio/learnmore.mp3";
import { useEffect, useMemo, useState, useRef } from "react";
import { ROUTES, type RouteId, type Stop, type Route as RouteData } from "@/lib/routes-data";
import { useNarrator } from "@/hooks/use-narrator";
import indiaMap from "@/assets/glowing route map.mp4";
//import scholarCharacter from "@/assets/scholar.png";
import { useCharacter } from "@/hooks/useCharacter";
import { Avatar } from "@/components/game/Avatar";
import UttarapathTreasureGame from "@/components/game/UttarapathGame3";
import boy1Animation from "@/assets/boy1 curious excitement.webm";
import boy2Animation from "@/assets/boy2 curious excitement.webm";
import girl1Animation from "@/assets/girl1 curious excitement.webm";
import girl2Animation from "@/assets/girl2 curious excitement.webm";
import uttarapathIntroVideo from "@/assets/through gateway.mp4";
import boy1Intro from "@/assets/traditional boy1.png";
import boy2Intro from "@/assets/modern boy2.png";
import girl1Intro from "@/assets/traditional girl1.png";
import girl2Intro from "@/assets/modern girl2.png";
import scholarAnimation from "@/assets/scholar speaking.webm";
import age34Img from "@/assets/activity1.jpg";
import age56Img from "@/assets/activity2.png";
import age78Img from "@/assets/activity3.jpg";
import closedPalm from "@/assets/glowing palm leaf scroll closed.png";
import palmOpenVideo from "@/assets/palm leaf scroll vid.mp4";
import mathuraHeritageVideo from "@/assets/mathura heritage moment.mp4";
import beginWalkingBtn from "@/assets/begin walking!.png";
import continueBtn from "@/assets/continuebutton.png";
import taxilachoice from "@/assets/whatwouldyouliketosee.mp4";
import taxilaStudy from "@/assets/university choice vid.mp4";
import taxilaMarket from "@/assets/market choice video.mp4";
import studyBtn from "@/assets/the great  university button.png";
import marketBtn from "@/assets/the market button.png";
import taxilaRetentionVideo from "@/assets/question.mp4";
import answer1Img from "@/assets/BOOKS, SCROLLS AND STARS.png";
import answer2Img from "@/assets/COOKING POTS AND SPICES.png";
import answer3Img from "@/assets/FISHING NETS AND BOATS.png";
import scholarHoldingTablet from "@/assets/scholar holds tablet up.webm";
import scholarWaving from "@/assets/scholar waves bye.webm";
import scholarHandsdown from "@/assets/scholar puts hands down.webm";
import mathuraSpeak from "@/assets/sculptor speaking.webm";
import mathuraHold from "@/assets/holds up lotus.webm";
import mathuraDown from "@/assets/sculptor puts hands down.webm";
import mathuraChoiceVideo from "@/assets/mathura choice video.mp4";
import mathuraTempleVideo from "@/assets/mathura temple choice video.mp4";
import mathuraSculptorVideo from "@/assets/mathura sculpting choice videos.mp4";
import mathuraQuestionVideo from "@/assets/mathura question board.mp4";
import lotusToken from "@/assets/lotus motif glowing (1).png";
import templeBtn from "@/assets/the temple.png";
import sculptorBtnMathura from "@/assets/sculptor_.png";
import type { RefObject } from "react";
import mathuraAnswer1 from "@/assets/FIELDS OF COTTON.png";
import mathuraAnswer2 from "@/assets/BEAUTIFUL STONE SCULPTURES.png";
import mathuraAnswer3 from "@/assets/GREAT SAILING SHIPS.png";

import coppercoin from "@/assets/copper coin token.png"
import kausambiSpeak from "@/assets/river merchant speaks.webm";
import kausambiHold from "@/assets/takes out token.webm";
import kausambiDown from "@/assets/river merchant puts handdown.webm";
// Kausambi choice videos
import kausambiChoiceVideo from "@/assets/kausambipicking choice.mp4";
import kausambitradeVideo from "@/assets/kch1 market scene.mp4";
import kausambiMonestryVideo from "@/assets/kch2 monastery sc.mp4";
import kausambiQuestionVideo from "@/assets/kausambi questions vid.mp4";

// Kausambi choice buttons
import kausambitradeBtn from "@/assets/trading post.png";
import kausambiMonestryBtn from "@/assets/monastery.png";

// Kausambi retention answer images
import kausambiAnswer1 from "@/assets/Two rivers meeting.png";
import kausambiAnswer2 from "@/assets/a tall snow mountain.png";
import kausambiAnswer3 from "@/assets/a golden desert.png";
// Pataliputra videos
import pataliputraChoiceVideo from "@/assets/ptl choice scrn.mp4";
import pataliputraPalaceVideo from "@/assets/pch1 palace.mp4";
import pataliputraGardensVideo from "@/assets/pch2 palace gardens.mp4";
import pataliputraQuestionVideo from "@/assets/ptl question board.mp4";
import pataliputraFarewellVideo from "@/assets/ptl farewell.mp4";

// Pataliputra choice buttons
import palaceBtn from "@/assets/the palace.png";
import gardensBtn from "@/assets/royal gardens.png";

// Pataliputra answers
import pataliputraAnswer1 from "@/assets/messages of peace and Kindness.png";
import pataliputraAnswer2 from "@/assets/maps of trade routes.png";
import pataliputraAnswer3 from "@/assets/food and spices.png";

// Pataliputra minister animations and token
import pataliputraMinisterSpeak from "@/assets/minister talks.webm";
import pataliputraMinisterHold from "@/assets/minister token raise.webm";
import pataliputraMinisterDown from "@/assets/minister lowers hand.webm";
import pataliputraWaves from "@/assets/minister waves bye.webm";

import boy1 from "@/assets/boy1 (1).png";
import boy2 from "@/assets/boy2 (1).png";
import girl1 from "@/assets/girl1 (1).png";
import girl2 from "@/assets/girl2.png";
import { stopBackgroundMusic } from "@/lib/backgroundMusic";
const scholarAnimations: Record<
  string,
  { speak: string; hold: string; down: string }
> = {
  taxila: {
    speak: scholarAnimation,
    hold: scholarHoldingTablet,
    down: scholarHandsdown,
  },
  mathura: {
    speak: mathuraSpeak,
    hold: mathuraHold,
    down: mathuraDown,
  },
  kausambi: {
    speak: kausambiSpeak,
    hold: kausambiHold,
    down: kausambiDown,
  },
    pataliputra: {
    speak: pataliputraMinisterSpeak,
    hold: pataliputraMinisterHold,
    down: pataliputraMinisterDown,
  },
};
const getIntroCharacter = (characterId?: string) => {
  switch (characterId) {
    case "boy1":
      return boy1Intro;

    case "boy2":
      return boy2Intro;

    case "girl1":
      return girl1Intro;

    case "girl2":
      return girl2Intro;

    default:
      return boy1Intro;
  }
};
const getCharacterVideo = (characterId?: string) => {
  switch (characterId) {
    case "boy1":
      return boy1Animation;

    case "boy2":
      return boy2Animation;

    case "girl1":
      return girl1Animation;

    case "girl2":
      return girl2Animation;

    default:
      return boy1Animation;
  }
};
const getRouteIntroVideo = (routeId: string) => {
  switch (routeId) {
    case "uttarapath":
      return uttarapathIntroVideo;

    //case "dakshinapath":
      //return dakshinapathIntroVideo;

    //case "pubbantapath":
      //return pubbantapathIntroVideo;

    //case "aparantapath":
      //return aparantapathIntroVideo;

    default:
      return indiaMap;
  }
};


export const Route = createFileRoute("/journey/$routeId")({
  head: ({ params }) => {
    const r = ROUTES[params.routeId as RouteId];
    return {
    meta: [
  { title: r ? `${r.name} — ${r.tagline} — Yatra` : "Journey — Yatra" },
],
    };
  },
  component: JourneyPage,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background p-8 text-center">
      <div>
        <p className="mb-4 text-lg">That route is not in our story.</p>
        <Link to="/select" className="rounded-full bg-primary px-6 py-3 text-primary-foreground">
          Back to map
        </Link>
      </div>
    </div>
  ),
  loader: ({ params }) => {
    if (!(params.routeId in ROUTES)) throw notFound();
    return null;
  },
});

type Phase =
  | { kind: "intro" }
  | { kind: "travel"; fromStopIndex: number; toStopIndex: number }
  | { kind: "interlude"; beforeStopIndex: number }
  | { kind: "stop"; stopIndex: number; step: StopStep }
  | { kind: "diary"; stopIndex: number }
  | { kind: "complete" }
  | { kind: "finalFarewell" }
  | { kind: "activities" };

type StopStep =
  | "arrival"
  | "greet"
  | "heritage"
  | "video"
  | "retention"
  | "goodbye"
  | "token"
  | "scholar";
function JourneyPage() {
  const params = Route.useParams();
  const character = useCharacter();

  const route = ROUTES[params.routeId as RouteId];

if (!route) {
  return null;
}

const [phase, setPhase] = useState<Phase>({ kind: "intro" });
const [showTreasureGame, setShowTreasureGame] = useState(false);
const [collected, setCollected] = useState<
  { name: string; image: string }[]
>([]);
const [selectedCharacter, setSelectedCharacter] = useState<any>(null);
  const goToStop = (i: number) => {
    setPhase({
    kind:"stop",
    stopIndex:i,
    step:"arrival"
})
  };
const onStopComplete = (i: number) => {
  const nextIndex = i + 1;

  if (nextIndex < route.stops.length) {
    setPhase({
      kind: "travel",
      fromStopIndex: i,
      toStopIndex: nextIndex,
    });
  } else {
    // After Pataliputra, travel to the fifth map position.
    setPhase({
      kind: "travel",
      fromStopIndex: i,
      toStopIndex: route.stops.length,
    });
  }
};


 const advanceFromDiary = (i: number) => {
  if (i + 1 < route.stops.length) {
    setPhase({
      kind: "travel",
      fromStopIndex: i,
      toStopIndex: i + 1,
    });
  } else {
    setPhase({
      kind: "complete",
    });
  }
};

const addToken = (name: string, image: string) => {
  setCollected((c) =>
    c.some((t) => t.name === name)
      ? c
      : [...c, { name, image }]
  );
};
useEffect(() => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("selectedCharacter");

    if (saved) {
      setSelectedCharacter(JSON.parse(saved));
    }
  }
}, []);

if (showTreasureGame) {
  return <UttarapathTreasureGame />;
}


const characterImage =
  selectedCharacter?.characterId === "boy1"
    ? boy1
    : selectedCharacter?.characterId === "boy2"
    ? boy2
    : selectedCharacter?.characterId === "girl1"
    ? girl1
    : selectedCharacter?.characterId === "girl2"
    ? girl2
    : boy1;
  if (phase.kind === "intro") {
  return (
    <IntroScreen
      route={route}
      onStart={() => {
        goToStop(0);
      }}
    />
  );
}

return (
  <main className="min-h-screen bg-background text-foreground">
    <TopBar route={route} collected={collected} />

    {phase.kind === "interlude" && (
      <InterludeScreen
        route={route}
        interlude={route.stops[phase.beforeStopIndex].interlude!}
        onContinue={() => goToStop(phase.beforeStopIndex)}
      />
    )}

    {phase.kind === "stop" && (
      <StopScreen
        key={phase.stopIndex}
        route={route}
        stopIndex={phase.stopIndex}
        step={phase.step}
       character={selectedCharacter}
        setStep={(step) =>
          setPhase({
            kind: "stop",
            stopIndex: phase.stopIndex,
            step,
          })
        }
        onTokenCollected={addToken}
        onComplete={() => onStopComplete(phase.stopIndex)}
      />
    )}
{phase.kind === "travel" && (
  <TravelScreen
  key={`${phase.fromStopIndex}-${phase.toStopIndex}`}
  route={route}
  fromIndex={phase.fromStopIndex}
  toIndex={phase.toStopIndex}
  character={selectedCharacter}
  isFinalDestination={phase.toStopIndex >= route.stops.length}
  onArrive={() => {
    if (phase.toStopIndex >= route.stops.length) {
      setPhase({ kind: "finalFarewell" });
    } else {
      goToStop(phase.toStopIndex);
    }
  }}
/>
)}

    {/* Keep your travel, diary, complete, activities screens here */}
  </main>
);
}
function TopBar({
  route,
  collected,
}: {
  route: RouteData;
  collected: { name: string; image: string }[];
}) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3">
        <Link to="/select" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <span aria-hidden>←</span> Map
        </Link>
        <div className="flex items-center gap-2">
          <span className="block h-3 w-3 rounded-full" style={{ backgroundColor: route.hex }} />
          <span className="font-bold">{route.name}</span>
        </div>
        <div
  className="flex max-w-[45vw] items-center gap-1 overflow-x-auto sm:max-w-none sm:gap-1.5"
  aria-label="Treasures collected"
>
          {route.stops.map((s) => (
            <span
              key={s.id}
              className={`grid h-8 w-8 place-items-center rounded-full border-2 text-base transition ${
                collected.some((t) => t.name === s.token.name) ? "bg-secondary border-foreground scale-100" : "bg-muted border-border opacity-40"
              }`}
              title={s.token.name}
            >
{(() => {
  const token = collected.find(
    (t) => t.name === s.token.name
  );

  return token ? (
    <img
      src={token.image}
      alt={token.name}
      className="h-6 w-6 object-contain"
    />
  ) : (
    "·"
  );
})()}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}

//function NarratorButton({ text, label = "Read aloud" }: { text: string; label?: string }) {
  //const { speak, stop, isSpeaking, isLoading } = useNarrator();
  //return (
    //<button
      //onClick={() => (isSpeaking ? stop() : speak(text))}
      //className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-card px-3 py-1.5 text-xs font-medium shadow-sm hover:bg-secondary"
      //aria-label={label}
    //>
      //<span aria-hidden>{isSpeaking ? "⏸" : isLoading ? "⋯" : "🔊"}</span>
      //{isSpeaking ? "Stop" : isLoading ? "Loading…" : label}
    //</button>
  //);
//}



 function IntroScreen({
  route,
  onStart,
}: {
  route: RouteData;
  onStart: () => void;
}) {
const [videoFinished, setVideoFinished] = useState(false);
const [currentDot, setCurrentDot] = useState(0);
const [showButton, setShowButton] = useState(false);

const audioRef = useRef<HTMLAudioElement | null>(null);
const videoRef = useRef<HTMLVideoElement | null>(null);


useEffect(() => {
  if (!videoFinished) return;

  let index = 0;

  const timer = setInterval(() => {
    index++;

    if (index >= route.pathDots.length) {
  clearInterval(timer);
  return;
}

    setCurrentDot(index);
  }, 1200);

  return () => clearInterval(timer);
}, [videoFinished]);
return (
  <section className="fixed inset-0 z-[99999] w-full h-[100dvh] overflow-hidden bg-black">
    {/* Full-screen intro video */}
   <video
  ref={videoRef}
  src={getRouteIntroVideo(route.id)}
  autoPlay
  playsInline
  preload="auto"
className="absolute inset-0 w-full h-full object-cover"
style={{
  objectFit: "cover",
  objectPosition: "center bottom",
}}
  onEnded={() => {
    setVideoFinished(true);
    setShowButton(true);
  }}
/>

    {/* Begin Walking button */}
    {showButton && (
  <div className="fixed inset-0 z-[10001] pointer-events-none">
    
      <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 pointer-events-auto">
        <button onClick={onStart}>
          <img
            src={beginWalkingBtn}
            alt="Begin Walking"
          className="w-[clamp(110px,22vw,280px)] h-auto object-contain"
          />
         </button>
      </div>
    </div>
  )}
  </section>
);
}

function InterludeScreen({
  route,
  interlude,
  onContinue,
}: {
  route: RouteData;
  interlude: { title: string; narration: string; emoji: string };
  onContinue: () => void;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-3xl border-4 border-border bg-card p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 grid h-24 w-24 place-items-center rounded-full bg-secondary text-6xl animate-shimmer" style={{ color: route.hex }}>
          {interlude.emoji}
        </div>
        <h2 className="mb-3 text-2xl font-bold" style={{ color: route.hex }}>
          {interlude.title}
        </h2>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-foreground/90">{interlude.narration}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
       <button
  onClick={onContinue}
  className="transition-transform hover:scale-105"
>
  <img
    src={continueBtn}
    alt="Continue"
    className="w-56 h-auto"
  />
</button>
        </div>
      </div>
    </section>
  );
}

function StopScreen({
  route,
  stopIndex,
  step,
  setStep,
  onTokenCollected,
  onComplete,
  character,
}: {
  route: RouteData;
  stopIndex: number;
  step: StopStep;
  setStep: (s: StopStep) => void;
onTokenCollected: (
  name: string,
  image: string
) => void;
  onComplete: () => void;
  character: any;
}) {
  const stop = route.stops[stopIndex];

const scholar = scholarAnimations[stop.id] ?? {
  speak: scholarAnimation,
  hold: scholarHoldingTablet,
  down: scholarHandsdown,
};
const [showHandsDown, setShowHandsDown] = useState(false);
const [showTablet, setShowTablet] = useState(false);
const [showContinue, setShowContinue] = useState(false);const videoRef = useRef<HTMLVideoElement | null>(null);
const [taxilaVideoEnded, setTaxilaVideoEnded] =
  useState(
    stop.id !== "taxila" &&
    stop.id !== "mathura" &&
    stop.id != "kausambi"
  );
const [showScholar, setShowScholar] = useState(false);

useEffect(() => {
  setShowScholar(false);
}, [stopIndex]);

const [keepScholarVisible, setKeepScholarVisible] = useState(false);
useEffect(() => {
  setShowScholar(false);

  const timer = setTimeout(() => {
    setShowScholar(true);
  }, 10000); // 3 seconds

  return () => clearTimeout(timer);
}, [stopIndex]);
useEffect(() => {
  setTaxilaVideoEnded(
    stop.id !== "taxila" &&
    stop.id !== "mathura" &&
    stop.id !== "kausambi"
  );
}, [stop.id]);
const [showVideoContinue, setShowVideoContinue] = useState(false);
 return (
  <div className="space-y-4">

    {/* Scene */}
<div
  className={
  stop.id === "taxila" ||
  stop.id === "mathura" ||
  stop.id === "kausambi" ||
  stop.id === "pataliputra"
    ? "journey-fullscreen relative w-full h-[100dvh] overflow-hidden"
    : "relative mx-auto w-full max-w-5xl min-h-[80vh] overflow-hidden rounded-3xl border-4 border-border shadow-2xl"
}
>
{stop.video ? (
  <>
    <video
      ref={videoRef}
      src={stop.video}
      autoPlay
      playsInline
  className={
  stop.id === "taxila" ||
  stop.id === "mathura" ||
  stop.id === "kausambi" ||
  stop.id === "pataliputra"
    ? "fixed inset-0 w-screen h-screen object-cover"
    : "absolute inset-0 w-screen h-screen object-cover"
}
style={{
  objectFit: "cover",
  objectPosition: "center bottom",
}}
      onEnded={() => {
        setShowVideoContinue(true);
      }}
    />

    {showVideoContinue && (
  <div className="journey-action fixed bottom-8 right-8 z-[10050]">
    <PrimaryButton
      onClick={() => {
        setShowVideoContinue(false);
        setStep("heritage");
      }}
    />
  </div>
)}
  </>
) : (
  <img
    src={stop.scene}
    alt=""
    className="absolute inset-0 h-full w-full object-cover"
  />
)}
{step !== "video" && step !== "token" && (
  <div className="journey-character">
    <video
  src={getCharacterVideo(character?.characterId)}
  autoPlay
  loop
  muted
  playsInline
  className="!h-[50.333dvh] !w-auto !max-w-none object-contain"
  style={{
    height: "50.333dvh",
    width: "auto",
    maxHeight: "50.333dvh",
    maxWidth: "none",
  }}
/>
  </div>
)}
{showScholar &&
  step !== "goodbye" &&
  step !== "token" &&
  step !== "scholar" && (
 <div
  className="journey-scholar"
  style={{
    right: "30px",
    bottom: "0px",
    zIndex: 10,
  }}
>
<video
  key={`${stop.id}-${scholar.speak}`}
  src={scholar.speak}
  autoPlay
  loop
  muted
  playsInline
  className="!h-[50.333dvh] !w-auto !max-w-none object-contain"
  style={{
    height: "50.333dvh",
    width: "auto",
    maxHeight: "50.333dvh",
    maxWidth: "none",
  }}
/>
  </div>
)}
        {/* Taxila characters ONLY */}
        {stop.id === "taxila" && (
         <>
  {/*
  <img
    src={scholarCharacter}
    className="absolute left-6 bottom-4 h-36 w-auto"
    style={{ transform: "translateX(20px)" }}
  />
  */}
</>
        )}



<div className="absolute top-4 right-4 rounded-2xl bg-card/95 px-4 py-2">          <p className="text-xs uppercase">
            Stop {stopIndex + 1} of {route.stops.length}
          </p>
          <h2 className="text-2xl font-bold" style={{ color: route.hex }}>
            {stop.name}
          </h2>
        </div>
<div className="absolute inset-0 z-[10050] pointer-events-auto">
  <StopBody
  taxilaVideoEnded={taxilaVideoEnded}
  route={route}
  stop={stop}
  step={step}
 character={character}
  setStep={setStep}
  onTokenCollected={onTokenCollected}
  onComplete={onComplete}
  videoRef={videoRef}
/>
</div>
      </div>

      {/* BODY */}
   {/* BODY */}


</div>
  );
}
function ScholarGoodbye({
  tokenImage,
  holdVideo,
  downVideo,
  characterId,
  onTokenCollected,
  onComplete,
}: {
  tokenImage: string;
  holdVideo: string;
  downVideo: string;
  characterId?: string;
  onTokenCollected: (name: string, image: string) => void;
  onComplete: () => void;
}) {
  const [stage, setStage] = useState<
    0 | 1 | 2 | 3 | 4
  >(0);

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden pointer-events-none">

      {/* Stage 0: Minister raises token */}
      {stage === 0 && (
        <div className="absolute right-8 bottom-0">
          <video
            src={holdVideo}
            autoPlay
            muted
            playsInline
            onEnded={() => setStage(1)}
            className="h-[50.333dvh] w-auto max-w-none object-contain"
          />
        </div>
      )}

      {/* Stage 1: Minister lowers hand */}
      {stage === 1 && (
        <div className="absolute right-8 bottom-0">
          <video
            src={downVideo}
            autoPlay
            muted
            playsInline
            onEnded={() => setStage(2)}
            className="h-[50.333dvh] w-auto max-w-none object-contain"
          />
        </div>
      )}

      {/* Stage 2: Token appears */}
      {stage === 2 && (
        <div className="fixed inset-0 flex items-center justify-center">
          <img
            src={tokenImage}
            alt="Pataliputra token"
            className="w-48 animate-tokenGlow"
            onAnimationEnd={() => {
              onTokenCollected("Pataliputra Token", tokenImage);
              setStage(3);
            }}
          />
        </div>
      )}

      {/* Stage 3: Pataliputra farewell video */}
      {stage === 3 && (
        <video
          src={pataliputraFarewellVideo}
          autoPlay
          playsInline
          className="fixed inset-0 h-full w-full object-contain bg-black"
          onEnded={() => setStage(4)}
        />
      )}

      {/* Stage 4: Minister and selected character together */}
      {stage === 4 && (
        <>
          <div className="absolute left-8 bottom-0">
            <video
              src={getCharacterVideo(characterId)}
              autoPlay
              loop
              muted
              playsInline
              className="h-[50.333dvh] w-auto max-w-none object-contain"
            />
          </div>

          <div className="absolute right-8 bottom-0">
            <video
              src={pataliputraMinisterSpeak}
              autoPlay
              loop
              muted
              playsInline
              className="h-[50.333dvh] w-auto max-w-none object-contain"
            />
          </div>

          <div className="absolute bottom-8 right-8 z-[100001] pointer-events-auto">
            <PrimaryButton onClick={onComplete} />
          </div>
        </>
      )}
    </div>
  );
}




function ElderBubble({ emoji, name, lines, color }: { emoji: string; name: string; lines: string[]; color: string }) {
  const text = lines.join(" ");
  return (
    <div className="flex gap-4 animate-float-up">
     
<div className="flex-1 text-white">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#fff", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}>{name}</p>
        </div>
        {lines.map((l, i) => (
        <p key={i} className="mb-2 text-lg leading-relaxed last:mb-0" style={{ color: "#fff", textShadow: "0 2px 6px rgba(0,0,0,0.8)" }}>{l}</p>
        ))}
      </div>
    </div>
  );
}

function StopBody({
  route,
  stop,
  step,
  character,
  setStep,
  onTokenCollected,
  onComplete,
  videoRef,
  taxilaVideoEnded,
}: {
  route: RouteData;
  stop: Stop;
  step: StopStep;
  character: any;
  setStep: (s: StopStep) => void;
onTokenCollected: (name: string, image: string) => void;
  onComplete: () => void;
taxilaVideoEnded: boolean;
videoRef: RefObject<HTMLVideoElement | null>;
}) {
const choiceVideoRef = useRef<HTMLVideoElement | null>(null);

const [selectedVideo, setSelectedVideo] = useState<
  "choice" | "option1" | "option2" | "retention"
>("choice");
const currentVideo =
  stop.id === "taxila"
    ? selectedVideo === "choice"
      ? taxilachoice
      : selectedVideo === "option1"
      ? taxilaStudy
      : selectedVideo === "option2"
      ? taxilaMarket
      : taxilaRetentionVideo

    : stop.id === "mathura"
    ? selectedVideo === "choice"
      ? mathuraChoiceVideo
      : selectedVideo === "option1"
      ? mathuraTempleVideo
      : selectedVideo === "option2"
      ? mathuraSculptorVideo
      : mathuraQuestionVideo

    : stop.id === "kausambi"
    ? selectedVideo === "choice"
      ? kausambiChoiceVideo
      : selectedVideo === "option1"
      ? kausambitradeVideo
      : selectedVideo === "option2"
      ? kausambiMonestryVideo
      : kausambiQuestionVideo
    : stop.id === "pataliputra"
    ? selectedVideo === "choice"
      ? pataliputraChoiceVideo
      : selectedVideo === "option1"
      ? pataliputraPalaceVideo
      : selectedVideo === "option2"
      ? pataliputraGardensVideo
      : pataliputraQuestionVideo
    : "";

useEffect(() => {
  if (step !== "video") return;

  const video = choiceVideoRef.current;
  if (!video) return;

  const playVideo = () => {
    video.play().catch((err) => {
      console.log("Video playback issue:", err);
    });
  };

  if (video.readyState >= 2) {
    playVideo();
  } else {
    video.addEventListener("canplay", playVideo, { once: true });
  }

  return () => {
    video.removeEventListener("canplay", playVideo);
  };
}, [step, selectedVideo]);
    const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean | null>(null);
    const [showHandsDown, setShowHandsDown] = useState(false);
const [showTablet, setShowTablet] = useState(false);
const [showContinue, setShowContinue] = useState(false);
  const [wrongTries, setWrongTries] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showHeritage, setShowHeritage] = useState(false);
  const [heritageVideoEnded, setHeritageVideoEnded] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState(stop.retention.options);
const [choiceVideoEnded, setChoiceVideoEnded] = useState(false);
const [selectedVideoEnded, setSelectedVideoEnded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
const [canContinue, setCanContinue] = useState(true);

const [showGoodbyeContinue, setShowGoodbyeContinue] = useState(false);
useEffect(() => {
  if (step === "goodbye") {
    setShowGoodbyeContinue(false);

    const timer = setTimeout(() => {
      setShowGoodbyeContinue(true);
    }, 1000); // wait for both animations

    return () => clearTimeout(timer);
  }
}, [step]);

useEffect(() => {
  console.log("selectedVideo changed to:", selectedVideo);
}, [selectedVideo]);
const playChoiceAudio = (index: number, video?: string) => {
  const choiceAudioMap: Record<number, string> = {
   // 0: taxilachoice1,
    //1: taxilachoice2,
  };
const audioSrc =
  stop.id === "taxila"
    ? choiceAudioMap[index]
    : undefined;

if (!audioSrc) return;
  

  

  const audio = new Audio(audioSrc);

  audio.play().catch(console.error);

  audio.onended = () => {
   
  };
};
const heritageAudioMap: Record<string, string> = {
  //taxila:taxiladialogue2 ,
 // mathura: mathuraHeritageAudio,
  //varanasi: varanasiHeritageAudio,
};
const playAudio = (src: string) => {
  if (audioRef.current) {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  }

  audioRef.current = new Audio(src);

  audioRef.current.play().catch((err) => {
    console.error("Audio play failed:", err);
  });
};
const stopAudio = () => {
  if (audioRef.current) {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  }
};
useEffect(() => {
  
  if (step === "greet") {
    
    setCanContinue(true);
  }
}, [step]);



useEffect(() => {
  return () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };
}, []);

useEffect(() => {
  if (step === "heritage" && !showHeritage) {
    playAudio(tapToLearnMore);
  }
}, [step, showHeritage]);

// console.log({
//   step,
//   stop: stop.id,
//   taxilaVideoEnded,
// });

 if (step === "greet") {

  // Hide everything while the Taxila video is playing


  return (
<div className="relative w-full h-full">
      <ElderBubble
        emoji={stop.elderEmoji}
        name={stop.elder}
        lines={stop.intro}
        color={route.hex}
      />

      <div className="absolute bottom-8 right-8 z-50">
  {canContinue && (
   <PrimaryButton
  onClick={() => {
    stopAudio();
    setStep("heritage");
  }}
/>
  )}
</div>
    </div>
  );
}

if (step === "heritage") {
  return (
    <>
      {!showHeritage ? (
        // Closed Palm
        <div className="fixed inset-0 flex items-center justify-center z-30">
          <img
            src={closedPalm}
            alt="Closed Palm"
            className="h-36 w-auto cursor-pointer animate-pulse"
            style={{
              filter: `
                drop-shadow(0 0 10px ${route.hex})
                drop-shadow(0 0 25px ${route.hex})
                drop-shadow(0 0 45px ${route.hex})
              `,
            }}
           onClick={() => {
  setHeritageVideoEnded(false);
  setShowHeritage(true);

  const audio = heritageAudioMap[stop.id];
  if (audio) playAudio(audio);
}}
          />
        </div>
      ) : (
                <>
<div
  className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80"
>
  <video
  key={`${stop.id}-heritage`}
  src={stop.heritageVideo}
  autoPlay
  playsInline
  onEnded={() => setHeritageVideoEnded(true)}
  className="w-[80%] h-[80%] object-contain animate-float-up"
/>

{heritageVideoEnded && (
  <div className="fixed bottom-8 left-0 right-0 flex justify-center z-[10000]">
    <PrimaryButton
      onClick={() => {
        stopAudio();
        setShowHeritage(false);
        setHeritageVideoEnded(false);
        setStep("video");
      }}
    />
  </div>
)}
          </div>
        </>
      )}
    </>
  );
}

  if (step === "scholar") {
  return (
    <div className="absolute inset-0 z-50">
      <img
        src={stop.scene}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Scholar */}
     <div
  className="absolute right-10 bottom-0 flex flex-col items-center"
>
  {!showHandsDown ? (
    <video
      src={scholarHoldingTablet}
      autoPlay
      muted
      playsInline
      className="character-animation object-contain"
      onEnded={() => {
        setShowHandsDown(true);
        setShowTablet(true);
        setShowContinue(true);
      }}
    />
  ) : (
    <video
      src={scholarHandsdown}
      autoPlay
      loop
      muted
      playsInline
   className="character-animation object-contain"   
    />
  )}
</div>
      {/* Glowing Stone Tablet */}
      {showTablet && (
  <img
    src={stop.token.image}
    alt={stop.token.name}
    className="
      absolute
      left-1/2
      top-1/2
      -translate-x-1/2
      -translate-y-1/2
      w-56
      animate-pulse
      drop-shadow-[0_0_20px_gold]
      z-[100]
    "
  />
)}

      {/* Continue Button */}
  {/* Continue Button */}
{showContinue && (
  <div className="absolute bottom-8 right-8 z-[120]">
    <PrimaryButton
      onClick={() => {
        setStep("token");
      }}
    />
  </div>
)}
    </div>
  );
}
if (step === "token") {
  return (
    <TokenCollectionScreen
  backgroundImage={stop.scene}
  tokenImage={stop.token.image}
  tokenName={stop.token.name}
  tokenLine={stop.token.line}
  routeColor={route.hex}
  holdVideo={scholarAnimations[stop.id]?.hold ?? scholarHoldingTablet}
  downVideo={scholarAnimations[stop.id]?.down ?? scholarHandsdown}
  characterId={character?.characterId}
  farewellVideo={
    stop.id === "pataliputra"
      ? pataliputraFarewellVideo
      : undefined
  }
  onContinue={() => {
    stopAudio();

    onTokenCollected(
      stop.token.name,
      stop.token.image
    );

    onComplete();
  }}
/>
  );
}
function TokenCollectionScreen({
  backgroundImage,
  tokenImage,
  tokenName,
  tokenLine,
  routeColor,
  holdVideo,
  downVideo,
  farewellVideo,
  characterId,
  onContinue,
}: {
  backgroundImage: string;
  tokenImage: string;
  tokenName: string;
  tokenLine: string;
  routeColor: string;
  holdVideo: string;
  downVideo: string;
  farewellVideo?: string;
  characterId?: string;
  onContinue: () => void;
}) {
  const [showToken, setShowToken] = useState(false);
const [showFarewell, setShowFarewell] = useState(false);
const [farewellEnded, setFarewellEnded] = useState(false);
    return (
  <div className="fixed inset-0 z-[99999] overflow-hidden bg-black">
    {/* Stop background */}
    <img
      src={backgroundImage}
      alt=""
      className="absolute inset-0 h-full w-full object-cover"
    />

    {/* Slight dark overlay */}
    <div className="absolute inset-0 bg-black/20" />

      {/* Scholar holds the token */}
      {!showToken && (
        <div className="absolute right-[clamp(12px,3vw,30px)] bottom-0">
          <video
            src={holdVideo}
            autoPlay
            muted
            playsInline
            onEnded={() => setShowToken(true)}
 className="h-[50.333dvh] w-auto max-w-none object-contain"          
          />
        </div>
      )}
{/* Selected character — fixed position */}
<div className="journey-character pointer-events-none">
  <video
    src={getCharacterVideo(characterId)}
    autoPlay
    loop
    muted
    playsInline
    className="!h-[50.333dvh] !w-auto !max-w-none object-contain object-bottom"
    style={{
      height: "50.333dvh",
      width: "auto",
      maxHeight: "50.333dvh",
      maxWidth: "none",
    }}
  />
</div>
      {/* Token popup + scholar hands-down animation together */}
      {showToken && (
        <>
          {/* Scholar hands down */}
          <div className="absolute right-[clamp(12px,3vw,30px)] bottom-0">
            <video
              src={downVideo}
              autoPlay
              loop
              muted
 className="h-[50.333dvh] w-auto max-w-none object-contain"
            playsInline
              
            />
          </div>

          {/* Large glowing token */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center">
              <img
                src={tokenImage}
                alt={tokenName}
                className="h-auto max-h-[clamp(140px,35dvh,280px)] w-auto max-w-[70vw] object-contain drop-shadow-[0_0_20px_rgba(255,200,50,1)]"
              />

              <h2
                className="mt-2 text-3xl font-bold text-center"
                style={{
                  color: routeColor,
                  textShadow: "0 2px 8px black",
                }}
              >
                {tokenName}
              </h2>

              <p className="mt-2 text-lg text-white text-center">
                {tokenLine}
              </p>
            </div>
          </div>

        {/* Continue after token popup */}
{!showFarewell && (
  <div className="absolute bottom-8 right-8 z-[100001]">
    <PrimaryButton
      onClick={() => {
        if (farewellVideo) {
          setShowFarewell(true);
        } else {
          onContinue();
        }
      }}
    />
  </div>
)}

{/* Pataliputra farewell video */}
{showFarewell && (
  <>
  <video
  key="pataliputra-farewell"
  src={farewellVideo}
  autoPlay
  playsInline
  className="absolute inset-0 h-full w-full object-cover"
  style={{
    objectFit: "cover",
    objectPosition: "center bottom",
  }}
  onEnded={() => setFarewellEnded(true)}
/>

    <div className="fixed right-0 bottom-0 z-[100001] pointer-events-none">
  <video
    key="pataliputra-minister-waving"
    src={pataliputraWaves}
    autoPlay
    loop
    muted
    playsInline
 className="h-[50.333dvh] w-auto max-w-none object-contain"
  />
</div>

   {farewellEnded && (
  <div className="fixed right-4 sm:right-8 bottom-4 sm:bottom-8 z-[100002] flex justify-end">
    <PrimaryButton onClick={onContinue} />
  </div>
)}
  </>
)}
        </>
      )}
    </div>
  );
}
if (step === "video") {

 let currentVideo = "";
if (stop.id === "taxila") {
  currentVideo =
    selectedVideo === "choice"
      ? taxilachoice
      : selectedVideo === "option1"
      ? taxilaStudy
      : selectedVideo === "option2"
      ? taxilaMarket
      : taxilaRetentionVideo;
}

if (stop.id === "mathura") {
  currentVideo =
    selectedVideo === "choice"
      ? mathuraChoiceVideo
      : selectedVideo === "option1"
      ? mathuraTempleVideo
      : selectedVideo === "option2"
      ? mathuraSculptorVideo
      : mathuraQuestionVideo;
}
if (stop.id === "kausambi") {
  currentVideo =
    selectedVideo === "choice"
      ? kausambiChoiceVideo
      : selectedVideo === "option1"
      ? kausambitradeVideo
      : selectedVideo === "option2"
      ? kausambiMonestryVideo
      : kausambiQuestionVideo;
}
if (stop.id === "pataliputra") {
  currentVideo =
    selectedVideo === "choice"
      ? pataliputraChoiceVideo
      : selectedVideo === "option1"
      ? pataliputraPalaceVideo
      : selectedVideo === "option2"
      ? pataliputraGardensVideo
      : pataliputraQuestionVideo;
}
return (
  <div className="fixed inset-0 z-[10000] pointer-events-none">
<video
  key={`${stop.id}-${selectedVideo}`}
  ref={choiceVideoRef}
  src={currentVideo}
  autoPlay
  playsInline
  preload="auto"
  onCanPlay={(e) => {
    e.currentTarget.play().catch((err) => {
      console.log("Choice video playback issue:", err);
    });
  }}
className="absolute inset-0 w-full h-full z-0 pointer-events-none"
style={{
  objectFit: "cover",
  objectPosition: "center bottom",
}}
 onEnded={() => {
  console.log("ENDED:", selectedVideo, "STOP:", stop.id);

  if (selectedVideo === "choice") {
    setChoiceVideoEnded(true);
  } else if (
    selectedVideo === "option1" ||
    selectedVideo === "option2"
  ) {
    setSelectedVideoEnded(true);
  } else if (selectedVideo === "retention") {
    console.log("Retention video finished for:", stop.id);
    setSelectedVideoEnded(true);
  }
}}

      />
      
<div className="absolute inset-0 z-[100000] pointer-events-auto">
        {/* Show buttons only after Choice Video finishes */}
{/* Taxila Choice Buttons */}

{selectedVideo === "choice" && (
  <>
    {/* TAXILA CHOICE BUTTONS */}
    {stop.id === "taxila" && (
      <>
        <button
          onClick={() => {
            setSelectedVideo("option1");
            setChoiceVideoEnded(false);
            setSelectedVideoEnded(false);
          }}
          className="journey-choice journey-choice-left"
        >
          <img
            src={studyBtn}
            alt="University"
            className="w-48"
          />
        </button>

        <button
          onClick={() => {
            setSelectedVideo("option2");
            setChoiceVideoEnded(false);
            setSelectedVideoEnded(false);
          }}
          className="journey-choice journey-choice-right"
        >
          <img
            src={marketBtn}
            alt="Market"
            className="w-48"
          />
        </button>
      </>
    )}

    {/* KAUSAMBI CHOICE BUTTONS */}
    {stop.id === "kausambi" && (
      <>
        <button
          onClick={() => {
            setSelectedVideo("option1");
            setChoiceVideoEnded(false);
            setSelectedVideoEnded(false);
            setAnsweredCorrectly(null);
          }}
          className="journey-choice journey-choice-left"
        >
          <img
            src={kausambitradeBtn}
            alt="Trading Post"
            className="w-48"
          />
        </button>

        <button
          onClick={() => {
            setSelectedVideo("option2");
            setChoiceVideoEnded(false);
            setSelectedVideoEnded(false);
            setAnsweredCorrectly(null);
          }}
          className="journey-choice journey-choice-right"
        >
          <img
            src={kausambiMonestryBtn}
            alt="Monastery"
            className="w-48"
          />
        </button>
      </>
    )}

    {/* MATHURA CHOICE BUTTONS */}
    {stop.id === "mathura" && (
      <>
        <button
          onClick={() => {
            setSelectedVideo("option2");
            setChoiceVideoEnded(false);
            setSelectedVideoEnded(false);
          }}
          className="journey-choice journey-choice-left"
        >
          <img
            src={sculptorBtnMathura}
            alt="Temple"
            className="w-48"
          />
        </button>

        <button
          onClick={() => {
            setSelectedVideo("option1");
            setChoiceVideoEnded(false);
            setSelectedVideoEnded(false);
          }}
          className="journey-choice journey-choice-right"
        >
          <img
            src={templeBtn}
            alt="Sculptor"
            className="w-48"
          />
        </button>
      </>
    )}
  </>
)}
{/* PATALIPUTRA CHOICE BUTTONS */}
{/* PATALIPUTRA CHOICE BUTTONS */}
{stop.id === "pataliputra" && selectedVideo === "choice" && (
  <>
    <button
      onClick={() => {
        setSelectedVideo("option1");
        setChoiceVideoEnded(false);
        setSelectedVideoEnded(false);
        setAnsweredCorrectly(null);
      }}
      className="journey-choice journey-choice-left"
    >
      <img
        src={palaceBtn}
        alt="The Palace"
        className="w-48"
      />
    </button>

    <button
      onClick={() => {
        setSelectedVideo("option2");
        setChoiceVideoEnded(false);
        setSelectedVideoEnded(false);
        setAnsweredCorrectly(null);
      }}
      className="journey-choice journey-choice-right"
    >
      <img
        src={gardensBtn}
        alt="Royal Gardens"
        className="w-48"
      />
    </button>
  </>
)}
{selectedVideoEnded &&
 selectedVideo !== "choice" &&
 selectedVideo !== "retention" && (
  <div className="journey-action fixed bottom-8 right-8 z-[100000]">
    <PrimaryButton
      onClick={() => {
        setSelectedVideo("retention");
        setSelectedVideoEnded(false);
      }}
    />
  </div>
)}
{selectedVideo === "retention" && (
  <>
    {/* TAXILA QUESTION */}
    {stop.id === "taxila" && (
      <>
        <button
          onClick={() => setAnsweredCorrectly(true)}
          className="journey-answer journey-answer-1"
        >
          <img
            src={answer1Img}
            alt="Books, Scrolls and Stars"
            className="w-52"
          />
        </button>

        <button
          onClick={() => setAnsweredCorrectly(false)}
          className="journey-answer journey-answer-2"
        >
          <img
            src={answer2Img}
            alt="Cooking Pots and Spices"
            className="w-52"
          />
        </button>

        <button
          onClick={() => setAnsweredCorrectly(false)}
          className="journey-answer journey-answer-3"
        >
          <img
            src={answer3Img}
            alt="Fishing Nets and Boats"
            className="w-52"
          />
        </button>
      </>
    )}

    {/* KAUSAMBI QUESTION */}
    {stop.id === "kausambi" && (
      <>
        <button
          onClick={() => setAnsweredCorrectly(true)}
          className="journey-answer journey-answer-1"
        >
          <img
            src={kausambiAnswer1}
            alt="Two rivers meeting"
            className="w-52"
          />
        </button>

        <button
          onClick={() => setAnsweredCorrectly(false)}
          className="journey-answer journey-answer-2"
        >
          <img
            src={kausambiAnswer2}
            alt="A tall snow mountain"
            className="w-52"
          />
        </button>

        <button
          onClick={() => setAnsweredCorrectly(false)}
          className="journey-answer journey-answer-3"
        >
          <img
            src={kausambiAnswer3}
            alt="A golden desert"
            className="w-52"
          />
        </button>
      </>
    )}

    {/* MATHURA QUESTION */}
    {stop.id === "mathura" && (
      <>
        <button
          onClick={() => setAnsweredCorrectly(false)}
          className="journey-answer journey-answer-1"
        >
          <img
            src={mathuraAnswer1}
            alt="Fields of Cotton"
            className="w-52"
          />
        </button>

        <button
          onClick={() => setAnsweredCorrectly(true)}
          className="journey-answer journey-answer-2"
        >
          <img
            src={mathuraAnswer2}
            alt="Beautiful Stone Sculptures"
            className="w-52"
          />
        </button>

        <button
          onClick={() => setAnsweredCorrectly(false)}
          className="journey-answer journey-answer-3"
        >
          <img
            src={mathuraAnswer3}
            alt="Great Sailing Ships"
            className="w-52"
          />
        </button>
      </>
    )}
{/* PATALIPUTRA QUESTION */}
{stop.id === "pataliputra" && (
  <>
    <button
      onClick={() => setAnsweredCorrectly(true)}
      className="journey-answer journey-answer-1"
    >
      <img
        src={pataliputraAnswer1}
        alt="Messages of peace and kindness"
        className="w-52"
      />
    </button>

    <button
      onClick={() => setAnsweredCorrectly(false)}
      className="journey-answer journey-answer-2"
    >
      <img
        src={pataliputraAnswer2}
        alt="Maps of trade routes"
        className="w-52"
      />
    </button>

    <button
      onClick={() => setAnsweredCorrectly(false)}
      className="journey-answer journey-answer-3"
    >
      <img
        src={pataliputraAnswer3}
        alt="Food and spices"
        className="w-52"
      />
    </button>
  </>
)}
    {/* CORRECT ANSWER */}
  {answeredCorrectly === true && (
  <div className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-black/40">
    <h2 className="animate-bounce text-5xl font-bold text-yellow-300">
      🎉 Congratulations! 🎉
    </h2>

    <button
    
onClick={() => {
  console.log("Correct answer Continue clicked:", stop.id);

  setAnsweredCorrectly(null);
  setSelectedVideo("choice");

  // Start the scholar/minister token animation directly
  setStep("token");
}}


      className="journey-action fixed bottom-8 right-8 z-[100001]"
    >
      <img
        src={continueBtn}
        alt="Continue"
        className="w-52"
      />
    </button>
  </div>
)}


    {/* WRONG ANSWER */}
    {answeredCorrectly === false && (
      <div className="absolute left-1/2 top-10 z-[100000] -translate-x-1/2">
        <p className="rounded-xl bg-red-600 px-6 py-3 text-2xl font-bold text-white">
          ❌ Try Again!
        </p>
      </div>
    )}
  </>
)}


      </div>
    </div>
  );
}
           


if (step === "goodbye") {



  return (
    <div className="space-y-4">
      <ElderBubble
        emoji={stop.elderEmoji}
        name={stop.elder}
        lines={[stop.goodbye]}
        color={route.hex}
      />

      {showGoodbyeContinue && (
        <div className="absolute bottom-25 right-18 z-50">
          <PrimaryButton
            onClick={() => {
              stopAudio();
              setStep("token");
            }}
          />
        </div>
      )}
    </div>
  );
}
return null;
}
function TravelScreen({
  route,
  fromIndex,
  toIndex,
  character,
  isFinalDestination,
  onArrive,
}: {
  route: RouteData;
  fromIndex: number;
  toIndex: number;
  character: any;
  isFinalDestination: boolean;
  onArrive: () => void;
}) {
  const [progress, setProgress] = useState(0);

  const start = route.pathDots[fromIndex];
  const end = route.pathDots[toIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          return 100;
        }
        return p + 2;
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  const x = start.x + ((end.x - start.x) * progress) / 100;
  const y = start.y + ((end.y - start.y) * progress) / 100;

  return (
    <section className="fixed inset-0 w-screen h-screen">
      <div className="relative w-full h-full overflow-hidden">

        {/* Background */}
        <video
          src={indiaMap}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Route dots */}
        {route.pathDots.map((dot, i) => (
          <div
            key={i}
            className={`absolute h-4 w-4 rounded-full ${
              i === toIndex ? "bg-yellow-400 animate-pulse" : "bg-white"
            }`}
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}

        {/* Character */}
        <div
          className="absolute animate-bounce z-20"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            transform: "translate(-50%, -90%)",
          }}
        >
          <img
            src={
              character?.characterId === "boy1"
                ? boy1Intro
                : character?.characterId === "boy2"
                ? boy2Intro
                : character?.characterId === "girl1"
                ? girl1Intro
                : character?.characterId === "girl2"
                ? girl2Intro
                : boy1Intro
            }
            className="w-16 h-auto"
          />
        </div>

        {/* Continue Button */}
      {progress >= 100 && !isFinalDestination && (
  <div className="absolute bottom-8 right-8 z-30">
    <PrimaryButton onClick={onArrive} />
  </div>
)}
      </div>
    </section>
  );
}
function DiaryScreen({ route, stopIndex, onContinue }: any) {
  const stop = route.stops[stopIndex];
  const isLast = stopIndex === route.stops.length - 1;
const [showWave, setShowWave] = useState(false);

useEffect(() => {
  const timer = setTimeout(() => {
    setShowWave(true);
  }, 3000); // show waving after 3 seconds

  return () => clearTimeout(timer);
}, []);
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <div className="relative min-h-[80vh] overflow-hidden rounded-3xl border-4 border-border shadow-2xl">

        {/* Diary Image */}
        {/* Split Images */}
<div className="absolute inset-0 flex flex-col">
  {/* Ancient Image */}
  <div className="relative h-1/2">
    <img
      src={stop.diary.ancientImage}
      alt={stop.diary.ancient}
      className="h-full w-full object-cover"
    />
    <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-3 text-white">
      <p className="font-bold">{stop.diary.ancient}</p>
    </div>
  </div>

  {/* Modern Image */}
  <div className="relative h-1/2">
    <img
      src={stop.diary.modernImage}
      alt={stop.diary.modern}
      className="h-full w-full object-cover"
    />
    <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-3 text-white">
      <p className="font-bold">{stop.diary.modern}</p>
    </div>
  </div>
</div>
<div
  className="absolute right-10 bottom-0 z-20"
>
  {!showWave ? (
    <img
      src={scholarHoldingTablet}
      alt="Scholar"
      className="character-animation object-contain"
    />
  ) : (
    <video
      src={scholarWaving}
      autoPlay
      loop
      muted
      playsInline
      className="character-animation object-contain"
    />
  )}
</div>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

        {/* Diary Content */}
        <div className="relative z-10 flex min-h-[80vh] flex-col justify-end p-2">
            <div className="rounded-3xl bg-card/90 p-3 backdrop-blur-sm">
            <p className="ml-6 text-xs uppercase tracking-widest text-muted-foreground">
              Journey Diary
            </p>

            <h2
              className="mt-6 text-3xl font-bold"
              style={{ color: route.hex }}
            >
              {stop.name}
            </h2>

            <p className="mt-6 text-lg leading-relaxed">
              {stop.diary.narration}
            </p>

            <div className="mt-4 flex justify-end">
             
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function CompleteScreen({
  route,
  collected,
  onContinue,
}: {
  route: RouteData;
  collected: { name: string; image: string }[];
  onContinue: () => void;
}) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 text-center">
      <div className="rounded-3xl border-4 border-border bg-card p-8 shadow-2xl">
        <div
          className="mb-4 text-6xl animate-shimmer"
          style={{ color: route.hex }}
        >
          🎉
        </div>

        <h2
          className="mb-2 text-3xl font-bold"
          style={{ color: route.hex }}
        >
          You completed {route.name}!
        </h2>

        <p className="mb-6 text-lg text-foreground/90">
          From {route.stops[0].name} all the way to{" "}
          {route.stops[route.stops.length - 1].name}
        </p>

        <div className="mx-auto mb-8 grid max-w-2xl grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {route.stops.map((s, i) => (
            <div
              key={s.id}
              className="flex flex-col items-center gap-2 rounded-2xl border-2 bg-secondary/40 p-3"
              style={{ borderColor: route.hex }}
            >
<img
  src={s.token.image}
  alt={s.token.name}
  className="h-12 w-12 object-contain"
/>
              <span className="text-xs font-semibold">
                {s.token.name}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={onContinue}
          className="rounded-full px-8 py-3 font-bold text-white"
          style={{ backgroundColor: route.hex }}
        >
          Continue to Activities →
        </button>

        <p className="mt-4 text-xs text-muted-foreground">
          {collected.length} of {route.stops.length} treasures collected
        </p>
      </div>
    </section>
  );
}
function ActivitiesScreen({
  route,
}: {
  route: RouteData;
}) {
  const [character, setCharacter] = useState<any>(null);

useEffect(() => {
  if (typeof window !== "undefined") {
    const savedCharacter =
      localStorage.getItem("selectedCharacter");

    if (savedCharacter) {
      setCharacter(JSON.parse(savedCharacter));
    }
  }
}, []);




const age = Number(character?.age ?? 3);
  const [showTreasureGame, setShowTreasureGame] =
  useState(false);
  console.log(
  "showTreasureGame:",
  showTreasureGame
);
  if (showTreasureGame) {
  return <UttarapathTreasureGame />;
}
  

const unlocked34 =
  route.id === "uttarapath" &&
  (age === 3 || age === 4);

const unlocked56 =
  age === 5 || age === 6 || age === 7 || age === 8;

const unlocked78 =
  age === 7 || age === 8;

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-3xl border-4 border-border bg-card p-8 shadow-xl">

        <h2
          className="mb-8 text-center text-3xl font-bold"
          style={{ color: route.hex }}
        >
          Activities
        </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <ActivityCard
  image={age34Img}
  title="Age 3–4 Activities"
  unlocked={unlocked34}
  color={route.hex}
  onPlay={() => {
    setShowTreasureGame(true);
  }}
/>

          <ActivityCard
            image={age56Img}
            title="Age 5–6 Activities"
            unlocked={unlocked56}
            color={route.hex}
            onPlay={() => {
  window.location.href = "/activity56";
}}
          />

          <ActivityCard
            image={age78Img}
            title="Age 7–8 Activities"
            unlocked={unlocked78}
            color={route.hex}
          />

        </div>
      </div>
    </section>
  );
}
 function ActivityCard({
  image,
  title,
  unlocked,
  color,
  onPlay,
}: {
  image: string;
  title: string;
  unlocked: boolean;
  color: string;
  onPlay?: () => void;
}){
  return (
      <div className="relative overflow-hidden rounded-2xl border-4 shadow-lg w-full min-h-[500px]">
    <img
  src={image}
  alt={title}
  className={`h-64 w-full object-cover ${
    unlocked ? "" : "grayscale"
  }`}
/>

      {!unlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
          <div className="text-7xl">
            🔒
          </div>
        </div>
      )}

        <div className="bg-card p-4 min-h-[140px]">
                  <h3
            className="text-base font-bold"
          style={{ color }}
        >
          {title}
        </h3>

        {unlocked ? (
  <button
    onClick={onPlay}
    className="mt-3 rounded-full px-6 py-2 text-white font-bold"
    style={{
      backgroundColor: color,
    }}
  >
    Play →
  </button>
) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Locked for your age
          </p>
        )}
      </div>
    </div>
  );
}

function PrimaryButton({
  onClick,
  disabled = false,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`transition-transform hover:scale-105 ${
        disabled ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      <img
        src={continueBtn}
        alt="Continue"
        className="w-36 sm:w-44 lg:w-50 h-auto"
      />
    </button>
  );
}
