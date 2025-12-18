import { useHexoContext } from "../_component/HexoContext";
import Gallery from "./post/Gallery"
import Title from "./post/Title"
import {Tag as PostTag} from "./post/Tag"
import {Category as PostCategory} from "./post/Category"
import Comment from "./Comment";

export default function Article({item, index}) {
  const {theme, url_for, config} = useHexoContext();

  return <>
  <article id={`${item.layout}-${item.slug}`} className={`h-entry ${item.layout}`} itemProp="blogPost" itemScope itemType="https://schema.org/BlogPosting">
    { item.photos && <Gallery item={item}></Gallery> }
    <div className="post-content">
      <header>
        { item.layout != 'page' && <>
            <div className="icon"></div>
            <time className="dt-published" dateTime={item.date.toDate().toISOString()}><a href={url_for(item.path)}>{ item.date.format(config.date_format) }</a></time>
          </>
        }
        <Title item={item} index={index} />
      </header>
      { index ? item.excerpt && 'NO_EXCERPT' :
        <div className="e-content entry" itemProp="articleBody" dangerouslySetInnerHTML={{__html: item.content}}></div>
      }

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
    { !index && <Comment />}
  </>
}
