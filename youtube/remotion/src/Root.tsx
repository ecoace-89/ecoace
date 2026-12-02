import React from "react";
import { Composition, Still } from "remotion";
import { Hook, HOOK_FRAMES } from "./Hook";
import { HookV2, HOOK_V2_FRAMES } from "./HookV2";
import { MascotSheet } from "./MascotSheet";
import { FPS, H, W } from "./theme";

export const Root: React.FC = () => (
  <>
    <Composition id="HookV2" component={HookV2} durationInFrames={HOOK_V2_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Hook" component={Hook} durationInFrames={HOOK_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="MascotSheet" component={MascotSheet} width={W} height={H} />
  </>
);
