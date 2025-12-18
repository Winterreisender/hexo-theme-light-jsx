import { HexoContext } from "./_component/HexoContext";
import Article from "./_partial/Article"
import Pagenation from './_partial/Pagination'

export default function Index(props) {
  const {page} = props;
  return <HexoContext value={props}>
    {page && page.posts.map((item, i)=>
      <Article item={item} index={true} key={i}></Article>
    )}
    <Pagenation />
  </HexoContext>
}
