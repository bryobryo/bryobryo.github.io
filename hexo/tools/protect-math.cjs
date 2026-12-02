// Protect TeX before Markdown can interpret underscores, stars or backslashes.
module.exports = function protectMath(text) {
  let result = '', i = 0;
  const escaped = at => { let n = 0; while (at > 0 && text[--at] === '\\') n++; return n % 2 === 1; };
  const script = (tex, display) => {
    const node = '<script type="math/tex' + (display ? '; mode=display' : '') + '">' + tex.replace(/<\/script/gi, '<\\/script') + '</script>';
    return display ? '\n\n' + node + '\n\n' : '<span class="math-inline">' + node + '</span>';
  };
  while (i < text.length) {
    const rest = text.slice(i);
    const lineStart = i === 0 || text[i - 1] === '\n';
    if (lineStart) {
      const quote = rest.match(/^(?: {0,3}>[^\n]*(?:\n|$))+/);
      if (quote) {
        const endsInNewline = quote[0].endsWith('\n');
        const inner = quote[0].replace(/^ {0,3}> ?/gm, '');
        const protectedQuote = protectMath(inner).replace(/\n$/, '');
        result += protectedQuote.split('\n').map(line => '> ' + line).join('\n') + (endsInNewline ? '\n' : '');
        i += quote[0].length; continue;
      }
      const fence = rest.match(/^ {0,3}(`{3,}|~{3,})[^\n]*(?:\n|$)/);
      if (fence) {
        const close = new RegExp('^ {0,3}' + fence[1][0] + '{' + fence[1].length + ',}[^\\S\\n]*(?:\\n|$)', 'm');
        const tail = rest.slice(fence[0].length), match = close.exec(tail);
        const length = match ? fence[0].length + match.index + match[0].length : rest.length;
        result += rest.slice(0, length); i += length; continue;
      }
      const indent = rest.match(/^(?: {4}|\t)[^\n]*(?:\n|$)/);
      if (indent) { result += indent[0]; i += indent[0].length; continue; }
    }
    const html = rest.match(/^<(script|pre|code|style|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/i) || rest.match(/^<\/?[A-Za-z][\w:-]*(?:\s+[A-Za-z_:][\w:.-]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/);
    if (html) { result += html[0]; i += html[0].length; continue; }
    if (text[i] === '`') {
      const run = rest.match(/^`+/)[0], end = text.indexOf(run, i + run.length);
      if (end !== -1) {
        const inner = text.slice(i + run.length, end);
        result += run.length === 1 && /^\$[^$\n]+\$$/.test(inner) ? script(inner.slice(1, -1), false) : text.slice(i, end + run.length);
        i = end + run.length; continue;
      }
    }
    if (rest.startsWith('\\$') && !escaped(i)) { result += '<span>$</span>'; i += 2; continue; }
    let open = '', close = '', display = false;
    if (!escaped(i)) {
      if (rest.startsWith('\\(')) { open = '\\('; close = '\\)'; }
      else if (rest.startsWith('\\[')) { open = '\\['; close = '\\]'; display = true; }
      else if (rest.startsWith('$$')) { open = close = '$$'; }
      else if (rest[0] === '$' && rest[1] && !/\s/.test(rest[1])) { open = close = '$'; }
    }
    if (open) {
      let end = text.indexOf(close, i + open.length);
      while (end !== -1 && (escaped(end) || (close === '$' && (/\s/.test(text[end - 1]) || text[end + 1] === '$')))) end = text.indexOf(close, end + close.length);
      const inner = end === -1 ? '' : text.slice(i + open.length, end);
      const crossesCode = /(?:^|\n) {0,3}(?:`{3,}|~{3,})/.test(inner);
      const inlineParagraph = !['$', '\\('].includes(open) || !/\n\s*\n/.test(inner);
      // Old exports also escape ordinary parentheses/brackets. Require math
      // content before interpreting those punctuation escapes as TeX.
      const latexContent = /\\[A-Za-z]+|[_^{}=<>|]|(?<!\\)[+*/]/.test(inner) || /^[a-zA-Z0-9]{1,3}$/.test(inner);
      const bracketMath = !['\\(', '\\['].includes(open) || (latexContent && !/\n\s*\n/.test(inner));
      if (end !== -1 && inner && !crossesCode && inlineParagraph && bracketMath) {
        if (open === '$$') {
          const prefix = text.slice(text.lastIndexOf('\n', i - 1) + 1, i);
          const suffix = text.slice(end + 2).split('\n')[0];
          display = /^[\s>]*$/.test(prefix) && /^\s*$/.test(suffix);
        }
        result += script(inner, display); i = end + close.length; continue;
      }
    }
    result += text[i++];
  }
  return result;
};
