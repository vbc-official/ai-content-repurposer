#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-content-repurposer",
  "title": "AI Content Repurposer - Turn one long-form article, video, or report into 10+ platform-native content assets | Chuyển hóa một nội dung dài thành hơn 10 định dạng đăng đa kênh mạng xã hội",
  "description": "Turn one long-form article, video, or report into 10+ platform-native content assets. Chuyển hóa một nội dung dài thành hơn 10 định dạng đăng đa kênh mạng xã hội. Target: Content Teams, Solo Creators / Đội nội dung, Nhà sáng tạo.",
  "prompts": [
    "Converting a blog post, YouTube script, whitepaper, or podcast transcript into a full week of social content",
    "Adapting one core thesis into LinkedIn posts, X/Threads threads, Instagram/Facebook carousels, short-form video scripts, and email newsletters",
    "Maintaining consistent omnichannel presence for founders or lean marketing teams with limited time"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
