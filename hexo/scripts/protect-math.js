'use strict';
const protectMath = require('../tools/protect-math.cjs');
hexo.extend.filter.register('before_post_render', data => {
  if (/\.(?:md|markdown|mkd|mkdn|mdown)$/i.test(data.source || '')) data.content = protectMath(data.content);
  return data;
}, 5);
