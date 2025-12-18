import { useHexoContext } from "../_component/HexoContext";
import RawHtml from '../_component/RawHtml'

function Widget({ name }) {
  const {partial} = useHexoContext()
  if(name[0] === name[0].toUpperCase()) { // isJsxCase
    const Widget = require(`../_widget/${name}`).default;
    return <Widget></Widget>
  } else { // is_ejs_case
    return <RawHtml>{ partial('./_widget/' + name) }</RawHtml> // Single dot instead of two, weird...
  }
}

export default function Sidebar() {
  const { theme } = useHexoContext();
  return <aside id="sidebar" className="alignright">
    {theme.widgets.map(w =>
      <Widget key={w} name={w}></Widget>
    )}
  </aside>
}
