import hljs from "highlight.js/lib/core";
import cpp from "highlight.js/lib/languages/cpp";

hljs.registerLanguage("cpp", cpp);

// Runs on the server at build time, so pages ship pre-highlighted HTML and no highlighter JS.
export function highlightCpp(code: string): string {
  return hljs.highlight(code, { language: "cpp" }).value;
}
