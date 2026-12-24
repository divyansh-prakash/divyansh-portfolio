import { ReactNode } from "react";

type Props = { base: ReactNode; comic: ReactNode; cinema: ReactNode };

/** The same heading, worded for each kind of theme. CSS shows one. */
const Themed = ({ base, comic, cinema }: Props) => (
  <>
    <span className="base-only">{base}</span>
    <span className="comic-only">{comic}</span>
    <span className="cinema-only">{cinema}</span>
  </>
);

export default Themed;
