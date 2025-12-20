import { useHexoContext } from "../_component/HexoContext";

export default function Comment() {
  const { __ } = useHexoContext();
  return <section id="comment">
    <h1 className="title">{__('comment')}</h1>
  </section>
}
