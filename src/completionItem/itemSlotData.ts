/*
 * @Author: Wong septwong@foxmail.com
 * @Date: 2024-12-27 14:17:21
 * @LastEditors: Wong septwong@foxmail.com
 * @LastEditTime: 2026-12-11 10:31:02
 * @FilePath: /tdesign-miniprogram-snippets/src/completionItem/itemSlotData.ts
 * @Description:
 */
import { type CompletionSlotObject } from "./types";

export const CompletionSlotData: CompletionSlotObject = {
  // 高阶
  "t-chat-record": {
    attrs: [
      {
        name: "speech-input",
        description: "语音输入按钮插槽，自定义语音输入按钮区域内容",
      },
      {
        name: "speech-no-auth",
        description: "语音授权按钮插槽，自定义语音授权按钮区域内容",
      },
    ],
  },
  "t-chat-sender": {
    attrs: [
      {
        name: "footer-prefix",
        description: "输入框底部左侧插槽，自定义输入框底部区域内容",
      },
      {
        name: "header",
        description: "输入框顶部插槽，自定义输入框顶部区域内容",
      },
      {
        name: "input-prefix",
        description: "输入框左侧插槽，自定义输入框左侧区域内容",
      },
      {
        name: "speech",
        description: "语音输入区域插槽，配合 `allow-speech` 使用",
      },
      {
        name: "suffix",
        description: "输入框底部操作插槽，自定义输入框底部操作区域内容",
      },
    ],
  },
  // 基础
  "t-comment": {
    attrs: [
      { name: "actions", description: "自定义 `actions` 显示内容" },
      { name: "author", description: "自定义 `author` 显示内容" },
      { name: "avatar", description: "自定义 `avatar` 显示内容" },
      { name: "content", description: "自定义 `content` 显示内容" },
      { name: "datetime", description: "自定义 `datetime` 显示内容" },
      { name: "reply", description: "自定义 `reply` 显示内容" },
    ],
  },
  "t-button": {
    attrs: [
      {
        name: "\\-",
        description: "默认插槽，作用同 `content` 插槽",
      },
      {
        name: "content",
        description: "自定义 `content` 显示内容",
      },
      {
        name: "suffix",
        description: "右侧内容，可用于定义右侧图标",
      },
    ],
  },
  "t-icon": {
    attrs: [],
  },
  "t-paragraph": {
    attrs: [
      {
        name: "content",
        description: "自定义 `content` 显示内容",
      },
    ],
  },
  "t-text": {
    attrs: [
      {
        name: "content",
        description: "自定义 `content` 显示内容",
      },
    ],
  },
  "t-title": {
    attrs: [
      {
        name: "content",
        description: "自定义 `content` 显示内容",
      },
    ],
  },
  // 输入
  "t-cascader": {
    attrs: [
      {
        name: "close-btn",
        description: "自定义`close-btn`显示内容",
      },
      {
        name: "header",
        description: "`1.9.1`。头部",
      },
      {
        name: "middle-content",
        description: "`1.12.2`。中间内容",
      },
      {
        name: "title",
        description: "自定义 title 显示内容",
      },
    ],
  },
  "t-form": {
    attrs: [
      {
        name: "help",
        description: "自定义 `help` 显示内容",
      },
      {
        name: "label",
        description: "自定义 `label` 显示内容",
      },
    ],
  },
  "t-radio": {
    attrs: [],
  },
  "t-radio-group": {
    attrs: [],
  },
  "t-rate": {
    attrs: [],
  },
  "t-search": {
    attrs: [
      {
        name: "action",
        description: "自定义 `action` 显示内容",
      },
      {
        name: "left-icon",
        description: "左侧图标",
      },
      {
        name: "right-icon",
        description: "已废弃。自定义 `right-icon` 显示内容",
      },
    ],
  },
  "t-slider": {
    attrs: [],
  },
  "t-textarea": {
    attrs: [],
  },
  // 数据展示
  "t-collapse": {
    attrs: [
      {
        name: "\\-",
        description: "默认插槽，自定义内容区域内容",
      },
    ],
  },
  "t-collapse-panel": {
    attrs: [
      {
        name: "\\-",
        description: "默认插槽，作用同 `content` 插槽",
      },
      {
        name: "content",
        description: "自定义 `content` 显示内容",
      },
      {
        name: "expand-icon",
        description: "自定义 `expand-icon` 显示内容",
      },
      {
        name: "header",
        description: "自定义 `header` 显示内容",
      },
      {
        name: "header-left-icon",
        description: "自定义 `header-left-icon` 显示内容",
      },
      {
        name: "header-right-content",
        description: "自定义 `header-right-content` 显示内容",
      },
    ],
  },
  "t-qrcode": {
    attrs: [
      {
        name: "status-render",
        description: "自定义状态渲染器",
      },
    ],
  },
  "t-dropdown-item": {
    attrs: [{ name: "footer", description: "底部" }],
  },
  "t-table": {
    attrs: [
      {
        name: "cell-empty-content",
        description: "自定义 `cell-empty-content` 显示内容",
      },
      {
        name: "empty",
        description: "自定义 `empty` 显示内容",
      },
      {
        name: "footer-summary",
        description: "自定义 `footer-summary` 显示内容",
      },
      {
        name: "loading",
        description: "自定义 `loading` 显示内容",
      },
    ],
  },
  // 反馈
  "t-popover": {
    attrs: [
      {
        name: "\\-",
        description: "默认插槽，用于自定义触发元素",
      },
      {
        name: "content",
        description: "自定义 `content` 显示内容",
      },
    ],
  },
};
