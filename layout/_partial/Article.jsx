import { useHexoContext } from "../_component/HexoContext";
import Covers from "./post/Covers"
import Title from "./post/Title"
import PostTag from "./post/Tag"
import PostCategory from "./post/Category"
import Comment from "./Comment";
import RawHtml from "../_component/RawHtml"

export default function Article({item, index}) {
  const {theme, url_for, config} = useHexoContext();

  return <>
  <article id={`${item.layout}-${item.slug}`} className={`h-entry ${item.layout}`} itemProp="blogPost" itemScope itemType="https://schema.org/BlogPosting">
    { item.photos && <Covers item={item}></Covers> }
    <div className="post-content">
      <header>
        { item.layout != 'page' && <>
            <div className="icon"></div>
            <time className="dt-published" dateTime={item.date.toDate().toISOString()}><a href={url_for(item.path)}>{ item.date.format(config.date_format) }</a></time>
          </>
        }
        <Title item={item} index={index} />
      </header>
      <div className="e-content entry" itemProp="articleBody">{ <RawHtml>{ index ? (item.excerpt || item.content) : item.content }</RawHtml> }</div>

      <footer>
        {
          index && item.excerpt &&
          <div className="alignleft">
            <a href={url_for(item.path) + '#more'} className="more-link">{theme.excerpt_link}</a>
          </div>
        }
        {
          !index && item.tags && item.tags.length>0       && <PostTag      item={item} index={index} />
        }
        {
          item.categories     && item.categories.length>0 && <PostCategory item={item} index={index} />
        }
        <div className="clearfix"></div>
      </footer>
      </div>
    </article>
    { config.comment_provider && !index && <Comment />}
  </>
}
