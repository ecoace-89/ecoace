import React from "react";
import { Composition, OffthreadVideo, Series, staticFile, Still } from "remotion";

const INTRO_FRAMES = 90;
import { Ch1Empire, CH1_FRAMES } from "./Ch1Empire";
import { Ch2Meeting, CH2_FRAMES } from "./Ch2Meeting";
import { Ch3Comeback, CH3_FRAMES } from "./Ch3Comeback";
import { Ch4Mistake, CH4_FRAMES } from "./Ch4Mistake";
import { Ch5Fall, CH5_FRAMES } from "./Ch5Fall";
import { Ch6Lesson, CH6_FRAMES } from "./Ch6Lesson";
import { Hook, HOOK_FRAMES } from "./Hook";
import { HookV2, HOOK_V2_FRAMES } from "./HookV2";
import { Proto3D, PROTO_FRAMES } from "./Proto3D";
import { MascotSheet } from "./MascotSheet";
import { withSubs } from "./stage";
import { FPS, H, W } from "./theme";
import { ThumbBurn, ThumbDare, ThumbSplit, ThumbWalk, THUMB_H, THUMB_W } from "./Thumbs";
import { SheetBeats, SheetChairCast, SheetFaceLib, SheetProportion, SheetThumbTest, SheetTurnaround } from "./character/sheets";

/** Ghép liên tục: Hook → Chương 1 (sẽ nối thêm các chương sau) */
const PilotBody: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={HOOK_V2_FRAMES}>
      <HookV2 />
    </Series.Sequence>
    {/* Intro kênh 3 s: SAU hook (15 giây đầu dành để giữ chân), trước nội dung chính */}
    <Series.Sequence durationInFrames={INTRO_FRAMES}>
      <OffthreadVideo src={staticFile("brand/hotseat-intro.mp4")} />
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

const Pilot = withSubs(PilotBody);
const Ch6LessonS = withSubs(Ch6Lesson);
const Ch5FallS = withSubs(Ch5Fall);
const Ch4MistakeS = withSubs(Ch4Mistake);
const Ch3ComebackS = withSubs(Ch3Comeback);
const Ch2MeetingS = withSubs(Ch2Meeting);
const Ch1EmpireS = withSubs(Ch1Empire);
const HookV2S = withSubs(HookV2);

export const Root: React.FC = () => (
  <>
    <Composition id="Pilot" component={Pilot} durationInFrames={HOOK_V2_FRAMES + INTRO_FRAMES + CH1_FRAMES + CH2_FRAMES + CH3_FRAMES + CH4_FRAMES + CH5_FRAMES + CH6_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="Ch6Lesson" component={Ch6LessonS} durationInFrames={CH6_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="Ch5Fall" component={Ch5FallS} durationInFrames={CH5_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="Ch4Mistake" component={Ch4MistakeS} durationInFrames={CH4_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="Ch3Comeback" component={Ch3ComebackS} durationInFrames={CH3_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="Ch2Meeting" component={Ch2MeetingS} durationInFrames={CH2_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="Ch1Empire" component={Ch1EmpireS} durationInFrames={CH1_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="HookV2" component={HookV2S} durationInFrames={HOOK_V2_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ subs: false }} />
    <Composition id="Proto3D" component={Proto3D} durationInFrames={PROTO_FRAMES} fps={FPS} width={W} height={H} />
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
