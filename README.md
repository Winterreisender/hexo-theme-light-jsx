# Light-JSX

A minimal yet complete JSX implementation of [hexo-theme-light](https://github.com/hexojs/hexo-theme-light), with slight tweaks.   
This is designed to be a template or kick starter for your own Hexo JSX theme.  


## Installation

```sh
npm install hexo-renderer-jsx html-react-parser
```

```diff
_config.yml
- theme: some-theme
+ theme: hexo-theme-light-jsx
```

## Dependencies
1. `hexo-renderer-jsx@^2.0.0`
2. `html-react-parser@^5.2.11` only used for `<RawHtml>` and has some alternatives inside `RawHtml.jsx`.

## Compatibility

### ✅`<head>`

- ✅Use the proper [DOCTYPE](https://en.wikipedia.org/wiki/Document_Type_Declaration).
  If you don't know which doctype you should use, `<!DOCTYPE html>` is recommended.
- UTF8 charset

    ``` html
    <meta charset="utf-8">
    ```

- ✅Proper titles for different pages
- ✅Favicon support

    ``` html
    <link rel="icon" href="path/of/favicon">
    ```

### ✅Index

- ✅Only display excerpts. (Better with a "Read More" link)
- ✅[Pagination](https://hexo.io/docs/configuration.html#Pagination)

### Post

- ✅Display post categories and tags.
- ⛔Disqus comment support.
- ✅Display the post date.
- ✅Support `photos` in front-matter.
- ✅Posts without title should be accessible.


### ⛔Performance

- ⛔Use [fragment_cache](https://hexo.io/docs/helpers.html#fragment_cache)
  It caches render result across post/pages, see [#1769](https://github.com/hexojs/hexo/issues/1769) for the impact

### Optional

- ✅(but minimal) Responsive design
- ✅(not tested) i18n
- ✅(added with [Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API)) Post share
- ✅SEO
- ✅RSS [Autodiscovery](https://www.rssboard.org/rss-autodiscovery) support
  * Example:
  ``` html
  <link rel="alternate" href="path/of/rss" type="application/atom+xml">
  ```
  * Some RSS plugins (e.g. [hexo-generator-feed](https://github.com/hexojs/hexo-generator-feed) 2.1+) insert autodiscovery by default. There is a slight performance benefit if a theme inserts it, instead of the plugin. To take advantage of that, autodiscovery needs to be disabled in the plugin.
    ``` yml
    feed:
      autodiscovery: false
    ```
  * hexo-generator-feed plugin could generate more than one type of RSS (e.g. Atom & RSS2). Here is an example EJS snippet for multi-format support by utilizing [`feed_tag`](https://hexo.io/docs/helpers#feed-tag) helper:
    ``` js
    <%- feed_tag() %>
    ```
    * If you want to support other plugins, in addition to hexo-generator-feed:
    ``` js
    <% if (config.feed) { %>
      <%- feed_tag() %>
    <% } else if (theme.rss) { %>
      <%- feed_tag(theme.rss) %>
    <% } %>
    ```
  * If you decide to support autodiscovery, we recommend checking the updates of [hexo-generator-feed](https://github.com/hexojs/hexo-generator-feed/releases) (or any other RSS plugin that your theme prefers) from time to time. The configuration and functionality of an RSS plugin may change over time.


## What's changed comparing to hexo-theme-light
1. Some EJS widget are not reimplemented by design to show the compatibility for EJS.
2. There're 3 util React components. 
  - `HexoContext` provdes a React context and a hook for Hexo locals like `url_for`, `css`. 
  - `RawHtml` and `EjsPartial` are designed to work with `.ejs` files and other Hexo APIs.
3. Some behaviors are slightly changed, eg. always show `Read More` in index, and move tags and categories to the right.
4. Fancybox is update to v6, a `Share` button is added using `Web Share API` for passing the `hexo-theme-unit-test`



## License
```text
Copyright 2025 Winterreisender

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```
