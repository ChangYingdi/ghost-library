# 查库留痕 — Kiroween 2026 方向排查 (2026-11-29)

结论：最初想做的两个方向都撞题了，已经避开。最终方向是 Ghost Library
（图书卡片目录 + 借出账本 + 到期日历），与下面三单的核心循环都不重叠。

## 1. RSS 阅读器 — 撞题，毙掉
- **GhostFeed** (Devpost, Kiroween 2026, Resurrection, 2026-11-05 发布):
  "RSS, back from the dead" — 订阅任意 RSS/Atom、Graveyard（90 天未更新判死）、
  替死源推荐替代源、每日摘要。https://devpost.com/software/ghostfeed
- **Revenant Reader** (Kiroween 2026, Resurrection): "RSS, back from the dead" —
  本地优先阅读器 + 内置 MCP 服务器，让 AI agent 也能读订阅。
  http://glama.ai/mcp/servers/edwinibnu97/revenant-reader
- **Tributary** (Dev.to): Google Reader + Yahoo Pipes 复活，阅读器 + 拖拽式
  管道画布，Gemma 模型做摘要/过滤。
- 判定：再做一个 RSS 阅读器就是重复投稿。RSS 方向毙掉。

## 2. 厨房 / 食材 → 菜谱匹配 — 撞题，毙掉
- **Party Cauldron** (Kiroween 2026, YouTube 演示, https://party-cauldron.pages.dev/):
  离线厨房系统，冰箱库存 → 保质期 → 菜谱匹配 → 购物清单 → 聚会份量缩放
  （1–20 人份）。57 种食材保质期表、47 道菜谱、按量匹配（1 克豆腐不匹配，
  300 克才匹配）、份量换算。MIT 开源，`.kiro` 在根目录。
- 判定：食材 → 菜谱匹配的核心循环已被这单占了。厨房方向毙掉。

## 3. 法医取证流水线 — 撞题，避开
- **PhantomGlass v3.0** (GitHub, Kiroween 2026, Frankenstein):
  7 器官零云端取证流水线 + Chrome MV3 扩展 + 7 工具 MCP 服务器。
  https://github.com/jashory/phantomglass-kiroween
- 判定：Frankenstein 类别里取证方向已被占。取证方向避开。

## 4. 最终方向：Ghost Library — 未发现撞题
- 核心循环：加书 → 借出（盖到期日章）→ 逾期变红 → 还回 / 丢失记重置费用。
- 搜索 "Kiroween 2026 home library lending tracker" 未找到同类 Kiroween 投稿；
  搜索 "Kiroween 2026 community corkboard" 也未找到同类投稿（只有一个
  hackathon 榜单站 Bord，与社区活动板不是一回事）。
- 实质差异：Ghost Library 的对象是实体书、借给真人、有到期日和重置费用
  （USD）。上面三单分别是：读 RSS、做饭、做法医取证——没有一单是
  “图书目录 + 借出账本 + 到期日历”三合一。
- 风险提示：Kiroween 注册人数已超 19,000 人（Devpost 页面数据），提交后
  仍可能出现同类投稿。提交前（12 月 4 日）须在 Devpost 上再搜一次
  "library / lending"，如有高度雷同，须在 24 小时内做出实质差异或换方向。

## 自己有没有交过重复的
- 本工作区此前没有 Kiroween 投稿，没有交过 Ghost Library，也没有交过
  RSS / 厨房方向的稿子。无重复提交。

## 5. 复核（第二遍，2026-11-29 推进时重搜）
- 搜 "Kiroween 2026 home library lending tracker"、"Kiroween 2026 library
  lending books"、"Ghost Library Kiroween 2026 Devpost"、"devpost Kiroween
  2026 submissions book lending library due date"：**没有找到图书借出
  / 家庭图书馆 / 到期日追踪类的 Kiroween 投稿**。没有一单的核心循环是
  “加书 → 借给真人 → 到期日 → 逾期 → 还回 / 丢失记重置费用”。
- 最接近的邻居（仍不撞题）：
  - **Stitched Ledger** (Devpost, Kiroween 2026, Frankenstein, 2026-11-17
    发布, https://devpost.com/software/stitched-ledger)：确定性表格查
    询引擎，自称 "a librarian, not a brain"，内置账本是 48 行合成的
    弗兰肯斯坦实验室库存表和 36 行小店赊账表。**差异：** 它回答表格里
    的问题（查格子、拒绝编造），没有书、没有借书人、没有借出状态机、
    没有到期日和逾期计算。账本是名词相同、循环不同。
  - **Grave Recall** (Costume Contest)：背单词间隔重复应用，卡片逾期
    是记忆衰减的可视化，不是借书。对象是单词卡，不是实体书。
  - **GhostPR** (Frankenstein)：屏幕录制 → 验证过的 Git PR，与图书无关。
  - **Promesses Fantômes / Ghost Pledges**：公开承诺变成幽灵，与图书无关。
  - **Buku Bon**：语音优先的账本骨架（印尼语），是记账本，不是借书。
- 注册人数已从 19,000+ 涨到约 20,027 人（Devpost 各选手页显示），
  投稿仍在增加。**12 月 4 日提交前须在 Devpost 上再搜一次
  "library / lending"，如有高度雷同，须在 24 小时内做出实质差异。**
