/* Keep published Astro article URLs working after the return to Hexo. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
hexo.extend.generator.register('legacy-astro-redirects', function () {
  const redirects = JSON.parse(fs.readFileSync(path.join(hexo.base_dir, 'astro-redirects.json'), 'utf8'));
  return Object.entries(redirects).map(([from, to]) => {
    const href = encodeURI(to);
    return { path: from.replace(/^\//, '') + 'index.html', data: '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>bryobryo</title><link rel="canonical" href="' + escape(new URL(href, hexo.config.url).href) + '"><meta http-equiv="refresh" content="0;url=' + escape(href) + '"><p><a href="' + escape(href) + '">阅读文章</a></p><script>location.replace(' + JSON.stringify(href) + '+location.search+location.hash)</script></html>' };
  });
});
