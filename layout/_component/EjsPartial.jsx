import { useHexoContext } from "./HexoContext"
import RawHtml from "./RawHtml"

export default function EjsPartial({src, ...rest}) {
  const { partial } = useHexoContext();
  return <RawHtml>{partial(src, ...rest)}</RawHtml>;
}
