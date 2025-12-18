# Light-JSX

A simple JSX version of [hexo-theme-light](https://github.com/hexojs/hexo-theme-light).


## Installation

> TIPS: This is designed as a template for writting your own Hexo theme instead of a production-level hexo theme.

```sh
npm install react react-dom hexo-renderer-jsx html-react-parser
```

```diff
_config.yml
- theme: some-theme
+ theme: light-jsx
```

## etc
1. Some EJS widget are not reimplemented by design to show the compatibility for EJS.
2. Some contents are not implemented like comments, fancybox, etc.
3. There're new 3 React component. `HexoContext` provdes a React context and hook for Hexo locals like `url_for`, `css`. `RawHtml` and `EjsPartial` are designed to work with `.ejs` files.

# License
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
