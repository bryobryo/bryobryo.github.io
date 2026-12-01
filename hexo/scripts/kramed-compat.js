/* Keep existing kramed math syntax; complete its Markdown punctuation escapes. */
'use strict';
const kramed = require('kramed');
const punctuation = /\\([!"#$%&'()*+,\-./:;<=>?@[\]\\^_`{|}~])/g;
for (const rule of Object.values(kramed.InlineLexer.rules)) {
  if (rule && typeof rule === 'object') {
    if (rule.url instanceof RegExp && rule.url.source.includes('https?')) {
      // Stop bare URLs at Chinese prose punctuation, as well as whitespace.
      rule.url = /^(https?:\/\/[^\s<，。！？；：、（）【】《》「」]+[^<.,:;"')\]\s，。！？；：、（）【】《》「」])/;
    }
    rule.escape = /^\\([!"#$%&'()*+,\-./:;<=>?@[\]\\^_`{|}~])/;
  }
}
const link = kramed.Renderer.prototype.link;
kramed.Renderer.prototype.link = function(href, title, text) {
  // Autolinks bypass the ordinary inline escape rule.
  href = href.replace(punctuation, '$1');
  if (/^https?:\/\//i.test(text)) text = text.replace(punctuation, '$1');
  return link.call(this, href, title, text);
};
