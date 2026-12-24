import { personalData } from "@/../utils/Data/PersonalData";
import { experiences } from "@/../utils/Data/experience";

const facts = [
  { label: "Real name", value: personalData.name },
  { label: "Based in", value: personalData.address },
  { label: "Current mission", value: experiences[0].company },
  { label: "Team", value: "Guides 5 engineers" },
  { label: "Signature move", value: "Angular Signals" },
  { label: "Gadgets", value: "3 Chrome extensions" },
];

/** Fills the empty side of the About section in comic themes. */
const CharacterFile = () => (
  <div className="comic-only">
    <div className="panel character-file">
      <h3>Character file</h3>
      <dl>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

export default CharacterFile;
