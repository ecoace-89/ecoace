import React from "react";
import { Composition, Still } from "remotion";
import { Hook, HOOK_FRAMES } from "./Hook";
import { HookV2, HOOK_V2_FRAMES } from "./HookV2";
import { MascotSheet } from "./MascotSheet";
import { FPS, H, W } from "./theme";
import { SheetBeats, SheetChairCast, SheetFaceLib, SheetProportion, SheetThumbTest } from "./character/sheets";

export const Root: React.FC = () => (
  <>
    <Composition id="HookV2" component={HookV2} durationInFrames={HOOK_V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Hook" component={Hook} durationInFrames={HOOK_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="MascotSheet" component={MascotSheet} width={W} height={H} />
    <Composition id="V2Proportion" component={SheetProportion} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="V2Beats" component={SheetBeats} durationInFrames={90} fps={FPS} width={W} height={H} />
    <Composition id="V2FaceLib" component={SheetFaceLib} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="V2ThumbTest" component={SheetThumbTest} durationInFrames={1} fps={FPS} width={1200} height={230} />
    <Composition id="V2ChairCast" component={SheetChairCast} durationInFrames={90} fps={FPS} width={W} height={H} />
  </>
);
