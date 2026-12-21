# Submit a game test report / 提交游戏实测

Copy the template into the upstream project's issue form. Nothing is sent automatically. Omit private paths, account names, files, keys or screenshots with personal data. A report that reached a menu isn't a gameplay report; a cap isn't a measurement. If you retest an issue, link the original and keep the older conditions separate.

```text
Upstream project and build/revision / 上游项目与构建：
Public source link (one per report) / 公开来源：
Game, console/edition, exact 16-character Title ID and game update / 游戏、平台/版本、Title ID、更新版本：
Device model and chip, OS version / 设备型号、芯片、系统：
Test date (YYYY-MM-DD, if known) / 测试日期：
Reached (boot / opening / gameplay / save-reload) / 进度：
Scene, resolution, limitations, test duration / 场景、分辨率、限制、时长：
Frame cap and interpolation option (settings only) / 帧上限与插帧设置：
Observed FPS, range or average and measurement method / 实测帧率、范围或均值、测量方法：
FPS measured from game render or displayed output; whether it includes generated frames / 游戏渲染帧或显示输出，是否含生成帧：
Prior report URL and what changed (retest only) / 复测对应的旧报告及区别：
```

Use the issue or exact comment permalink as the report's identity. Reviewers deduplicate the same project, exact game ID/console and source URL; independent scenes can be multiple observations within one report. Do not repeat a claim as a second report just because it has a second link. Use “unknown” for values that were not recorded.
