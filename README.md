# AI Content Repurposer

> **EN:** Turn one long-form article, video, or report into 10+ platform-native content assets | **VI:** Chuyển hóa một nội dung dài thành hơn 10 định dạng đăng đa kênh mạng xã hội
> **Target Users / Đối tượng:** Content Teams, Solo Creators / Đội nội dung, Nhà sáng tạo | **Group:** Global Bilingual | **Categories:** `Marketing, Writing, Automation`

Turn one long-form article, video, or report into 10+ platform-native content assets. Chuyển hóa một nội dung dài thành hơn 10 định dạng đăng đa kênh mạng xã hội.

---

## When to Use / Khi nào sử dụng

- Converting a blog post, YouTube script, whitepaper, or podcast transcript into a full week of social content.
- Adapting one core thesis into LinkedIn posts, X/Threads threads, Instagram/Facebook carousels, short-form video scripts, and email newsletters.
- Maintaining consistent omnichannel presence for founders or lean marketing teams with limited time.

## Workflow / Quy trình thực hiện

1. **Extract the Insight Core / Trích xuất Lõi thông điệp**:
2. **Map the Pillar-to-Micro Matrix / Lập ma trận Nhân bản nội dung**:
3. **Draft Platform-Native Formats / Viết chuẩn định dạng từng nền tảng**:
4. **Preserve Insight & Adapt Mechanics / Giữ chất xám, đổi hình thức**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-content-repurposer/SKILL.md](./skills/ai-content-repurposer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-content-repurposer/references/templates.md](./skills/ai-content-repurposer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-content-repurposer.git
```

### Antigravity (Plugin)
Copy `ai-content-repurposer/` into your plugins directory / Chép thư mục `ai-content-repurposer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-content-repurposer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-content-repurposer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-content-repurposer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-content-repurposer/SKILL.md` and bilingual templates in `skills/ai-content-repurposer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Converting a blog post, YouTube script, whitepaper, or podcast transcript into a full week of social content"*
- *"Adapting one core thesis into LinkedIn posts, X/Threads threads, Instagram/Facebook carousels, short-form video scripts, and email newsletters"*
- *"Maintaining consistent omnichannel presence for founders or lean marketing teams with limited time"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
