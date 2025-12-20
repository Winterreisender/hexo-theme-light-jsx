import parse from 'html-react-parser';
export default function RawHtml({children}) {
  return <>{
    parse(children)
  }</>
}

/* Alternative 0
Wait for [React RFC: RawHTML Component](https://github.com/reactjs/rfcs/pull/129) and https://github.com/facebook/react/issues/12014
*/


/* Alternative 1
export default function RawHtml({children}) {
  return <div className="raw_html" style={{display: 'contents'}} dangerouslySetInnerHTML={{__html: children}}></div>
}
*/

/* Alternative 2 **NOT WORK IN HEXO THEME**
import {useRef} from 'react';
export default function RawHtml({children}) {
  const ref = React.useRef();
  // important to not have ANY deps
  React.useEffect(() => ref.current.outerHTML = children, []) 
  return <a ref={ref}/>;
}
*/

/* Alternative 3
import parse from 'html-react-parser';
export default function RawHtml({children}) {
  return <>{
    parse(children)
  }</>
}
*/