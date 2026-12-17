import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
