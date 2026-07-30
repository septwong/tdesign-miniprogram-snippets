/*
 * @Author: Wong septwong@foxmail.com
 * @Date: 2024-11-07 14:48:49
 * @LastEditors: Wong septwong@foxmail.com
 * @LastEditTime: 2026-01-17 14:14:39
 * @FilePath: /tdesign-miniprogram-snippets/src/jumpComponent/jumpComponentProvider.ts
 * @Description: 在 wxml 页面，'alt + 点击自定义组件的标签名'跳转到对应的组件页面
 */
import * as vscode from "vscode";
import * as fs from "fs";
import * as path from "path";
import { wxTags } from "./wxTagsData";
import { Config, getActiveConfig } from "../config";

const appFile = "app.json";
let rootPath = "";

let jumpCompProvider: vscode.Disposable | undefined; // 存储悬停提供器

function lastLevelDir(filePath: string): string {
  return path.dirname(filePath);
}

function findRootPath(path: string): string {
  const dir = lastLevelDir(path);
  const files = fs.readdirSync(dir);

  if (files.includes(appFile)) {
    return dir;
  } else {
    return findRootPath(dir);
  }
}

/**
 * 将 usingComponents 中的本地路径解析为组件入口文件。
 *
 * 小程序同时支持以下两种约定：
 * - "/components/userinfo/userinfo" -> components/userinfo/userinfo.js
 * - "/components/demo" -> components/demo/index.js
 */
function resolveLocalComponentPath(rootPath: string, compPath: string): string {
  const relativePath = compPath.replace(/^[/\\]+/, "");
  const basePath = path.join(rootPath, relativePath);
  const candidates = compPath.endsWith("/")
    ? [path.join(basePath, "index.js")]
    : [
        `${basePath}.js`,
        path.join(basePath, "index.js"),
      ];

  return candidates.find((candidate) => fs.existsSync(candidate)) || candidates[0];
}

export class jumpCompDefinitionProvider implements vscode.DefinitionProvider {
  constructor(public config: Config) {}

  provideDefinition(doc: vscode.TextDocument, position: vscode.Position, token: vscode.CancellationToken) {
    const lineText = doc.lineAt(position).text;
    const wordRange = doc.getWordRangeAtPosition(position, /[\w|\-]+\b/);
    const tag = (lineText.match(/(?<=<\/?)[\w|\-]+\b/) || [])[0];
    const word = doc.getText(wordRange);

    if (!tag) {
      return;
    }

    if (tag !== word) {
      return;
    }

    if (wxTags.includes(tag)) {
      return [];
    }

    const filePath = doc.fileName;
    let jsonFile = filePath.replace(".wxml", ".json");

    if (!rootPath) {
      rootPath = findRootPath(filePath);
    }

    let config = JSON.parse(fs.readFileSync(jsonFile).toString());
    let compPath;

    if (config.usingComponents && config.usingComponents[tag]) {
      compPath = config.usingComponents[tag];
    }

    // 页面或者组件没有定义，查找一下全局配置
    if (!compPath) {
      jsonFile = path.join(rootPath, appFile);
      config = JSON.parse(fs.readFileSync(jsonFile).toString());

      if (config.usingComponents && config.usingComponents[tag]) {
        compPath = config.usingComponents[tag];
      }
    }

    // 支持四种路径格式：
    // 1. "demo": "/components/demo/index"
    // 2. "demo": "/components/demo/"
    // 3. "demo": "/components/demo"
    // 4. "t-button": "tdesign-miniprogram/button/button"
    let componentPath;

    // 处理 tdesign-miniprogram 组件
    if (compPath.startsWith("tdesign-miniprogram/")) {
      componentPath = path.join(rootPath, `miniprogram_npm/${compPath}.js`);
    }
    // 处理本地组件路径（以/开头或相对路径）
    else if (compPath.startsWith("/") || !compPath.includes("://")) {
      componentPath = resolveLocalComponentPath(rootPath, compPath);
    }
    // 其他情况下直接使用原路径
    else {
      componentPath = path.join(rootPath, `${compPath}.js`);
    }

    return new vscode.Location(vscode.Uri.file(componentPath), new vscode.Position(0, 0));
  }
}

/**
 *  wxml  'alt + '  Component
 * @param e - The configuration change event.
 * @param enableJumpComponent  Component
 * @param context vscode  context
 */
export function jumpCompListener(enableJumpComponent: boolean, context: vscode.ExtensionContext) {
  // console.log("🚀 ~ affectsConfiguration: enableJumpComponent: ", enableJumpComponent, e &&!e.affectsConfiguration('tdesign-miniprogram-snippets.enableJumpComponent'));
  // Removed e && !e.affectsConfiguration(...) check as e is no longer passed
  const { languages } = vscode;
  const wxml = [{ scheme: "file", language: "wxml", pattern: "**/*.wxml" }];
  if (enableJumpComponent) {
    // hover
    if (!jumpCompProvider) {
      // 避免重复注册
      jumpCompProvider = languages.registerDefinitionProvider(wxml, new jumpCompDefinitionProvider(getActiveConfig()));
      context.subscriptions.push(jumpCompProvider);
    }
  } else {
    jumpCompProvider && jumpCompProvider.dispose();
    jumpCompProvider = undefined;
  }
}
