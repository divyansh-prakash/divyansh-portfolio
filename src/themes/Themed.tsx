import { ReactNode } from "react";

/** Shows one wording in the original theme and another in comic themes. */
const Themed = ({ base, comic }: { base: ReactNode; comic: ReactNode }) => (
  <>
    <span className="base-only">{base}</span>
    <span className="comic-only">{comic}</span>
  </>
);

export default Themed;
