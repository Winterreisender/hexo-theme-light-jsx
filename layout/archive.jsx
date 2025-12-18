import { HexoContext } from "./_component/HexoContext";
import PartialArchive from "./_partial/Archive";

export default function Archive(props) {
  return (
    <HexoContext value={props}>
      <PartialArchive></PartialArchive>
    </HexoContext>
  );
}
