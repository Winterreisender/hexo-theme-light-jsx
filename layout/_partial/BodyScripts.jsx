// import {UserHexoContext} from '../UserHexoContext';
import {useHexoContext} from '../_component/HexoContext';

function FancyBoxScripts() {
  return <>
    <script src="fancybox/jquery.fancybox.pack.js"></script>
    <link rel="stylesheet" href="fancybox/jquery.fancybox.css" />
    <script>(function($){$('.fancybox').fancybox()})(jQuery);</script>
  </>
}

export default function BodyScripts() {
  const {theme} = useHexoContext();

  return <>
    <script src='js/jquery-3.4.1.min.js'></script>
    <script src='js/jquery.imagesloaded.min.js'></script>
    <script src='js/gallery.js'></script>
    { theme.fancybox ?? <FancyBoxScripts /> }
  </>
}
