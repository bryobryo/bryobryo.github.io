const assert = require('node:assert/strict');
const protect = require('./protect-math.cjs');
const kramed = require('kramed');
for (const [input, tex, display] of [
  ['$a_i*b_i+c*d$', 'a_i*b_i+c*d', false],
  [String.raw`\(x_i^2+y_i^2\)`, 'x_i^2+y_i^2', false],
  [String.raw`\[\begin{pmatrix}1&2\\3&4\end{pmatrix}\]`, String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`, true],
  ['$$\nx_1 \\\\ x_2\n$$', '\nx_1 \\\\ x_2\n', true],
  ['中文 $$x_i$$ 后文', 'x_i', false],
  ['`$x_i$`', 'x_i', false],
  ['$\\gamma_*(t)\\equiv z_*$', '\\gamma_*(t)\\equiv z_*', false]
]) {
  const html = kramed(protect(input));
  assert(html.includes('<script type="math/tex' + (display ? '; mode=display' : '') + '">' + tex + '</script>'), input + '\n' + html);
  assert(!html.includes('<em>'), input);
}
for (const code of ['```python\nprint("$a_i*b_i$")\n```', '~~~text\n\\(x_i\\)\n~~~', '`$HOME`', '    print("$x$")\n']) assert.equal(protect(code), code);
assert(protect(String.raw`价格 \$5 和 $x_i$`).includes('<span>$</span>5'));
for (const prose of [String.raw`TC\(Traffic Control\)`, String.raw`if\(false\)`, '\\(x，说明\n\n```java\nMain$$Lambda;\n```\n\n结束\\(false\\)']) assert.equal(protect(prose), prose);
assert(kramed(protect('![图](/image.png)\n$$\nx^2\n$$\n**后文**')).includes('<img src="/image.png"'));
assert(kramed(protect('$x$ **后文**')).includes('<strong>后文</strong>'));
const quote = kramed(protect('> 定义\n> $$\n> x_1+x_2\n> $$\n> **后文**\n'));
assert(quote.includes('<blockquote>') && quote.includes('x_1+x_2\n</script>') && !quote.includes('\n> x_1'));
const inequality = protect(String.raw`范围 \(|z|<X\)，随后求 \(\delta\)。`);
assert.equal((inequality.match(/type="math\/tex"/g) || []).length, 2);
console.log('TeX delimiters, subscripts, products, matrices, legacy inline math and code preservation passed.');
