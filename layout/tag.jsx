import { HexoContext } from "./_component/HexoContext";
import Archive from "./_partial/Archive";

export default function Post(props) {
  return (
    <HexoContext value={props}>
      <Archive />
    </HexoContext>
  );
}
