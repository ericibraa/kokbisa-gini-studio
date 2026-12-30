import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import {
  pressure,
  call,
  choice,
  testimony,
  testimonyStart,
  send,
  interview,
  logIn,
  cliff,
} from "../../data/s4_ep2";

const office = "s3-ep05-posisi-berbalik";
const phone = "s3-ep03-giliran-lole-pengakuan-raka";
const evening = "s2-ep03-seni-pulang-teng-go";
const outside = pressure.durationInFrames;
const desk = outside + call.durationInFrames;
const bag = desk + choice.durationInFrames - cliff;
const cut = testimonyStart + testimony.durationInFrames - cliff;
type Cue = [number, number, string, number, string?, number?];
const cues: Cue[] = [
  [0, outside, "sfx_office_ambience", 0.14],
  [6, 532, "sfx_room_tension", 0.12],
  [logIn - 12, 20, "sfx_paper_slide", 0.28],
  [logIn, 16, "sfx_ui_pop", 0.15],
  // Isolate one carpet footfall at 0.25s and follow each foot plant.
  ...[537, 542, 547, 552, 557, 562, 567, 572, 578].map(
    (f, i): Cue => [f, 5, "sfx_footsteps_calm", 0.28 - i * 0.019],
  ),
  [interview, 22, "sfx_phone_vibrate", 0.38],
  [interview + 5, 26, "sfx_wa_incoming", 0.26],
  [outside, 25, "sfx_phone_ring", 0.17, phone],
  [outside, call.durationInFrames, "sfx_outdoor_breeze_city", 0.17],
  [outside + call.speakerTurns[2].startFrame - 6, 18, "sfx_paper_slide", 0.12],
  [bag - 946, 946, "bgm_reflective_sunset", 0.085, evening],
  [desk, testimonyStart - desk, "sfx_office_ambience", 0.14],
  [desk, 20, "sfx_phone_vibrate", 0.28],
  [desk + 4, 25, "sfx_wa_incoming", 0.21],
  ...[114, 125, 139, 147, 179, 191, 201, 212, 222].map(
    (f): Cue => [desk + f, 4, "sfx_soft_tap", 0.12, "igstory-hari-ibu-ijal"],
  ),
  [desk + send, 22, "sfx_wa_outgoing", 0.35, phone],
  [desk + send + 10, 18, "sfx_paper_slide", 0.29],
  [desk + send + 37, 19, "sfx_paper_slide", 0.25, office, 0.67],
  [desk + send + 52, 8, "sfx_soft_tap", 0.26, "igstory-hari-ibu-ijal", 0.66],
  [outside + 402, 17, "sfx-coffee-sip", 0.127, "kar01-pujian-mahal"],
  [testimonyStart, cut - testimonyStart, "sfx_room_tension", 0.157],
  [testimonyStart + 30, cut - testimonyStart - 30, "sfx_office_ambience", 0.16],
  [testimonyStart + 191, 9, "sfx_soft_tap", 0.29, "igstory-hari-ibu-ijal"],
  [testimonyStart + 207, 25, "sfx_paper_slide", 0.17, office, 0.87],
  [testimonyStart + 255, 32, "sfx_paper_slide", 0.22, office, 0.67],
  [cut, cliff, "sfx_bass_drop", 0.25],
];
export function Sound() {
  return (
    <>
      {cues.map(([start, length, name, volume, source = office, rate = 1]) => (
        <Sequence
          key={start + name}
          layout="none"
          name={name}
          from={start}
          durationInFrames={length}
        >
          <Audio
            src={staticFile("episodes/" + source + "/sfx/" + name + ".wav")}
            volume={volume}
            trimBefore={name === "sfx_footsteps_calm" ? 7 : 0}
            playbackRate={rate}
            loop={length > 300}
          />
        </Sequence>
      ))}
    </>
  );
}
