const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  const h1Regex = /^#\s(.*)$/gm;
  const h2Regex = /^##\s(.*)$/gm;
  const h3Regex = /^###\s(.*)$/gm;
  const boldAsteriskRegex = /\*\*(.*)\*\*/g;
  const boldUnderlineRegex = /__(.*)__/g;
  const italicAsteriskRegex = /\*(.*)\*/g;
  const italicUnderlineRegex = /_(.*)_/g;
  const imgRegex = /!\[(.*)\]\((.*)\)/g;
  const linkRegex = /(?<!\!)\[(.*)\]\((.*)\)/g
  const blockquoteRegex = /^\s*>\s(.*)/gm;

  const h1Replace = markdownInput.value.replace(h1Regex, "<h1>$1</h1>")

  const h2Replace = h1Replace.replace(h2Regex, "<h2>$1</h2>")

  const h3Replace = h2Replace.replace(h3Regex, "<h3>$1</h3>")

  const boldAsteriskReplace = h3Replace.replace(boldAsteriskRegex, "<strong>$1</strong>")

  const boldUnderlineReplace = boldAsteriskReplace.replace(boldUnderlineRegex, "<strong>$1</strong>")

  const italicAsteriskReplace = boldUnderlineReplace.replace(italicAsteriskRegex, "<em>$1</em>")

  const italicUnderlineReplace = italicAsteriskReplace.replace(italicUnderlineRegex, "<em>$1</em>")


  const imgReplace = italicUnderlineReplace.replace(imgRegex, "<img src=\"$2\" alt=\"$1\" />");
  

  const linkReplace = imgReplace.replace(linkRegex, "<a href=\"$2\">$1</a>");

  const blockquoteReplace = linkReplace.replace(blockquoteRegex, "<blockquote>$1</blockquote>")


  return blockquoteReplace;

}

markdownInput.addEventListener("input", () => {
  htmlOutput.textContent = convertMarkdown();
  preview.innerHTML = convertMarkdown();
  })

