import { SECTION_COMMANDS } from "./components/commands";
import { Block, sections } from "./components/sections";
import { Terminal } from "./components/Terminal";

export default function Home() {
  return (
    <Terminal>
      {SECTION_COMMANDS.map((command) => {
        const Section = sections[command];
        return (
          <Block key={command} command={command}>
            <Section />
          </Block>
        );
      })}
    </Terminal>
  );
}
