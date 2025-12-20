import { useHexoContext } from "../_component/HexoContext";
import Pagination from './Pagination'

function Item({ item }) {
  const { url_for, config } = useHexoContext();
  return  <article className={ item.layout }>
      <div className="post-content">
        <header>
          <div className="icon"></div>
          <time dateTime={ item.date.toDate().toISOString() }><a href={ url_for(item.path) }>{ item.date.format(config.date_format) }</a></time>
          { item.link  &&  item.title && <h1 className="title link"><a href={ item.link } target="_blank">{ item.title }</a></h1> }
          { item.link  && !item.title && <h1 className="title link"><a href={ item.link } target="_blank">{ item.link  }</a></h1> }
          { !item.link &&                <h1 className="title">     <a href={ url_for(item.path) }>       { item.title }</a></h1> }
        </header>
      </div>
    </article>
}

export default function Archive() {
  const {page, tag, category, __} = useHexoContext();
  let title = '';
  if (page.category) title = page.category;
  if (page.tag) title = page.tag;
  if (page.archive){
    if (page.year) title = page.year + (page.month ? '/' + page.month : '');
    else title = __('archive_a');
  }

  let h2ClassName = '';
  if (page.tag) h2ClassName=tag;
  if (page.category) h2ClassName=category;

  return <>
    <h2 className={`archive-title ${h2ClassName}`}>{title}</h2>
    <div className="archive">
      { page.posts.map((x,i) => <Item key={i} item={x}></Item>) }
      <Pagination />
    </div>
  </>
}
