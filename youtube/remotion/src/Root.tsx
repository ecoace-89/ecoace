import React from "react";
import { Composition, Series, Still } from "remotion";
import { Ch1Empire, CH1_FRAMES } from "./Ch1Empire";
import { Ch2Meeting, CH2_FRAMES } from "./Ch2Meeting";
import { Ch3Comeback, CH3_FRAMES } from "./Ch3Comeback";
import { Ch4Mistake, CH4_FRAMES } from "./Ch4Mistake";
import { Ch5Fall, CH5_FRAMES } from "./Ch5Fall";
import { Ch6Lesson, CH6_FRAMES } from "./Ch6Lesson";
import { Hook, HOOK_FRAMES } from "./Hook";
import { HookV2, HOOK_V2_FRAMES } from "./HookV2";
import { MascotSheet } from "./MascotSheet";
import { FPS, H, W } from "./theme";
import { ThumbBurn, ThumbDare, ThumbSplit, ThumbWalk, THUMB_H, THUMB_W } from "./Thumbs";
import { SheetBeats, SheetChairCast, SheetFaceLib, SheetProportion, SheetThumbTest, SheetTurnaround } from "./character/sheets";

/** Ghép liên tục: Hook → Chương 1 (sẽ nối thêm các chương sau) */
const Pilot: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={HOOK_V2_FRAMES}>
      <HookV2 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={CH1_FRAMES}>
      <Ch1Empire />
    </Series.Sequence>
    <Series.Sequence durationInFrames={CH2_FRAMES}>
      <Ch2Meeting />
    </Series.Sequence>
    <Series.Sequence durationInFrames={CH3_FRAMES}>
      <Ch3Comeback />
    </Series.Sequence>
    <Series.Sequence durationInFrames={CH4_FRAMES}>
      <Ch4Mistake />
    </Series.Sequence>
    <Series.Sequence durationInFrames={CH5_FRAMES}>
      <Ch5Fall />
    </Series.Sequence>
    <Series.Sequence durationInFrames={CH6_FRAMES}>
      <Ch6Lesson />
    </Series.Sequence>
  </Series>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Pilot" component={Pilot} durationInFrames={HOOK_V2_FRAMES + CH1_FRAMES + CH2_FRAMES + CH3_FRAMES + CH4_FRAMES + CH5_FRAMES + CH6_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ch6Lesson" component={Ch6Lesson} durationInFrames={CH6_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ch5Fall" component={Ch5Fall} durationInFrames={CH5_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ch4Mistake" component={Ch4Mistake} durationInFrames={CH4_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ch3Comeback" component={Ch3Comeback} durationInFrames={CH3_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ch2Meeting" component={Ch2Meeting} durationInFrames={CH2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Ch1Empire" component={Ch1Empire} durationInFrames={CH1_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="HookV2" component={HookV2} durationInFrames={HOOK_V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Hook" component={Hook} durationInFrames={HOOK_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="MascotSheet" component={MascotSheet} width={W} height={H} />
    <Composition id="V2Proportion" component={SheetProportion} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="V2Beats" component={SheetBeats} durationInFrames={90} fps={FPS} width={W} height={H} />
    <Composition id="V2FaceLib" component={SheetFaceLib} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="V2ThumbTest" component={SheetThumbTest} durationInFrames={1} fps={FPS} width={1200} height={230} />
    <Composition id="V2Turnaround" component={SheetTurnaround} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="V2ChairCast" component={SheetChairCast} durationInFrames={90} fps={FPS} width={W} height={H} />
    <Composition id="ThumbA1Split" component={ThumbSplit} durationInFrames={1} fps={FPS} width={THUMB_W} height={THUMB_H} />
    <Composition id="ThumbA2Burn" component={ThumbBurn} durationInFrames={1} fps={FPS} width={THUMB_W} height={THUMB_H} />
    <Composition id="ThumbB1Dare" component={ThumbDare} durationInFrames={1} fps={FPS} width={THUMB_W} height={THUMB_H} />
    <Composition id="ThumbB2Walk" component={ThumbWalk} durationInFrames={1} fps={FPS} width={THUMB_W} height={THUMB_H} />
  </>
);
