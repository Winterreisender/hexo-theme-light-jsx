import parse from 'html-react-parser';
export default function RawHtml({children}) {
  return <>{
    parse(children)
  }</>
}
