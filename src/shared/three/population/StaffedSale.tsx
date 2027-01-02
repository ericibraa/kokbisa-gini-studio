import { Extra } from "./Extra";
import { catalog, service } from "./schedule";
import { Sale } from "../sets/interiors/Interactions";
import { Palm } from "../MotionProps";

export function StaffedSale({
  frame,
  waiting = false,
}: {
  frame: number;
  waiting?: boolean;
}) {
  return (
    <Sale
      f={frame}
      waiting={waiting}
      clerk={(action) => (
        <>
          <Extra
            person="ratih"
            a={service(frame, action)}
            leftWrist={action.giver.target}
          />
          <Palm actor={action.giver} skin={catalog.ratih.skin} />
        </>
      )}
    />
  );
}
