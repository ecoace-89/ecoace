# youtube/ — kênh "The Hot Seat"

Mọi việc dựng video, chương, cảnh, thumbnail, SFX hoặc nhân vật cho kênh này: dùng skill **hot-seat-video** (`.claude/skills/hot-seat-video/SKILL.md` ở gốc repo) để giữ nhất quán nhân vật và cách dựng.

- Kịch bản: `scripts/` · Tài liệu: `docs/` (character-bible, cinematography, shot list từng chương) · Code: `remotion/` · Lời dẫn cho TTS: `voiceover/` (xuất bằng `remotion/tools/export_vo.py`)
- **Quy trình sản xuất cả tập: `PLAYBOOK.md`** (checklist mẫu: `publish/_episode-checklist.md`).
- Chỉ commit code. Video/ảnh render (`remotion/out/`) không lưu git; chỉ render khi người dùng yêu cầu.
- Trả lời người dùng bằng tiếng Việt, ngắn gọn, dễ hiểu.
