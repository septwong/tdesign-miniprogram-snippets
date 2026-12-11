import * as assert from "assert";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as vscode from "vscode";

let fixtureDir: string;

async function complete(tag: string, attrs = "") {
  const prefix = `<${tag} ${attrs}`;
  const path = join(fixtureDir, `${tag}.wxml`);
  await writeFile(path, `${prefix}></${tag}>`);
  const document = await vscode.workspace.openTextDocument(path);
  assert.strictEqual(document.languageId, "wxml");
  const list = await vscode.commands.executeCommand<vscode.CompletionList>(
    "vscode.executeCompletionItemProvider",
    document.uri,
    new vscode.Position(0, prefix.length),
  );
  return (name: string) =>
    list.items.filter(({ label }) => (typeof label === "string" ? label : label.label) === name);
}

suite("TDesign 1.18.1 WXML completions", () => {
  suiteSetup(async () => {
    fixtureDir = await mkdtemp(join(tmpdir(), "tdesign-wxml-"));
    const extension = vscode.extensions.getExtension("SeptWong.tdesign-miniprogram-snippets");
    assert.ok(extension);
    await extension.activate();
  });

  suiteTeardown(async () => {
    if (fixtureDir) {
      await rm(fixtureDir, { recursive: true, force: true });
    }
  });

  test("completes Popup max-width and uses one z-index with the Popup default", async () => {
    const items = await complete("t-popup", "placement='bottom' ");
    assert.strictEqual(items("max-width").length, 1);
    assert.strictEqual(items("z-index").length, 1);
    assert.match(items("z-index")[0].detail ?? "", /11500/);
  });

  test("completes SwipeCell full-swipe and documents center alignment on Form and FormItem", async () => {
    const swipe = await complete("t-swipe-cell");
    assert.strictEqual(swipe("full-swipe").length, 1);
    assert.match(swipe("full-swipe")[0].detail ?? "", /false/);
    for (const tag of ["t-form", "t-form-item"]) {
      const [item] = (await complete(tag))("content-align");
      assert.ok(item?.documentation instanceof vscode.MarkdownString);
      assert.match(item.documentation.value, /left\/center\/right/);
    }
  });

  test("inserts the Comment long-press binding and includes both Markdown type links", async () => {
    const items = await complete("t-comment");
    const [event] = items("bind:long-press");
    assert.ok(event?.insertText instanceof vscode.SnippetString);
    assert.strictEqual(event.insertText.value, "bind:long-press='${1}'");
    for (const name of ["actions", "avatar"]) {
      assert.ok(items(name).some(({ documentation }) =>
        documentation instanceof vscode.MarkdownString &&
        documentation.value.includes("[详细类型定义](https://github.com/Tencent/tdesign-miniprogram/"),
      ));
    }
  });

  test("completes DropdownItem footer and keep-label-active together", async () => {
    const items = await complete("t-dropdown-item");
    assert.strictEqual(items("footer").length, 1);
    assert.strictEqual(items("keep-label-active").length, 1);
  });

  test("documents Table ellipsis as column options, not tag attributes", async () => {
    const items = await complete("t-table");
    const [columns] = items("columns");
    assert.ok(columns?.documentation instanceof vscode.MarkdownString);
    assert.match(columns.documentation.value, /`ellipsis`.*`ellipsisTitle`/);
    assert.strictEqual(items("ellipsis").length, 0);
    assert.strictEqual(items("ellipsis-title").length, 0);
  });
});
