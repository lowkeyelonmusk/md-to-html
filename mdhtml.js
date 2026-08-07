const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

const convertMarkdown = () => {
  const md = markdownInput.value;

  const allow = /^[^a-z0-9]/igm;
  const regexes = [ 
    { rule: /\s*([#]{1,6})\s(.+)/igm, template: (m, p1, p2) => {
      const level = p1.length;
      return `<h${level}>${p2}</h${level}>`
    } }, 
    { rule: /([*]{2}|[_]{2})([a-z].+)\1/igm, template: `<strong>$2</strong>` },
    { rule: /([*]{1}|[_]{1})([a-z].+)\1/igm, template: `<em>$2</em>` },
    { rule: /!\[([^\[\]]+)\]\(([^\[\]]+)\)/igm, template: `<img alt="$1" src="$2">` }, 
    { rule: /\[([^\[\]]+)\]\(([^\[\]]+)\)/igm, template: `<a href="$2">$1</a>` }, 
    { rule: /\s*[>]\s(.+)/igm, template: `<blockquote>$1</blockquote>` } 
  ]

  let result = md;
  if (allow.test(md)) {
    const supported = regexes.filter(r => r.rule.test(md));
    supported.forEach(el => {
      result = result.replace(el.rule, el.template)
    }) 
  }
  
  htmlOutput.textContent = result;
  preview.innerHTML = result;
  return result
}

markdownInput.addEventListener("input", convertMarkdown)