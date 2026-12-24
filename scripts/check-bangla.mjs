// Every tr('…') text needs a Bangla entry in src/i18n/bn, and every entry a use.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const filesIn = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? filesIn(join(dir, entry.name)) : /\.tsx?$/.test(entry.name) ? [join(dir, entry.name)] : []
  );

const visit = (file, onNode) => {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const walk = (node) => {
    onNode(node, source);
    ts.forEachChild(node, walk);
  };
  walk(source);
};

const translated = new Set();
for (const file of filesIn('src/i18n/bn')) {
  visit(file, (node) => {
    if (ts.isPropertyAssignment(node)) translated.add(node.name.text);
  });
}

const missing = [];
const seen = new Set();
for (const file of filesIn('src').filter((name) => !name.includes('i18n'))) {
  visit(file, (node, source) => {
    // a translation also counts as used when its text is looked up through a variable: tr(topic)
    if (ts.isStringLiteralLike(node)) seen.add(node.text);
    if (!ts.isCallExpression(node) || node.expression.getText(source) !== 'tr') return;
    const text = node.arguments[0];
    if (ts.isStringLiteralLike(text) && !translated.has(text.text)) {
      const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
      missing.push(`${file}:${line + 1}  ${text.text}`);
    }
  });
}
seen.add(/<title>(.*?)<\/title>/.exec(readFileSync('index.html', 'utf8'))[1].replaceAll('&amp;', '&'));
const unused = [...translated].filter((text) => !seen.has(text));

if (missing.length) console.error(`No Bangla for:\n${missing.join('\n')}`);
if (unused.length) console.error(`Not used anywhere:\n${unused.join('\n')}`);
if (missing.length || unused.length) process.exit(1);
console.log(`${translated.size} texts, all translated.`);
