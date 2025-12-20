import { useHexoContext } from "../_component/HexoContext";
import RawHtml from "../_component/RawHtml";

export default function Head() {
  const {config, page, strip_html, favicon_tag, theme, feed_tag, css, __} = useHexoContext()

  let title = [];
  if (page.current > 1) title.push(__('page', page.current));
  if (page.title) title.push(page.title);
  if (page.category) title.push(page.category);
  if (page.tag) title.push(page.tag);
  if (page.archive){
    if (page.year) title.push(__('archive_b', page.year + (page.month ? '/' + page.month : '')));
    else title.push(__('archive_a'));
  }
  title.push(config.title);

  const description = page.description ||
    config.description ||
    ( page.excerpt && strip_html(page.excerpt).replace(/^\s*/, '').replace(/\s*$/, '') ) ||
    ( page.content && strip_html(page.content).replace(/^\s*/, '').replace(/\s*$/, '').substring(0, 150));

  return <head>
    <meta charSet="utf-8"></meta>
    <title>{ title.join(' | ')}</title>
    { config.author     && <meta name="author" content={config.author}></meta> }
    <meta name="description" content={ description }></meta>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"></meta>
    { page.title   && <meta property="og:title"     content={page.title} /> }
    { config.title && <meta property="og:site_name" content={config.title} /> }
    <meta property="og:image" content={ page.cover || config.cover } />

    <RawHtml>{ favicon_tag('favicon.png') }</RawHtml>
    {  config.feed && <RawHtml>{ feed_tag() }</RawHtml> }
    { !config.feed && theme.rss && <RawHtml>{ feed_tag(theme.rss) }</RawHtml> }
    <RawHtml>{ css('css/style.css') }</RawHtml>
    {/* <RawHtml>{'<!--[if lt IE 9]><script src="https://cdn.jsdelivr.net/npm/html5shiv@3.7.3/dist/html5shiv.min.js"></script><![endif]-->'}</RawHtml>*/}
  </head>
}
