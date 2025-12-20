import {useHexoContext} from '../_component/HexoContext';
import RawHtml from '../_component/RawHtml';

function FancyBoxScripts() {
  return <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fancyapps/ui@6.1/dist/fancybox/fancybox.css" />
    <script src="https://cdn.jsdelivr.net/npm/@fancyapps/ui@6.1/dist/fancybox/fancybox.umd.js"></script>
    <script src="/js/fancybox.js"></script>
  </>;
}

export default function BodyScripts() {
  const {theme} = useHexoContext();
  return <>
    { theme.fancybox ? <FancyBoxScripts /> : <></> }
  </>
}
