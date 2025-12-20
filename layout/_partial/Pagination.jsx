import { useHexoContext } from "../_component/HexoContext"


export default function Pagination() {
  const {page, __, url_for} = useHexoContext();
  return <nav id="pagination">
    {page.prev ? <a href={ url_for(page.prev_link) } className="alignleft prev"> { __('prev') } </a> : null }
    {page.next ? <a href={ url_for(page.next_link) } className="alignleft next"> { __('next') } </a> : null }
    <div className="clearfix"></div>
  </nav>
}
