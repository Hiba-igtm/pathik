import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Character, Gender } from "./types";

import boySelect from "@/assets/boySelect.png";
import girlSelect from "@/assets/girlSelect.png";
import characterBg from "@/assets/pathik background.png";

import boy1 from "@/assets/boy1 (1).png";
import boy2 from "@/assets/boy2 (1).png";
import girl1 from "@/assets/girl1 (1).png";
import girl2 from "@/assets/girl2.png";

import continueBtn from "@/assets/continuebutton.png";
import thisIsMeBtn from "@/assets/let's travel!.png";

const AGES = [3, 4, 5, 6, 7, 8];

export function CharacterCreator({
  onDone,
}: {
  onDone: (c: Character) => void;
}) {
  const [step, setStep] = useState(0);

  const [c, setC] = useState<
    Partial<Character> & {
      characterId?: string;
    }
  >({});

  const setField = <K extends keyof Character>(
    k: K,
    v: Character[K]
  ) => {
    setC((prev) => ({ ...prev, [k]: v }));

    setTimeout(() => {
      setStep((s) => Math.min(s + 1, 3));
    }, 350);
  };

  const canFinish =
    c.name?.trim() &&
    c.age &&
    c.gender &&
    c.characterId;

  return (
    <div
    className="character-creator-screen fixed inset-0 w-full h-[100dvh] overflow-hidden bg-cover bg-center bg-no-repeat px-3 py-2 sm:px-5 sm:py-8 md:px-10 md:py-10"
      style={{
        backgroundImage: `url(${characterBg})`,
      }}
    >

      {/* MAIN CONTAINER */}

      <div className="character-creator-content relative w-full h-full min-h-0 max-w-6xl mx-auto flex flex-col justify-center">

        {/* PAGE TITLE */}

        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center text-[clamp(1.65rem,5vw,3rem)] leading-tight font-display text-foreground mb-2"
        >
          Who is traveling today?
        </motion.h1>

        <p className="text-center text-xs sm:text-base text-muted-foreground mb-2 sm:mb-8">
          Tap to choose. You can change anything!
        </p>

        {/* CHARACTER CREATOR CARD */}

        <div className="w-full max-w-3xl mx-auto min-h-0 flex flex-col flex-1 justify-center">

<div className="character-creator-card w-full bg-card/70 backdrop-blur rounded-2xl sm:rounded-3xl p-2 sm:p-6 md:p-10 shadow-xl border border-border flex flex-col min-h-0">
            {/* STEP INDICATOR */}

            <div className="flex gap-2 justify-center items-center mb-2">

              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  aria-label={`Go to step ${i + 1}`}
                  onClick={() => setStep(i)}
                  className={`h-2.5 sm:h-3 rounded-full transition-all ${
                    i === step
                      ? "bg-primary w-12 sm:w-16"
                      : i < step
                      ? "bg-accent w-7 sm:w-10"
                      : "bg-border w-7 sm:w-10"
                  }`}
                />
              ))}

            </div>

            {/* STEP CONTENT */}

            <AnimatePresence mode="wait">

              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="character-creator-step-content min-h-0 sm:min-h-[280px] flex flex-col justify-center"
              >

                {/* STEP 0 – NAME */}

                {step === 0 && (

                  <div className="space-y-4">

                    <label className="block text-xl sm:text-2xl font-display text-center">
                      What's your name?
                    </label>

                    <input
                      autoFocus
                      value={c.name ?? ""}
                      onChange={(e) =>
                        setC((p) => ({
                          ...p,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Type your name..."
                      className="w-full text-center text-lg sm:text-2xl py-4 sm:py-5 px-3 sm:px-6 rounded-2xl border-4 border-primary/40 bg-background focus:border-primary outline-none font-display"
                    />

                    <div className="text-center mt-4">

                      <button
                        disabled={!c.name?.trim()}
                        onClick={() => setStep(1)}
                        className="transition-transform hover:scale-105 active:scale-95 disabled:opacity-40"
                      >

                        <img
                          src={continueBtn}
                          alt="Continue"
                          className="w-[clamp(145px,35vw,208px)] h-auto object-contain"
                        />

                      </button>

                    </div>

                  </div>

                )}

                {/* STEP 1 – AGE */}

                {step === 1 && (

                  <div className="space-y-6">

                    <h2 className="text-xl sm:text-2xl font-display text-center">
                      How old are you?
                    </h2>

                    <div className="grid grid-cols-3 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4">

                      {AGES.map((a) => (

                        <motion.button
                          key={a}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setField("age", a)}
                          className={`w-full sm:w-20 md:w-24 aspect-square max-w-[85px] sm:max-w-none mx-auto rounded-2xl sm:rounded-3xl text-3xl sm:text-4xl font-display border-4 ${
                            c.age === a
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-card border-border"
                          }`}
                        >
                          {a}

                        </motion.button>

                      ))}

                    </div>

                  </div>

                )}

                {/* STEP 2 – GENDER */}

                {step === 2 && (

                  <div className="space-y-6">

                    <h2 className="text-xl sm:text-2xl font-display text-center">
                      Boy or Girl?
                    </h2>

                    <div className="grid grid-cols-2 justify-center gap-3 sm:gap-6 max-w-xl mx-auto">

                      {(["boy", "girl"] as Gender[]).map((g) => (

                        <motion.button
                          key={g}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setField("gender", g)}
                          className={`min-w-0 p-2 sm:p-4 rounded-2xl sm:rounded-3xl border-4 ${
                            c.gender === g
                              ? "border-primary bg-primary/10"
                              : "border-border bg-card"
                          }`}
                        >

                          <img
                            src={g === "boy" ? boySelect : girlSelect}
                            alt={g}
                            className="w-full h-auto aspect-square object-contain max-w-[220px] mx-auto"
                          />

                          <div className="text-lg sm:text-xl font-display capitalize mt-2">
                            {g}
                          </div>

                        </motion.button>

                      ))}

                    </div>

                  </div>

                )}

                {/* STEP 3 – CHARACTER SELECTION */}

              {step === 3 && (

  <div className="character-selection-step space-y-6">

                    <h2 className="text-xl sm:text-2xl font-display text-center">
                      Choose Your Character
                    </h2>

                    <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-xl mx-auto">

                      {(
                        c.gender === "boy"
                          ? [
                              { id: "boy1", image: boy1 },
                              { id: "boy2", image: boy2 },
                            ]
                          : [
                              { id: "girl1", image: girl1 },
                              { id: "girl2", image: girl2 },
                            ]
                      ).map((character) => (

                        <motion.button
                          key={character.id}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() =>
                            setC((prev) => ({
                              ...prev,
                              characterId: character.id,
                            }))
                          }
                          className={`min-w-0 w-full p-2 sm:p-4 rounded-2xl sm:rounded-3xl border-4 transition-colors ${
                            c.characterId === character.id
                              ? "border-primary bg-primary/10"
                              : "border-border bg-card"
                          }`}
                        >

                          <img
                            src={character.image}
                            alt={`${character.id} character`}
                            className="w-full h-[clamp(90px,17vh,145px)] sm:h-[clamp(150px,30vw,240px)] object-contain mx-auto"
                          />

                        </motion.button>

                      ))}

                    </div>

                  </div>

                )}

              </motion.div>

            </AnimatePresence>

            {/* FINAL BUTTON */}

            {canFinish && (

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="character-creator-final text-center"
style={{ display: "block", flexShrink: 0, position: "relative", zIndex: 10 }}
              >

                <button
                  onClick={() => {

                    const completedCharacter = {
                      ...c,
                      skin: "light",
                      hair: "short",
                    } as Character;

                    localStorage.setItem(
                      "selectedCharacter",
                      JSON.stringify(completedCharacter)
                    );

                    onDone(completedCharacter);

                  }}
                  className="hover:scale-105 active:scale-95 transition-transform"
                >

                  <img
                    src={thisIsMeBtn}
                    alt="This is me"
                    className="w-[clamp(175px,45vw,256px)] h-auto object-contain"
                  />

                </button>

              </motion.div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}