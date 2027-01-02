"use strict";

const fallback = {
  "_hostNote": "发布时将各平台的 downloadUrl 填为 GitHub Releases、R2 或 dl.ningye.win 的真实 HTTPS 文件直链。留空时显示「下载链接待挂载」。如需直接预览同步更新，请将本文件内容同步到 app.js 的 fallback。跨域托管请配置附件下载响应头，允许跨域 HEAD 请求可启用失效链接提示。",
  "latest": "2.3.0",
  "channel": "stable",
  "platforms": {
    "win32-x64": {
      "name": "Windows x64",
      "file": "wow-voice-win-x64-setup-2.3.0.exe",
      "requirements": "Windows 10 / 11 · x64 一键安装版（免管理员 · 秒开）",
      "bytes": 116429581,
      "sha256": "644546c87729ce6151b9134fd54c4680c70c7c2463de967ca5beddb620bde793",
      "downloadUrl": "https://nyx-594a.obs.cn-north-4.myhuaweicloud.com/releases/v2.3.0/wow-voice-win-x64-setup-2.3.0.exe"
    },
    "darwin-arm64": {
      "name": "macOS Apple Silicon",
      "file": "wow-voice-2.3.0-arm64.dmg",
      "requirements": "macOS 12+ · Apple Silicon",
      "bytes": 141263164,
      "sha256": "90b3a4f831256581915a01fa650957610f28dcb9a0e2c971be0d4ea1d19a33bf",
      "downloadUrl": "https://nyx-594a.obs.cn-north-4.myhuaweicloud.com/releases/v2.3.0/wow-voice-2.3.0-arm64.dmg"
    },
    "android-apk": {
      "name": "Android APK",
      "file": "wow-voice-android-2.3.0.apk",
      "requirements": "Android 10+ · 手机与平板通用（正式签名版）",
      "bytes": 20852775,
      "sha256": "1fb6630d5dd1e601980001bdbe2361a4bed8545f4cbad3cb5dbae96df7bdb8ef",
      "downloadUrl": "https://github.com/Oldning418/wow-voice-releases/releases/download/v2.3.0/wow-voice-android-2.3.0.apk"
    }
  },
  "releases": [
    {
      "version": "2.3.0",
      "date": "2027-01-02",
      "changes": [
        [
          "新增",
          "上线正式服 12.1.7（MN Season 2）全 13 职业 × 40 专精攻略与大秘境路线模块：涵盖属性阈值、附魔宝石、美化、消耗品、BiS 饰品、IO 前 50 英雄天赋分布及暴雪一键导入天赋码。"
        ],
        [
          "新增",
          "全 40 专精支持大秘境 / 团本双环境同步的 3D 双面翻转主循环卡片（正面单体 / 背面 AOE），6 大坦克背面集成 4 步拉怪聚怪 / 团本换坦接 Add 手法；按专精精确隔离英雄天赋协同机制，杜绝跨专精串分支。"
        ],
        [
          "新增",
          "8 大现役大秘境副本分档路线（10-12 / 13-15 / 16-25 严格匹配）与无损 !~MDT2~ 黄点中文重编码：一键导入游戏内 MDT 插件即直接显示简体中文注意事项（含中文黄点数量徽标）。"
        ],
        [
          "新增",
          "支持车队定制路线 CRUD、拖拽排序（optimistic revision 锁）、路线图上传以及频道内液态玻璃攻略卡片分享（老客户端自动降级文字提示）。"
        ],
        [
          "优化",
          "卡片与控件升级 Liquid Glass 液态玻璃质感、Motion 弹簧物理动效、NumberFlow 数字滚动、复制光束微交互与深浅双主题 AA 高对比度（通过 Codex 多轮跨模型独立审计，P0/P1 清零）。"
        ]
      ]
    },
    {
      "version": "2.2.0",
      "date": "2026-12-30",
      "changes": [
        [
          "新增",
          "全新 4 号主题美术焕新与「摸鱼 · 闲聊频道」（5 人闲聊独立频道）：上线入院封面、五人酒馆 Veo 动态无缝循环侧栏视频、全套光学饱满缩放螺旋眼图标，窗口标题升级为「艾泽拉斯异常个体收容站」。"
        ],
        [
          "新增",
          "发布站（debuff.ningye.win）全面焕新为翡翠浅色主题「艾泽拉斯异常个体收容站」，新增五视图导览、心电监护互动、3D 挂号/化验单翻卡、语音病房演示与三端一键校验指引。"
        ],
        [
          "修复",
          "彻底修复 Windows 任务栏白纸图标与系统托盘图标过小发糊问题：快捷方式图标同步新增引用保护集绝不误删仍在使用的图标，托盘与主窗直连多分辨率原生 ICO；补齐主窗全局「减弱动态效果」兜底与触控端 hover 粘滞修复。"
        ],
        [
          "优化",
          "统一全端 7 处危险徽章与按钮色源至 --badge-danger / --danger，恢复聊天与私信输入框全局高对比焦点环，登录按钮新增按压反馈，官网小字对比度全面达 WCAG AA 标准。"
        ],
        [
          "安全",
          "服务端同步平滑升级（零踢人热交接）：state / 聊天历史 / 私聊 / 流量账本四处装载全部升级为先读判错 + 严格 JSON 重复键/禁键校验 + 拒写保护，加固聊天附件配额记账、邀请码一次性消费与热点状态异步防抖落盘（162 项双平台回归测试全绿）。"
        ]
      ]
    },
    {
      "version": "2.1.7",
      "date": "2026-12-29",
      "changes": [
        [
          "新增",
          "频道栏新增魔兽悬停对战微场景（ChannelHoverScene，7 张 WebP 美术静止零 GPU 占用并支持系统减少动态效果）；Windows 客户端新增快捷方式图标自动同步（win-icon-sync）。"
        ],
        [
          "优化",
          "全面升级「Debuff · 暮光液态玻璃」设计系统与无障碍体验：实心主按钮与私信己方气泡统一切至高对比度 --accent-btn（深/浅双端 AA 通过），8 款光环实现色卡/头像环/进场彗尾单一色源同步，自定义壁纸面板在纯黑/纯白极限底色下保持 AA 可读性，全仓字号抬升至 ≥ 11px，坦克/输出职责升级矢量 SVG 图标，并补齐 Toast 与断线重连读屏播报。"
        ],
        [
          "修复",
          "修复主窗与游戏悬浮窗 prefers-reduced-motion 死选择器、漏保动效与 Canvas/Lottie 未响应系统减弱动态问题；修复浅色模式下状态文字与全装扮特权徽章低对比度，清理 4 个同分类重复表情并移除表情搜索占位符冗余加号。"
        ]
      ]
    },
    {
      "version": "2.1.6",
      "date": "2026-12-28",
      "changes": [
        [
          "更新",
          "全新艾泽拉斯视觉焕新（暮色森林集合石登录封面、五人本神器围桌酒馆侧栏与全端黑金紫光法术盾图标），优化窗口响应与聊天/表情流畅度，后台切入游戏自动降低占用，并重构底栏按钮配色与空频道加入引导。"
        ],
        [
          "修复",
          "修复语音频道互切、强制移房及恢复听筒时可能意外开麦的隐私问题；修复历史聊天头像不一致、切频道或安卓切页丢失草稿、搜索短暂串结果、弹窗焦点漂移、反馈表情字数统计异常，以及安卓触屏聊天操作栏与 macOS 按键麦适配问题。"
        ]
      ]
    },
    {
      "version": "2.1.5",
      "date": "2026-12-28",
      "changes": [
        [
          "提速",
          "客户端在线更新正式接入华为云 OBS 国内高速直链（23 MB Windows 增量包实测 34+ MB/s、不到 1 秒下完，全程 2 秒完成更新且完全不占语音服务器带宽）"
        ],
        [
          "安全",
          "双端严格锁死 OBS 白名单域名与路径前缀，更新清单与双层 SHA-256 校验仍走钉扎 TLS 控制面，镜像异常时自动无感回退主服务器"
        ]
      ]
    },
    {
      "version": "2.1.4",
      "date": "2026-12-28",
      "changes": [
        [
          "新增",
          "会长权限新增「一键解锁全装扮」：支持在频道右键成员或会长控制台（单人 / 全员批量）一键解锁或撤销全部 7 项装扮特权（头像框、铭牌、光环、背景、彗尾、音效、炫彩名），荣誉管理员权限完全独立仍需成员自行签到积累经验"
        ],
        [
          "升级",
          "服务端同步平滑上线（30 秒无感热交接）：正式激活 Windows 安装版 app.asar.gz 快速增量热更新通道与 40-60 秒宽容心跳机制，进一步降低移动与弱网掉线率"
        ],
        [
          "安全",
          "加固服务端账号凭据安全：找回密码前置封禁与容量准入校验（拦截时不消耗原找回口令），多设备超限裁剪时同步清理旧主设备哈希"
        ]
      ]
    },
    {
      "version": "2.1.3",
      "date": "2026-12-28",
      "changes": [
        [
          "新增",
          "Windows 安装版支持 app.asar.gz 快速增量热更新（体积仅约 6 MB，支持双层 SHA-256 校验、原子替换、崩溃自动回滚及异常自动切回完整安装包，后续更新提速至 1 分钟内）"
        ],
        [
          "修复",
          "彻底修复 Android 手机与平板在悬浮小窗、切后台及息屏时的频繁掉线问题：接入原生 MediaSession 前台语音服务、提升 WebView 渲染器优先级防冻结，并补齐 24 秒半开心跳检测与切回自动无感重连"
        ],
        [
          "优化",
          "优化更新安装体验：大文件完整性校验分片让出主线程不再卡死界面，新增「正在校验并重启…」明确状态提示，并在频道异常回退重连时强制全静音/禁听防误开麦"
        ]
      ]
    },
    {
      "version": "2.1.2",
      "date": "2026-12-28",
      "changes": [
        [
          "新增",
          "全新跨端账号体系：新成员注册自动生成可一键复制的一次性找回口令，老成员可在个人设置一键绑定用户名与密码，支持 PC / Mac / Android 跨端登录与同账号单端在线自动顶号"
        ],
        [
          "新增",
          "在线挂机时长经验引擎：累计有效语音在线时长自动发放经验，个人详情与排行榜同步展示累计在线时长"
        ],
        [
          "升级",
          "Windows 客户端升级为免管理员权限、可自选安装盘符的一键安装版（同时保留便携版），并修复右键成员详情、进场拖尾、背景图上传与私聊浮窗体验"
        ],
        [
          "安全",
          "强化多端凭据安全：退出/顶号立即清理找回口令回执并绑定会话校验，Android 强制启用硬件级加密存储（严禁明文降级），并升级 Android 语义版本更新检测"
        ]
      ]
    },
    {
      "version": "2.1.1",
      "date": "2026-12-28",
      "changes": [
        [
          "修复",
          "聊天室 Telegram 动态特效表情发出即播且置于最顶层（不被表情面板遮挡），消除点击后残留聚焦框，并加固历史加载防误播与连发去重"
        ],
        [
          "优化",
          "装扮中心 12 款动态铭牌严丝合缝网格对齐，「默认曜石」移至标题栏右上角并新增「⚡ 一键配头像框同款」快捷搭配"
        ],
        [
          "优化",
          "游戏内透明悬浮窗实时同步 12 款立体手绘动态头像框与 60fps 专属元素动效，并按头像尺寸自适应网格间距防羽翼重叠"
        ]
      ]
    },
    {
      "version": "2.1.0",
      "date": "2026-12-27",
      "changes": [
        [
          "新增",
          "上线 12 款立体手绘动态头像框（配套 60fps 专属元素动效）与 12 款 Discord 风格动态铭牌"
        ],
        [
          "优化",
          "装扮中心支持顶部实时预览区滚动吸顶固定，并新增「一键配当前铭牌同款」快捷搭配"
        ],
        [
          "新增",
          "聊天室接入 121 款 Telegram 矢量动态特效表情（本地离线渲染，轻量化不卡顿）"
        ],
        [
          "升级",
          "进场「星穹彗尾」特效升级为 2D 物理粒子流光引擎（支持多元素拖尾质感）"
        ],
        [
          "新增",
          "正式支持全功能 Android 客户端（钉扎 TLS、Ed25519 设备签名与后台语音保活）"
        ]
      ]
    },
    {
      "version": "2.0.1",
      "date": "2026-12-27",
      "changes": [
        [
          "新增",
          "全新品牌升级为 Debuff（纯净无广告，会长纯手搓），换装 4K 海报级视觉图标与独立紧凑登录小窗 + 三段丝滑切窗过渡"
        ],
        [
          "新增",
          "全面重构 React 19 + TypeScript 液态玻璃界面：日间深曜石高对比人员卡片、带框体阴影语音频道栏、流光鎏金会长徽章、红白十字治疗徽章与不分离职业胶囊"
        ],
        [
          "新增",
          "四级公会权限体系：新增「战术指挥」右键一键任免、小队一键全员禁麦/恢复、频道置顶公告、会长成员经验与荣誉管理员破格管理台"
        ],
        [
          "新增",
          "大厅每日炼金打卡 + 单条炼金经验荣誉榜（点击查看全服 Top 20）、聊天室 @提醒高亮与音效、Windows 全局按键麦（Push-to-Talk）"
        ],
        [
          "新增",
          "全新炼金经验阶梯：100 自定义背景图（拖动模糊/清晰度滑块自动透视预览）、200 八款常驻旋转棱镜光环、500 星穹彗尾进场与拍一拍、666 进退场音效、888 专属称谓与八款炫彩流光名、1000 荣誉管理员"
        ],
        [
          "优化",
          "Windows 悬浮窗支持按住 Alt+左键直接拖动，新增悬浮头像三档透明度调节，个人设置免费开放头像与称呼修改（普通成员 30 天冷却，会长不限次）"
        ]
      ]
    },
    {
      "version": "1.0.10",
      "date": "2026-12-26",
      "changes": [
        [
          "优化",
          "频道传图/传文件升级为「先入发送栏待发预览」：支持缩略图与文件信息预览、随时点 × 取消重选，可配文字说明，点击发送或按回车才真正发出"
        ],
        [
          "新增",
          "自定义进场音效与退场音效新增「▶ 试听」按钮，上传后可随时本地试听效果（不吵频道其他人）"
        ],
        [
          "新增",
          "成员提交「反馈与建议」时，在线院长立即收到顶部弹窗提示、轻柔提示音与左侧「房主管理台」未读红点，点开自动刷出最新列表"
        ],
        [
          "修复",
          "修复动态 Emoji 面板切换分类标签（情绪/开黑/手势/魔兽梗）或点表情时自动收起的问题，现已支持丝滑常开连续选表情；服务端同步上线优雅重启会话热交接，后续服务端升级零踢人不断麦"
        ]
      ]
    },
    {
      "version": "1.0.9",
      "date": "2026-12-26",
      "changes": [
        [
          "新增",
          "每个频道新增独立液态玻璃文字聊天室（大厅 / 1队 / 2队 / 小黑屋各自独立历史与未读红点，小黑屋隐私硬隔离，右上角可随时收起/展开）"
        ],
        [
          "新增",
          "频道聊天支持传图（≤ 3 MB，支持 Ctrl+V 贴截图与点击看大图灯箱）与传文件（≤ 10 MB，支持拖拽上传与一键保存）"
        ],
        [
          "新增",
          "WhatsApp & Discord 风格丝滑动态 Emoji 面板（5 大分类含开黑/魔兽梗、中文搜索、纯表情自动大号弹簧动效）与消息快捷表态 Reaction（🔥 😂 👍 💀 ❤️ 🎉）"
        ],
        [
          "优化",
          "1队 / 2队开黑频道人数上限从 5 人全面升级为 10 人（双列紧凑卡片，满员 10 人清晰不挤）"
        ],
        [
          "修复",
          "彻底修复悬浮窗「横排切回竖排失效」、Windows 在线更新进度 99% 倒退回弹（升级标准 HTTP Range 断点续传）及 Windows 更新助手被安全软件误拦异常退出问题（改用原生 cmd 替换脚本并自动兜底打开安装包目录）"
        ]
      ]
    },
    {
      "version": "1.0.8",
      "date": "2026-12-26",
      "changes": [
        [
          "修复",
          "彻底修复 macOS（尤其罗技 PRO X / G HUB 等 USB 耳机）开麦说话无反应问题：恢复自动增益（AGC）、适配原生采样率并修复 WebAudio 静音拉取时钟与 macOS interrupted 状态自动恢复"
        ],
        [
          "优化",
          "重构 VoiceGate 人声门控：放宽低电平人声门槛至 -62 dBFS 并增加持续人声兜底；取消勾选「强力键盘声过滤」时语音 100% 原始直通绝不消音"
        ],
        [
          "新增",
          "音频设置页新增「实时收音电平条（dB）」与所选麦克风持久化记忆（拔麦自动降级回系统默认设备）；Electron 显式放行本地音频权限并禁止摄像头授权"
        ],
        [
          "优化",
          "发布站全面切换至国内免梯直连加速通道 dl.ningye.win，同步发布双端 v1.0.8 安装包"
        ]
      ]
    },
    {
      "version": "1.0.7",
      "date": "2026-12-26",
      "changes": [
        [
          "修复",
          "被院长拖入小黑屋/小队保持原有闭麦闭耳隐私状态；修复多音轨队友独立音量滑块；跨北京时间零点自动刷新每日打卡状态"
        ],
        [
          "新增",
          "同步发布 Windows x64 与 macOS Apple Silicon 双端 v1.0.7 安装包"
        ]
      ]
    },
    {
      "version": "1.0.6",
      "date": "2026-12-26",
      "changes": [
        [
          "优化",
          "打本安全在线更新：在线每 3 分钟静默巡检并后台预下载校验新版本，绝不自动重启或踢人，仅在玩家手动点击左下角「已就绪 · 手动更新」后才重启替换"
        ],
        [
          "修复",
          "彻底修复 macOS 升级或重开时因 ad-hoc 签名变化触发「系统安全存储不可用，请解锁钥匙串后重试」的问题，改用本机 0600 权限独立 AES-256-GCM 密钥库（平滑兼容旧凭据迁移）"
        ],
        [
          "新增",
          "同步发布 Windows x64 与 macOS Apple Silicon 双端 v1.0.6 安装包"
        ]
      ]
    },
    {
      "version": "1.0.5",
      "date": "2026-12-26",
      "changes": [
        [
          "优化",
          "将底部 5 个语音控制按钮整体上移并居中对齐至顶部标题栏，不挡上下边线，满员时下方视野更清爽"
        ],
        [
          "修复",
          "macOS DMG 固化为「先 ad-hoc 签名并挂载核验、再封包」流程，彻底避免未签名旧资源报错"
        ],
        [
          "优化",
          "发布站 macOS 下载卡片直接加入「首次打不开一键复制 xattr 命令」提示与直达指引"
        ],
        [
          "新增",
          "同步发布 Windows x64 与 macOS Apple Silicon 双端 v1.0.5 安装包"
        ]
      ]
    },
    {
      "version": "1.0.4",
      "date": "2026-12-26",
      "changes": [
        [
          "新增",
          "房主管理台支持一键生成随机口令（附备注与自动复制）、查看绑定状态及「解绑踢下线」"
        ],
        [
          "新增",
          "同步发布 Windows x64 与 macOS Apple Silicon 双端 v1.0.4 安装包"
        ]
      ]
    },
    {
      "version": "1.0.3",
      "date": "2026-12-26",
      "changes": [
        [
          "新增",
          "左下角常驻当前版本号徽标，发现新版本时自动高亮提示（如 v1.0.3 → vX.Y.Z）"
        ],
        [
          "新增",
          "设置内增加「自动检测并更新版本」开关（默认开启）与手动「检测更新 / 立即更新」按钮"
        ],
        [
          "优化",
          "Windows 便携版支持后台无感替换重启升级，macOS 更新完成后自动打开 DMG"
        ],
        [
          "新增",
          "侧边栏左下角新增「反馈与建议」投递入口（15 秒冷却限速），院长可在管理面板统一查看"
        ],
        [
          "新增",
          "同步发布 Windows x64 与 macOS Apple Silicon 双端 v1.0.3 安装包"
        ]
      ]
    },
    {
      "version": "1.0.2",
      "date": "2026-12-26",
      "changes": [
        [
          "优化",
          "频道交互重构为「单击查看 · 双击进入」。身处开黑队内也能单击预览大厅签到进度与成员状态，不中断语音、不隐藏悬浮窗"
        ],
        [
          "新增",
          "2队下方新增院长专属「小黑屋」频道，普通成员仅可预览，院长可随时从任意频道跨房拖入成员"
        ],
        [
          "修复",
          "修复设置弹窗多行挤压裁切、按钮文字换行及侧边栏「在房」徽标折行问题"
        ]
      ]
    },
    {
      "version": "1.0.1",
      "date": "2026-12-26",
      "changes": [
        [
          "修复",
          "彻底修复频道切换与退出时的独立静音、音轨幂等挂载及离房专属音效偶发 404 问题"
        ],
        [
          "优化",
          "优化自定义背景图默认清晰度与毛玻璃透光比例，告别过度模糊"
        ],
        [
          "优化",
          "重做悬浮头像「右 → 左」流光彗尾与星尘进场特效，消除硬边裁切"
        ]
      ]
    },
    {
      "version": "1.0.0",
      "date": "2026-12-25",
      "changes": [
        [
          "新增",
          "首个私有开黑正式版，采用苹果液态玻璃桌面主界面，支持可鼠标穿透的游戏悬浮窗"
        ],
        [
          "新增",
          "AudioWorklet 纯人声过滤（屏蔽机械键盘敲击）与魔兽拍卖行风格提示音"
        ],
        [
          "新增",
          "固定大厅（默认闭麦闭耳）+ 1队 / 2队（5人开黑满血开启）频道结构"
        ],
        [
          "新增",
          "大厅每日打卡领随机经验（+4~+15）与 6 阶解锁，100 自定义头像裁切 / 200 六色旋转棱镜光环 / 500 自定义背景图与彗尾进场 / 666 拍一拍 15 字文案 / 888 自定义进场音效 / 1000 自定义退场音效"
        ],
        [
          "新增",
          "同步完成 macOS Apple Silicon（arm64）原生客户端适配"
        ]
      ]
    }
  ]
};

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const ORDER = ["win32-x64", "darwin-arm64", "android-apk"];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  || window.matchMedia("(hover: none), (pointer: coarse)").matches;
const finePointer = !isTouchDevice && window.matchMedia("(hover:hover) and (pointer:fine)").matches;
if (isTouchDevice) document.documentElement.classList.add("is-touch");
const preferred = /Android/i.test(navigator.userAgent)
  ? "android-apk"
  : /Macintosh/i.test(navigator.userAgent)
    ? "darwin-arm64"
    : "win32-x64";

const SHORT_NAME = {
  "win32-x64": "Windows 版",
  "darwin-arm64": "macOS 版",
  "android-apk": "Android 版"
};
const BED_LABEL = {
  "win32-x64": "一号诊室",
  "darwin-arm64": "二号诊室",
  "android-apk": "移动巡诊"
};

function iconId(os) {
  return os === "win32-x64" ? "ic-windows" : os === "darwin-arm64" ? "ic-apple" : "ic-android";
}
function osCls(os) {
  return os === "win32-x64" ? "win" : os === "darwin-arm64" ? "mac" : "and";
}
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function svgIcon(id, cls) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("class", "ic" + (cls ? " " + cls : ""));
  s.setAttribute("aria-hidden", "true");
  const u = document.createElementNS("http://www.w3.org/2000/svg", "use");
  u.setAttribute("href", "#" + id);
  s.appendChild(u);
  return s;
}
function safeVibrate(pattern) {
  try {
    if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) {
      navigator.vibrate(pattern);
    }
  } catch (e) {}
}

/* ---------- toast / copy morph / particles ---------- */
let toastTimer;
function notify(msg) {
  const t = $("#toast");
  if (!t) return;
  t.classList.remove("visible");
  void t.offsetWidth;
  t.textContent = msg;
  t.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.classList.remove("visible"); }, 3400);
}
function burst(host, glyphs, count, dist) {
  if (reduced || !host) return;
  count = Math.min(count || 12, 16);
  for (let i = 0; i < count; i++) {
    const p = el("span", "particle", glyphs[i % glyphs.length]);
    p.style.fontSize = (11 + Math.random() * 9) + "px";
    host.appendChild(p);
    const ang = (i / count) * Math.PI * 2 + Math.random() * .55;
    const d = (dist || 52) + Math.random() * 34;
    const dx = Math.cos(ang) * d;
    const dy = Math.sin(ang) * d * .72 - 30;
    const rot = Math.random() * 260 - 130;
    const fall = 34 + Math.random() * 36;
    const anim = p.animate([
      { transform: "translate(-50%,-50%) scale(.5) rotate(0deg)", opacity: 1, offset: 0 },
      { transform: `translate(calc(-50% + ${dx * .82}px),calc(-50% + ${dy}px)) scale(1.18) rotate(${rot * .62}deg)`, opacity: 1, offset: .48 },
      { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy + fall}px)) scale(.82) rotate(${rot}deg)`, opacity: 0, offset: 1 }
    ], { duration: 780 + Math.random() * 360, easing: "cubic-bezier(.22,1,.36,1)" });
    anim.onfinish = () => { p.remove(); };
  }
}
function pop(node, scale) {
  if (reduced || !node || !node.animate) return;
  node.animate([
    { transform: "scale(1)" },
    { transform: `scale(${scale || 1.12})`, offset: .38 },
    { transform: "scale(.97)", offset: .68 },
    { transform: "scale(1)" }
  ], { duration: 460, easing: "cubic-bezier(.34,1.56,.64,1)" });
}
function copyText(text, label, btn) {
  function done() {
    notify(label + "已复制，化验结果无误");
    if (btn) {
      const span = btn.querySelector("span");
      const use = btn.querySelector("use");
      const old = span ? span.textContent : "";
      btn.classList.add("done");
      if (use) use.setAttribute("href", "#ic-check");
      if (span) span.textContent = "已复制";
      pop(btn, 1.1);
      burst(btn, ["✚", "✓"], 7, 36);
      setTimeout(() => {
        btn.classList.remove("done");
        if (use) use.setAttribute("href", "#ic-copy");
        if (span) span.textContent = old;
      }, 1900);
    }
  }
  function fallbackCopy() {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      if (!document.execCommand("copy")) throw new Error();
      done();
    } catch (e) {
      notify("复制失败，请长按或手动选中复制");
    }
    ta.remove();
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallbackCopy);
  } else {
    fallbackCopy();
  }
}

/* ---------- NumberFlow（默认直接显示真实数值，避免 000.0 假加载） ---------- */
function numberFlow(text) {
  const wrap = el("span", "nf");
  wrap.setAttribute("aria-label", text);
  String(text).split("").forEach((ch) => {
    if (/\d/.test(ch)) {
      const d = el("span", "d");
      d.setAttribute("aria-hidden", "true");
      const strip = el("span", "strip");
      for (let n = 0; n <= 9; n++) strip.appendChild(el("span", "", String(n)));
      strip.dataset.target = ch;
      strip.style.transform = `translateY(-${ch}em)`;
      d.appendChild(strip);
      wrap.appendChild(d);
    } else {
      const s = el("span", "", ch);
      s.setAttribute("aria-hidden", "true");
      wrap.appendChild(s);
    }
  });
  return wrap;
}
function rollNumbers(root) {
  $$(".nf .strip", root || document).forEach((strip) => {
    strip.style.transform = `translateY(-${strip.dataset.target}em)`;
  });
}
function countTo(node, target, dur) {
  if (reduced) { node.textContent = String(target); return; }
  const start = performance.now();
  const from = Number(node.textContent) || 0;
  (function tick(now) {
    const t = Math.min(1, (now - start) / (dur || 750));
    const e = 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * .04 * (1 - t);
    node.textContent = String(Math.round(from + (target - from) * e));
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}

/* ---------- segmented switch (spring thumb) ---------- */
function switchGroup(sel, initial, render) {
  const box = $(sel);
  const buttons = $$("button", box);
  const thumb = $(".thumb", box);
  function move(btn) {
    if (!btn || !thumb) return;
    thumb.style.width = btn.offsetWidth + "px";
    thumb.style.transform = `translateX(${btn.offsetLeft}px)`;
    if (!reduced) {
      box.classList.add("moving");
      clearTimeout(box._moveT);
      box._moveT = setTimeout(() => { box.classList.remove("moving"); }, 300);
    }
  }
  function choose(value) {
    buttons.forEach((b) => {
      const on = (b.dataset.os || b.textContent) === value;
      b.setAttribute("aria-pressed", String(on));
      if (on) requestAnimationFrame(() => move(b));
    });
    render(value);
  }
  buttons.forEach((b) => {
    b.addEventListener("click", () => choose(b.dataset.os || b.textContent));
  });
  let lastWinW = window.innerWidth;
  window.addEventListener("resize", (e) => {
    if (e && e.isTrusted && window.innerWidth === lastWinW) return;
    lastWinW = window.innerWidth;
    const on = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
    if (on) move(on);
  });
  choose(initial);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const on = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
      if (on) move(on);
    });
  }
  return choose;
}

/* ---------- downloads ---------- */
function directUrl(value) {
  if (
    typeof value !== "string" ||
    value.length > 2048 ||
    !/^https:\/\/[^/\\\s@?#]+(?:[/?#]|$)/i.test(value) ||
    /[\\\x00-\x20\x7f\u202a-\u202e\u2066-\u2069]|%(?:0a|0d|00)/i.test(value)
  ) return "";
  try {
    const u = new URL(value);
    return (u.username || u.password) ? "" : u.href;
  } catch (e) {
    return "";
  }
}
function triggerCheckedDownload(link) {
  if (!link || link.hasAttribute("aria-busy")) return;
  link.setAttribute("aria-busy", "true");
  link.classList.add("checking");
  const controller = ("AbortController" in window) ? new AbortController() : null;
  const timer = setTimeout(() => { if (controller) controller.abort(); }, 3000);
  const opts = { method: "HEAD", credentials: "omit", referrerPolicy: "no-referrer" };
  if (controller) opts.signal = controller.signal;
  fetch(link.href, opts).then((res) => {
    clearTimeout(timer);
    link.removeAttribute("aria-busy");
    link.classList.remove("checking");
    if (res && (res.status === 404 || res.status === 410)) {
      notify("药房暂时缺货，请稍后重试或联系主治医师（会长）");
      return;
    }
    notify("正在发药，请稍候…");
    link.cloneNode(true).click();
  }, () => {
    clearTimeout(timer);
    link.removeAttribute("aria-busy");
    link.classList.remove("checking");
    notify("正在发药，请稍候…");
    link.cloneNode(true).click();
  });
}

let pendingWinLink = null;
let winModalReturnFocus = null;
function openWinNoticeModal(link, pkg) {
  const modal = $("#win-notice-modal");
  if (!modal) {
    triggerCheckedDownload(link);
    return;
  }
  pendingWinLink = link;
  winModalReturnFocus = document.activeElement;
  const fn = $("#win-modal-filename");
  if (fn && pkg) fn.textContent = `${pkg.file} · ${(pkg.bytes / 1048576).toFixed(1)} MB`;
  modal.hidden = false;
  requestAnimationFrame(() => {
    modal.classList.add("open");
    const confirmBtn = $("#win-modal-confirm");
    if (confirmBtn) confirmBtn.focus();
  });
}
function closeWinNoticeModal(restoreFocus) {
  const modal = $("#win-notice-modal");
  if (!modal || modal.hidden) return;
  modal.classList.remove("open");
  pendingWinLink = null;
  const finalize = () => {
    modal.hidden = true;
    if (restoreFocus && winModalReturnFocus && typeof winModalReturnFocus.focus === "function") {
      try { winModalReturnFocus.focus(); } catch (e) {}
    }
    winModalReturnFocus = null;
  };
  if (reduced) finalize();
  else setTimeout(finalize, 230);
}
(function initWinNoticeModal() {
  const modal = $("#win-notice-modal");
  if (!modal) return;
  $$("[data-open-win-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkg = (DATA && DATA.platforms && DATA.platforms["win32-x64"]) || fallback.platforms["win32-x64"];
      const existing = document.querySelector('a[data-os="win32-x64"]');
      let link = existing;
      if (!link && pkg) {
        const url = directUrl(pkg.downloadUrl);
        if (url) {
          link = document.createElement("a");
          link.href = url;
          link.download = pkg.file;
          link.dataset.os = "win32-x64";
          link.rel = "noreferrer noopener";
        }
      }
      openWinNoticeModal(link, pkg);
    });
  });
  $$("[data-close-win-modal]", modal).forEach((el) => {
    el.addEventListener("click", () => closeWinNoticeModal(true));
  });
  const confirmBtn = $("#win-modal-confirm");
  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      const link = pendingWinLink;
      closeWinNoticeModal(false);
      if (link) triggerCheckedDownload(link);
    });
  }
  const verifyBtn = $("#win-modal-verify");
  if (verifyBtn) {
    verifyBtn.addEventListener("click", () => {
      closeWinNoticeModal(false);
      showView("guide", {
        focus: "#verify",
        action: () => {
          const v = $("#verify");
          if (v) v.open = true;
        }
      });
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeWinNoticeModal(true);
  });
})();

function checkDownload(event) {
  const link = event.currentTarget;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.dataset.os === "win32-x64" && DATA && DATA.platforms && DATA.platforms["win32-x64"]) {
    openWinNoticeModal(link, DATA.platforms["win32-x64"]);
    return;
  }
  triggerCheckedDownload(link);
}
function downloadButton(pkg, os, cls) {
  const url = directUrl(pkg.downloadUrl);
  const a = el(url ? "a" : "button", cls + (cls === "get" || cls === "hero-get" ? " magnetic" : ""));
  if (os === preferred && cls === "get") a.classList.add("preferred");
  const sizeMb = (pkg.bytes / 1048576).toFixed(1);
  const text = url
    ? (cls === "hero-get"
      ? `一键下载 ${SHORT_NAME[os] || pkg.name} · ${sizeMb} MB`
      : cls === "big-get"
        ? "立即下载 " + (SHORT_NAME[os] || pkg.name)
        : "领取此药 · 下载")
    : "药房待补货";
  a.appendChild(svgIcon("ic-get"));
  a.appendChild(el("span", "", text));
  a.setAttribute("aria-label", pkg.name + " " + text);
  if (url) {
    a.href = url;
    a.download = pkg.file;
    a.dataset.os = os;
    a.rel = "noreferrer noopener";
    a.addEventListener("click", checkDownload);
  } else {
    a.addEventListener("click", () => { notify("管理员挂载下载链接后立即启用"); });
  }
  return a;
}

let chooseGuide = null;
let DATA = null;
let selectedOs = preferred;

function selectPlatform(os) {
  const changed = DATA && selectedOs !== os;
  selectedOs = os;
  $$(".prow").forEach((r) => {
    r.classList.toggle("sel", r.dataset.os === os);
    if (changed && r.dataset.os === os) pop($(".pic", r), 1.22);
  });
  const pkg = DATA.platforms[os];
  if (!pkg) return;
  $("#sel-file").textContent = `${pkg.file} · ${(pkg.bytes / 1048576).toFixed(1)} MB`;
  $("#sel-hash").textContent = pkg.sha256;
  const holder = $("#sel-download");
  holder.textContent = "";
  holder.appendChild(downloadButton(pkg, os, "big-get"));
  bindMagnetic(holder);
  if (changed && !reduced) {
    const ticket = $("#admission-ticket");
    if (ticket && ticket.animate) {
      const flipped = ticket.classList.contains("flipped");
      ticket.animate([
        { transform: flipped ? "rotateY(180deg) scale(.965)" : "scale(.965)" },
        { transform: flipped ? "rotateY(180deg) scale(1.012)" : "scale(1.012)", offset: .55 },
        { transform: flipped ? "rotateY(180deg)" : "scale(1)" }
      ], { duration: 500, easing: "cubic-bezier(.34,1.56,.64,1)" });
    }
    [$("#sel-file"), $("#sel-hash")].forEach((n) => {
      if (n && n.animate) {
        n.animate(
          [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
          { duration: 400, easing: "cubic-bezier(.22,1,.36,1)" }
        );
      }
    });
  }
}

function platformRow(pkg, os) {
  const row = el("div", "prow " + osCls(os));
  row.dataset.os = os;
  row.setAttribute("role", "button");
  row.setAttribute("tabindex", "0");
  row.setAttribute("aria-label", `挂号 ${pkg.name}，可拖动手柄排序`);
  const pic = el("span", "pic");
  pic.appendChild(svgIcon(iconId(os), "fill"));
  row.appendChild(pic);

  const who = el("span");
  who.appendChild(el("span", "bed-no", BED_LABEL[os]));
  who.appendChild(el("br"));
  who.appendChild(el("span", "who", pkg.name));
  who.appendChild(el("span", "what", pkg.requirements.split("·")[0].trim()));
  row.appendChild(who);

  const sz = el("span", "sz");
  const num = el("span", "num");
  num.appendChild(numberFlow((pkg.bytes / 1048576).toFixed(1)));
  num.appendChild(el("em", "", " MB"));
  sz.appendChild(num);
  const thermo = el("span", "thermo");
  const fill = el("i");
  fill.dataset.w = String(Math.min(100, Math.max(9, (pkg.bytes / 1048576) / 1.5)));
  thermo.appendChild(fill);
  sz.appendChild(thermo);
  row.appendChild(sz);

  const grip = el("span", "grip");
  grip.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 6; i++) grip.appendChild(el("i"));
  row.appendChild(grip);

  row.addEventListener("click", () => selectPlatform(os));
  row.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectPlatform(os);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const sib = e.key === "ArrowUp" ? row.previousElementSibling : row.nextElementSibling;
      if (!sib) return;
      if (e.key === "ArrowUp") row.parentNode.insertBefore(row, sib);
      else row.parentNode.insertBefore(sib, row);
      row.focus();
    }
  });
  return row;
}

function packageCard(pkg, os) {
  const card = el("article", "card package " + osCls(os));
  card.dataset.os = os;
  card.appendChild(el("span", "rx", "℞"));

  const top = el("div", "top");
  const picon = el("span", "picon");
  picon.appendChild(svgIcon(iconId(os), "fill"));
  const title = el("div");
  title.appendChild(el("h3", "", pkg.name));
  title.appendChild(el("p", "req", pkg.requirements));
  const size = el("div", "size");
  const num = el("div", "num");
  num.appendChild(numberFlow((pkg.bytes / 1048576).toFixed(1)));
  num.appendChild(el("em", "", " MB"));
  const bytes = el("div", "bytes mono", pkg.bytes.toLocaleString("en-US") + " 字节");
  size.appendChild(num);
  size.appendChild(bytes);
  top.appendChild(picon);
  top.appendChild(title);
  top.appendChild(size);
  card.appendChild(top);

  const thermo = el("div", "thermo");
  const fill = el("i");
  fill.dataset.w = String(Math.min(100, Math.max(9, (pkg.bytes / 1048576) / 1.5)));
  thermo.appendChild(fill);
  card.appendChild(thermo);

  const lab = el("div", "thermo-lab");
  lab.appendChild(el("span", "", "剂量"));
  lab.appendChild(el("span", "", "轻症 ←→ 重症"));
  card.appendChild(lab);

  card.appendChild(el("p", "filename mono", pkg.file));
  card.appendChild(downloadButton(pkg, os, "get"));

  if (os === "win32-x64") {
    card.appendChild(el("p", "pkg-tip", "独立开发维护、未配置商业代码签名证书，首次下载或安装若遇浏览器或 SmartScreen 拦截属常规机制，程序纯净无害；放行装好后，后续版本均采用应用内增量热更新，不再重复弹窗。"));
  } else if (os === "darwin-arm64") {
    const tip = el("p", "pkg-tip");
    tip.appendChild(document.createTextNode("拖进「应用程序」后首次若提示已损坏，前往 "));
    const link = el("a", "", "处方指引 → macOS");
    link.href = "#guide";
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showView("guide", {
        focus: "#steps",
        action: () => { if (chooseGuide) chooseGuide("darwin-arm64"); }
      });
    });
    tip.appendChild(link);
    tip.appendChild(document.createTextNode(" 一键复制 xattr 命令执行一次即可永久正常打开。"));
    card.appendChild(tip);
  } else if (os === "android-apk") {
    card.appendChild(el("p", "pkg-tip", "下载完成后在手机/平板「文件管理 → 下载」中点击安装即可，覆盖升级保留原登录状态。"));
  }

  const hashHead = el("div", "hash-head", "成分表 · SHA-256");
  const copy = el("button", "copy");
  copy.appendChild(svgIcon("ic-copy"));
  copy.appendChild(el("span", "", "复制校验值"));
  copy.addEventListener("click", () => copyText(pkg.sha256, "校验值", copy));
  hashHead.appendChild(copy);
  card.appendChild(hashHead);
  card.appendChild(el("code", "hash mono", pkg.sha256));
  return card;
}

function matchesFilter(type, filter) {
  if (filter === "全部") return true;
  if (filter === "新增") return type === "新增" || type === "更新";
  if (filter === "优化") return type === "优化" || type === "升级" || type === "提速";
  return type === filter;
}

function renderChanges(data, filter) {
  const timeline = $("#timeline");
  timeline.textContent = "";
  let idx = 0;
  let any = false;
  data.releases.forEach((release) => {
    const changes = release.changes.filter((c) => c[0] !== "安全" && matchesFilter(c[0], filter));
    if (!changes.length) return;
    any = true;
    const latest = release.version === data.latest;
    const item = el("div", "entry enter" + (latest ? " latest" : ""));
    item.style.setProperty("--i", String(Math.min(idx++, 10)));
    const head = el("button");
    head.setAttribute("aria-expanded", String(latest || filter !== "全部"));
    head.appendChild(el("span", "v mono", "v" + release.version));
    if (latest) {
      const b = el("span", "badge", "最新医嘱");
      b.dataset.type = "最新";
      head.appendChild(b);
    }
    head.appendChild(el("time", "mono", release.date));
    const arrow = svgIcon("ic-chevron");
    arrow.classList.add("arrow");
    head.appendChild(arrow);

    const body = el("div", "body");
    const inner = el("div");
    const list = el("ul");
    changes.forEach((c, ci) => {
      const li = el("li");
      li.style.setProperty("--li", String(ci));
      const badge = el("span", "badge", c[0]);
      badge.dataset.type = c[0];
      li.appendChild(badge);
      li.appendChild(el("span", "", c[1]));
      list.appendChild(li);
    });
    inner.appendChild(list);
    body.appendChild(inner);
    if (latest || filter !== "全部") item.classList.add("open");
    head.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      head.setAttribute("aria-expanded", String(open));
    });
    item.appendChild(head);
    item.appendChild(body);
    timeline.appendChild(item);
  });
  if (!any) timeline.appendChild(el("p", "empty", "暂无对应病历记录"));
}

function verifyCommand(data, os) {
  const pkg = data.platforms[os];
  if (!pkg) return "";
  const cmd = os === "darwin-arm64"
    ? "shasum -a 256 "
    : os === "android-apk"
      ? "sha256sum "
      : "Get-FileHash -Algorithm SHA256 -LiteralPath ";
  return cmd + "'" + pkg.file + "'";
}

function render(data) {
  DATA = data;
  const current = data.releases.find((r) => r.version === data.latest) || data.releases[0];
  $$("[data-version]").forEach((n) => { n.textContent = "v" + data.latest; });
  $$("[data-date]").forEach((n) => { n.textContent = current.date; });
  $("#channel").textContent = data.channel === "stable" ? "稳定版" : data.channel;
  $("#plist").textContent = "";
  $("#packages").textContent = "";
  ORDER.forEach((os) => {
    const pkg = data.platforms[os];
    if (!pkg) return;
    $("#plist").appendChild(platformRow(pkg, os));
    $("#packages").appendChild(packageCard(pkg, os));
    const slot = document.querySelector(`[data-menu-size="${os}"]`);
    if (slot) slot.textContent = `${pkg.requirements.split("·")[0].trim()} · ${(pkg.bytes / 1048576).toFixed(1)} MB`;
  });
  const heroSlot = $("#hero-download");
  const prefPkg = data.platforms[preferred] || data.platforms["win32-x64"];
  if (heroSlot && prefPkg) {
    heroSlot.textContent = "";
    heroSlot.appendChild(downloadButton(prefPkg, preferred, "hero-get"));
  }
  selectPlatform(preferred);
  initDrag();
  bindTilt();
  bindMagnetic(document);
  requestAnimationFrame(() => {
    $$(".thermo i").forEach((f, i) => {
      f.style.transitionDelay = (i * 80) + "ms";
      f.style.width = f.dataset.w + "%";
    });
  });
  switchGroup("#shell", preferred, (os) => {
    $("#verify-code").textContent = verifyCommand(data, os);
  });
  chooseGuide = switchGroup("#system", preferred, (os) => {
    $$("#steps ol").forEach((list) => { list.hidden = list.id !== os; });
    const sc = $("#shortcuts");
    sc.hidden = os === "android-apk";
    sc.classList.toggle("mac", os === "darwin-arm64");
    const steps = $("#steps");
    steps.classList.remove("swap");
    void steps.offsetWidth;
    steps.classList.add("swap");
  });
  switchGroup("#filters", "全部", (filter) => { renderChanges(data, filter); });
}

function validData(data) {
  if (!data || !Array.isArray(data.releases) || !data.platforms) return false;
  if (!data.releases.some((r) => r.version === data.latest)) return false;
  if (!data.releases.every((r) => Array.isArray(r.changes) && r.changes.every(Array.isArray))) return false;
  return ORDER.every((key) => {
    const p = data.platforms[key];
    const ext = key === "win32-x64" ? "\\.exe" : key === "darwin-arm64" ? "\\.dmg" : "\\.apk";
    return p && typeof p.name === "string" && typeof p.file === "string"
      && new RegExp("^[A-Za-z0-9._-]{1,120}" + ext + "$").test(p.file)
      && Number.isSafeInteger(p.bytes) && p.bytes > 0
      && /^[a-f0-9]{64}$/i.test(p.sha256);
  });
}

function getReleases() {
  const controller = ("AbortController" in window) ? new AbortController() : null;
  const timer = setTimeout(() => { if (controller) controller.abort(); }, 4000);
  const opts = { cache: "no-cache" };
  if (controller) opts.signal = controller.signal;
  return fetch("./releases.json", opts)
    .then((res) => { if (!res.ok) throw new Error(res.status); return res.json(); })
    .then((data) => (validData(data) ? data : fallback))
    .catch(() => fallback)
    .then((data) => { clearTimeout(timer); return data; });
}

/* ---------- drag reorder (FLIP spring) ---------- */
function initDrag() {
  const list = $("#plist");
  if (!list) return;
  $$(".prow", list).forEach((row) => {
    const grip = $(".grip", row);
    grip.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      const startY = e.clientY;
      const baseTop = row.offsetTop;
      const startIndex = $$(".prow", list).indexOf(row);
      let dy = 0, moved = false, lastY = e.clientY, tilt = 0;
      try { grip.setPointerCapture(e.pointerId); } catch (err) {}
      function onMove(ev) {
        dy = ev.clientY - startY;
        tilt = Math.max(-2.4, Math.min(2.4, (ev.clientY - lastY) * .16));
        lastY = ev.clientY;
        if (Math.abs(dy) > 4 && !moved) {
          moved = true;
          row.classList.add("dragging");
          list.classList.add("dragging-list");
          row.style.transition = "none";
          safeVibrate(6);
        }
        if (!moved) return;
        row.style.transform = `translateY(${baseTop - row.offsetTop + dy}px) scale(1.035) rotate(${-.6 + tilt}deg)`;
        const siblings = $$(".prow", list).filter((n) => n !== row);
        const center = baseTop + dy + row.offsetHeight / 2;
        let target = null;
        siblings.forEach((s) => { if (center > s.offsetTop + s.offsetHeight / 2) target = s; });
        if ((target && target.nextElementSibling !== row) || (!target && list.firstElementChild !== row)) {
          const tops = siblings.map((s) => s.offsetTop);
          if (target) list.insertBefore(row, target.nextElementSibling);
          else list.insertBefore(row, list.firstElementChild);
          siblings.forEach((s, i) => {
            const delta = tops[i] - s.offsetTop;
            if (delta) {
              s.style.transition = "none";
              s.style.transform = `translateY(${delta}px)`;
              requestAnimationFrame(() => {
                s.style.transition = "transform .6s cubic-bezier(.34,1.56,.64,1)";
                s.style.transform = "";
              });
            }
          });
          row.style.transform = `translateY(${baseTop - row.offsetTop + dy}px) scale(1.035) rotate(${-.6 + tilt}deg)`;
        }
      }
      function onUp() {
        grip.removeEventListener("pointermove", onMove);
        grip.removeEventListener("pointerup", onUp);
        grip.removeEventListener("pointercancel", onUp);
        if (moved) {
          row.style.transition = "transform .62s cubic-bezier(.34,1.56,.64,1)";
          row.style.transform = "";
          list.classList.remove("dragging-list");
          const endIndex = $$(".prow", list).indexOf(row);
          setTimeout(() => {
            row.classList.remove("dragging");
            row.style.transition = "";
            row.classList.remove("land");
            void row.offsetWidth;
            row.classList.add("land");
            setTimeout(() => { row.classList.remove("land"); }, 640);
          }, 430);
          safeVibrate(endIndex !== startIndex ? [8, 40, 12] : 8);
          if (endIndex !== startIndex) notify("排队顺序已调整，护士已记录");
        }
      }
      grip.addEventListener("pointermove", onMove);
      grip.addEventListener("pointerup", onUp);
      grip.addEventListener("pointercancel", onUp);
    });
    grip.addEventListener("click", (e) => { e.stopPropagation(); });
  });
}

/* ---------- 分类视图路由 + Radix 导航 ---------- */
let currentView = "hall";
const VIEW_ORDER = ["hall", "pharmacy", "ward", "records", "guide"];
const HASH_VIEW = {
  "#hall": "hall", "#top": "hall",
  "#pharmacy": "pharmacy", "#download": "pharmacy",
  "#ward": "ward",
  "#records": "records", "#changelog": "records",
  "#guide": "guide", "#verify": "guide"
};

function pulseFocus(sel) {
  const node = typeof sel === "string" ? $(sel) : sel;
  if (!node) return;
  setTimeout(() => {
    node.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    node.classList.remove("focus-pulse");
    void node.offsetWidth;
    node.classList.add("focus-pulse");
    setTimeout(() => { node.classList.remove("focus-pulse"); }, 2100);
  }, reduced ? 0 : 90);
}

let openMenuKey = null;
let menuCloseTimer = null;
function panelOf(key) { return $(`.rn-panel[data-panel="${key}"]`); }
function triggerOf(key) { return $(`.rn-trigger[data-menu="${key}"]`); }

function sizeViewport(key) {
  const vp = $("#rn-viewport");
  const panel = panelOf(key);
  const bar = $(".bar-in");
  const trig = triggerOf(key);
  if (!vp || !panel || !bar || !trig) return;
  if (window.innerWidth <= 940) {
    vp.style.width = "";
    vp.style.height = "";
    vp.style.left = "";
    return;
  }
  const wasHidden = getComputedStyle(vp).display === "none";
  if (wasHidden) { vp.style.display = "block"; vp.style.visibility = "hidden"; }
  const widths = { hall: 392, pharmacy: 404, ward: 372, records: 364, guide: 392 };
  const w = Math.min(widths[key] || 380, bar.clientWidth - 16);
  const prevW = panel.style.width, prevPos = panel.style.position, prevVis = panel.style.visibility;
  panel.style.width = w + "px";
  panel.style.position = "absolute";
  panel.style.visibility = "hidden";
  panel.style.opacity = "0";
  const h = panel.scrollHeight;
  panel.style.width = prevW;
  panel.style.position = prevPos;
  panel.style.visibility = prevVis;
  panel.style.opacity = "";
  const barR = bar.getBoundingClientRect();
  const trigR = trig.getBoundingClientRect();
  const center = trigR.left - barR.left + trigR.width / 2;
  const left = Math.max(8, Math.min(center - w / 2, bar.clientWidth - w - 8));
  vp.style.width = w + "px";
  vp.style.height = h + "px";
  vp.style.left = left + "px";
  if (wasHidden) { vp.style.display = ""; vp.style.visibility = ""; }
}

function openMenu(key) {
  clearTimeout(menuCloseTimer);
  const vp = $("#rn-viewport");
  if (openMenuKey === key) { sizeViewport(key); return; }
  const prevKey = openMenuKey;
  const dir = prevKey ? (VIEW_ORDER.indexOf(key) > VIEW_ORDER.indexOf(prevKey) ? 1 : -1) : 0;
  openMenuKey = key;
  $$(".rn-trigger").forEach((t) => {
    const on = t.dataset.menu === key;
    t.classList.toggle("open", on);
    t.setAttribute("aria-expanded", String(on));
  });
  const next = panelOf(key);
  const prev = prevKey ? panelOf(prevKey) : null;
  sizeViewport(key);
  if (prev && prev !== next && !reduced) {
    prev.style.transform = `translateX(${-dir * 26}px)`;
    prev.style.opacity = "0";
    setTimeout(() => { prev.style.transform = ""; prev.style.opacity = ""; }, 400);
  }
  if (next && dir !== 0 && !reduced) {
    next.style.transition = "none";
    next.style.transform = `translateX(${dir * 26}px)`;
    next.style.opacity = "0";
    void next.offsetWidth;
    next.style.transition = "";
    next.style.transform = "";
    next.style.opacity = "";
  }
  $$(".rn-panel").forEach((pn) => { pn.classList.toggle("active", pn === next); });
  clearTimeout(vp._closeT);
  vp.classList.remove("closing");
  vp.classList.add("open");
  const mb = $("#menu-btn");
  if (mb) mb.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  clearTimeout(menuCloseTimer);
  const wasOpen = !!openMenuKey;
  openMenuKey = null;
  const vp = $("#rn-viewport");
  if (vp && wasOpen && vp.classList.contains("open") && !reduced) {
    vp.classList.remove("open");
    vp.classList.add("closing");
    clearTimeout(vp._closeT);
    vp._closeT = setTimeout(() => { vp.classList.remove("closing"); }, 190);
  } else if (vp) {
    vp.classList.remove("open", "closing");
  }
  $$(".rn-trigger").forEach((t) => {
    t.classList.remove("open");
    t.setAttribute("aria-expanded", "false");
  });
  const mb = $("#menu-btn");
  if (mb) mb.setAttribute("aria-expanded", "false");
}

function scheduleClose() {
  clearTimeout(menuCloseTimer);
  menuCloseTimer = setTimeout(closeMenu, 140);
}

function scrollToTopNow() {
  try { window.scrollTo({ top: 0, behavior: "instant" }); } catch (e) { window.scrollTo(0, 0); }
}

function showView(view, opts) {
  opts = opts || {};
  if (VIEW_ORDER.indexOf(view) < 0) view = "hall";
  const changed = view !== currentView;
  currentView = view;
  document.body.dataset.view = view;
  $$(".rn-trigger").forEach((t) => { t.classList.toggle("current", t.dataset.menu === view); });
  closeMenu();
  if (!opts.keepHash) {
    try { history.replaceState(null, "", "#" + view); } catch (e) {}
  }
  if (!opts.focus) {
    scrollToTopNow();
    requestAnimationFrame(scrollToTopNow);
  }
  if (changed && !reduced) {
    $$(`[data-view="${view}"]`).forEach((node, i) => {
      node.classList.remove("view-enter");
      void node.offsetWidth;
      node.style.animationDelay = (i * 70) + "ms";
      node.classList.add("view-enter");
      setTimeout(() => { node.classList.remove("view-enter"); node.style.animationDelay = ""; }, 950);
    });
  }
  setTimeout(() => { window.dispatchEvent(new Event("resize")); }, 60);
  if (typeof window.__syncMonitor === "function") window.__syncMonitor();
  if (opts.action) opts.action();
  if (opts.focus) pulseFocus(opts.focus);
}

(function initNav() {
  const nav = $("#radix-nav");
  const vp = $("#rn-viewport");
  const verify = $("#verify");
  const guide = $("#guide");
  if (verify && guide) guide.appendChild(verify);

  $$(".rn-trigger").forEach((trig) => {
    const key = trig.dataset.menu;
    trig.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      openMenu(key);
    });
    trig.addEventListener("click", () => {
      if (openMenuKey === key && window.innerWidth > 940) showView(key);
      else openMenu(key);
    });
    trig.addEventListener("focus", () => { if (window.innerWidth > 940) openMenu(key); });
  });
  nav.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "touch") return;
    if (window.innerWidth > 940) scheduleClose();
  });
  vp.addEventListener("pointerenter", () => { clearTimeout(menuCloseTimer); });
  document.addEventListener("pointerdown", (e) => {
    if (openMenuKey && !e.target.closest("#radix-nav,#menu-btn")) closeMenu();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  let navLastW = window.innerWidth;
  window.addEventListener("resize", (e) => {
    if (e && e.isTrusted && window.innerWidth === navLastW) return;
    navLastW = window.innerWidth;
    if (openMenuKey) sizeViewport(openMenuKey);
  });

  $("#menu-btn").addEventListener("click", () => {
    if (openMenuKey) closeMenu();
    else openMenu(currentView);
  });
  $("#sheet-heart").addEventListener("click", () => {
    closeMenu();
    const hb = $("#heart-btn");
    if (hb) hb.click();
  });
  $("#cta-admit").addEventListener("click", () => {
    showView("pharmacy");
    notify("药房已开门，选一味药带回家");
  });
  const heroAll = $("#hero-all");
  if (heroAll) {
    heroAll.addEventListener("click", () => {
      showView("pharmacy");
    });
  }
  $(".brand").addEventListener("click", (e) => {
    e.preventDefault();
    showView("hall");
  });

  $$(".rn-item").forEach((item) => {
    item.addEventListener("click", () => {
      const view = item.dataset.goto;
      let focus = item.dataset.focus || null;
      let action = null;
      if (item.dataset.os) {
        const os = item.dataset.os;
        focus = window.innerWidth > 940 ? `.package[data-os="${os}"]` : null;
        action = () => { if (DATA) selectPlatform(os); };
      }
      if (item.dataset.filter) {
        const f = item.dataset.filter;
        action = () => {
          $$("#filters button").forEach((b) => { if (b.textContent === f) b.click(); });
        };
      }
      if (item.dataset.openVerify) {
        action = () => { const v = $("#verify"); if (v) v.open = true; };
      }
      showView(view, { focus, action });
    });
  });

  function fromHash() {
    const view = HASH_VIEW[location.hash];
    if (!view) return;
    const opts = { keepHash: true };
    if (location.hash === "#verify") {
      opts.focus = "#verify";
      opts.action = () => { const v = $("#verify"); if (v) v.open = true; };
    }
    showView(view, opts);
  }
  window.addEventListener("hashchange", fromHash);
  if (HASH_VIEW[location.hash] && location.hash !== "#hall") fromHash();
  else showView("hall", { keepHash: true });
})();

/* ---------- heart / 锦旗 ---------- */
(function initHeart() {
  const heart = $("#heart-btn");
  if (!heart) return;
  let loved = false;
  heart.addEventListener("click", () => {
    loved = !loved;
    heart.classList.toggle("loved", loved);
    heart.setAttribute("aria-pressed", String(loved));
    if (loved) {
      pop(heart, 1.18);
      burst(heart, ["♥", "✚", "💊"], 14, 56);
      notify("锦旗已送达主治医师办公室");
    }
  });
})();

/* ---------- ECG monitor + diagnosis + stamp ---------- */
let monitorOn = true;
let dose = 30;
let mouseBoost = 0;

(function initMonitor() {
  const canvas = $("#ecg");
  const ctx = canvas.getContext("2d");
  const bpmNum = $("#bpm-num");
  const bpmState = $("#bpm-state");
  const arc = $("#bpm-arc");
  const heartIc = $("#bpm-heart");
  const monitor = $("#monitor");
  let W = 0, H = 0;
  const dpr = Math.min(isTouchDevice ? 1.5 : 2, window.devicePixelRatio || 1);
  const ecgStep = isTouchDevice ? 2.4 : 1.6;

  function resize() {
    const r = canvas.parentNode.getBoundingClientRect();
    if (!r.width || !r.height) return;
    if (Math.abs(r.width - W) < 0.5 && Math.abs(r.height - H) < 0.5) return;
    W = r.width;
    H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas.parentNode);

  function beat(t) {
    function g(c, w, a) { const d = (t - c) / w; return a * Math.exp(-d * d); }
    return g(.16, .035, .16) + g(.30, .012, -.14) + g(.335, .010, 1) + g(.37, .013, -.28) + g(.56, .05, .30);
  }
  let phase = 0, last = performance.now(), bpm = 72, shownBpm = 72, lastUi = 0;
  let prevFrac = 0, ectopicBeat = 14 + Math.floor(Math.random() * 10), easterUntil = 0;
  const ringEl = heartIc.parentNode;

  function targetBpm() {
    if (!monitorOn) return 0;
    return 68 + dose * .38 + mouseBoost;
  }
  function tracePath(now, mid, amp, beatsVisible) {
    const frenzy = monitorOn ? Math.max(0, Math.min(1, (bpm - 110) / 34)) + (dose >= 88 ? .45 : 0) : 0;
    ctx.beginPath();
    for (let x = 0; x <= W; x += ecgStep) {
      const total = phase - (W - x) / W * beatsVisible;
      const idx = Math.floor(total);
      const t = total - idx;
      const scale = (idx === ectopicBeat) ? 1.42 : 1;
      let v = beat(t) * scale;
      if (idx === ectopicBeat) v -= Math.exp(-Math.pow((t - .68) / .045, 2)) * .34;
      if (frenzy > 0) v += Math.sin(total * 127.1) * .032 * frenzy + Math.sin(total * 311.7) * .014 * frenzy;
      const y = monitorOn ? mid - v * amp : mid + Math.sin(x * .05 + now * .002) * .7;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
  }
  let monitorInView = true;
  let ecgRaf = null;

  function canAnimate() {
    return !reduced && monitorOn && !document.hidden && currentView === "hall" && monitorInView;
  }
  function draw(now) {
    ecgRaf = null;
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    const tb = targetBpm();
    bpm += (tb - bpm) * Math.min(1, dt * 2.6);
    if (monitorOn) phase += dt * (bpm / 60);
    const frac = phase % 1;
    if (monitorOn && prevFrac < .335 && frac >= .335) {
      const isEctopic = Math.floor(phase) === ectopicBeat;
      if (!reduced && ringEl.animate) {
        ringEl.animate([
          { transform: "scale(1)" },
          { transform: `scale(${isEctopic ? 1.24 : 1.13})`, offset: .32 },
          { transform: "scale(.985)", offset: .62 },
          { transform: "scale(1)" }
        ], { duration: 440, easing: "cubic-bezier(.34,1.56,.64,1)" });
      }
      if (isEctopic) {
        easterUntil = now + 1900;
        ectopicBeat = Math.floor(phase) + 11 + Math.floor(Math.random() * 14);
      }
    }
    prevFrac = frac;
    ctx.clearRect(0, 0, W, H);
    const mid = H * .56;
    const amp = H * (.20 + dose / 100 * .30);
    const beatsVisible = 3.2;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (monitorOn && W > 0 && H > 0) {
      tracePath(now, mid, amp, beatsVisible);
      ctx.strokeStyle = "rgba(94,234,212,.14)";
      ctx.lineWidth = 9.5;
      ctx.stroke();
      ctx.strokeStyle = "rgba(94,234,212,.38)";
      ctx.lineWidth = 4.6;
      ctx.stroke();
      ctx.strokeStyle = bpm > 124 ? "#ffc2cc" : "#a7f3e8";
      ctx.lineWidth = 2.1;
      ctx.stroke();
      const curScale = (Math.floor(phase) === ectopicBeat) ? 1.42 : 1;
      const hy = mid - beat(frac) * amp * curScale;
      const halo = ctx.createRadialGradient(W - 3, hy, 0, W - 3, hy, 17);
      halo.addColorStop(0, "rgba(255,92,114,.85)");
      halo.addColorStop(.4, "rgba(226,58,78,.32)");
      halo.addColorStop(1, "rgba(226,58,78,0)");
      ctx.beginPath();
      ctx.arc(W - 3, hy, 17, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(W - 3, hy, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = "#fff1f3";
      ctx.fill();
    } else if (W > 0 && H > 0) {
      tracePath(now, mid, amp, beatsVisible);
      ctx.strokeStyle = "rgba(148,184,172,.55)";
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    if (now - lastUi > 150) {
      lastUi = now;
      const nextBpm = Math.round(bpm);
      if (nextBpm !== shownBpm && monitorOn && !reduced && bpmNum.animate) {
        bpmNum.animate([
          { transform: `translateY(${nextBpm > shownBpm ? -3 : 3}px) scale(1.045)` },
          { transform: "none" }
        ], { duration: 300, easing: "cubic-bezier(.34,1.56,.64,1)" });
      }
      shownBpm = nextBpm;
      bpmNum.textContent = monitorOn ? String(shownBpm) : "--";
      arc.style.strokeDashoffset = String(201 * (1 - Math.min(1, Math.max(0, (shownBpm - 40) / 120))));
      arc.style.stroke = now < easterUntil ? "#ff5c72" : shownBpm > 118 ? "#ff5c72" : shownBpm > 94 ? "#f5b83d" : "#5eead4";
      heartIc.style.setProperty("--beat", monitorOn ? (60 / Math.max(40, shownBpm)).toFixed(2) + "s" : "2.4s");
      bpmState.textContent = !monitorOn ? "监测暂停 · 静养中"
        : now < easterUntil ? "波形狂乱 · 精神崩溃预警"
        : shownBpm > 122 ? "癫狂峰值 · 精神崩溃边缘"
        : shownBpm > 100 ? "开黑亢奋 · 心率上升"
        : shownBpm > 84 ? "轻度兴奋 · 集合石已就位"
        : "静息状态 · 波形平稳";
      bpmState.style.color = (now < easterUntil || shownBpm > 118) ? "#ff8fa0" : shownBpm > 94 ? "#f5cf7d" : "#5eead4";
    }
    if (canAnimate()) ecgRaf = requestAnimationFrame(draw);
  }
  function syncMonitorLoop() {
    document.body.classList.toggle("page-hidden", document.hidden);
    if (canAnimate()) {
      if (!ecgRaf) {
        last = performance.now();
        ecgRaf = requestAnimationFrame(draw);
      }
    } else {
      if (ecgRaf) {
        cancelAnimationFrame(ecgRaf);
        ecgRaf = null;
      }
      if (!monitorOn || reduced) {
        lastUi = 0;
        draw(performance.now());
      }
    }
  }
  window.__syncMonitor = syncMonitorLoop;
  document.addEventListener("visibilitychange", syncMonitorLoop);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      monitorInView = entries[0].isIntersecting;
      syncMonitorLoop();
    }, { threshold: 0.02 }).observe(monitor);
  }
  if (reduced) { bpm = 72; draw(performance.now()); }
  else syncMonitorLoop();

  if (finePointer) {
    document.addEventListener("pointermove", (e) => {
      const r = monitor.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const near = Math.max(0, 1 - dist / 720);
      mouseBoost = near * near * 52;
    }, { passive: true });
  }

  const range = $("#dose-range");
  const val = $("#dose-val");
  range.addEventListener("input", () => {
    dose = Number(range.value);
    val.textContent = dose + "%";
    if (!reduced && val.animate) {
      val.animate([{ transform: "scale(1.22)" }, { transform: "scale(1)" }], { duration: 260, easing: "cubic-bezier(.34,1.56,.64,1)" });
    }
  });
  range.addEventListener("change", () => {
    pop(val, 1.3);
    if (dose >= 88) notify("剂量拉满：心率起飞，家属请扶稳");
    else if (dose <= 6) notify("剂量归零：病人进入贤者模式");
    else notify("用药剂量已调整为 " + dose + "%");
  });

  const DIAGNOSES = [
    "确诊：开黑依赖症（晚期）。医嘱：每晚语音会诊一次，忌单排，忌装掉线。",
    "确诊：集合石条件反射。听到拉人声即心率飙升，属正常病理现象，无需治疗。",
    "确诊：闭麦失语综合征。病因多为队友太吵，处方：Debuff 悬浮窗常开，音量自调。",
    "确诊：团灭复盘强迫症。凌晨三点仍在分析走位，建议把复盘搬进语音频道当面聊。",
    "确诊：橙装心悸。见橙字装备心跳过速，本中心不予干预，祝早日出货。",
    "确诊：周三维护失眠。服务器维护期间辗转反侧，医嘱：来大厅挂机打卡领经验。",
    "确诊：指挥上瘾症。开口即报技能轴，队友表示：听你的。继续保持。",
    "确诊：典型异常个体（长期不稳定级）。各项指标均异于常人，唯独开黑时一切正常。",
    "精神崩溃指数 98%。阴暗值拉满，癫狂值溢出——医嘱：立刻进语音频道，别一个人崩溃。",
    "确诊：阴暗爬行综合征。白天沉默寡言，夜里在频道里癫狂指挥，前后判若两人。",
    "确诊：精神崩溃前兆。症状为反复看集合石、听见拉人声就手抖，处方：Debuff 常开，队友常伴。"
  ];
  const diagText = $("#diag-text");
  const stamp = $("#stamp");
  let typing = null, diagIdx = -1, diagBag = [];

  function nextDiagnosis() {
    if (!diagBag.length) {
      diagBag = DIAGNOSES.map((_, i) => i).filter((i) => i !== diagIdx);
      for (let i = diagBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = diagBag[i];
        diagBag[i] = diagBag[j];
        diagBag[j] = tmp;
      }
    }
    diagIdx = diagBag.pop();
    return DIAGNOSES[diagIdx];
  }
  function landStamp(fromUser) {
    stamp.classList.remove("landed");
    void stamp.offsetWidth;
    stamp.classList.add("landed");
    if (fromUser) {
      monitor.classList.remove("shake");
      void monitor.offsetWidth;
      monitor.classList.add("shake");
    }
    const paper = diagText.closest(".diag");
    if (paper) {
      paper.classList.remove("paper-shake");
      void paper.offsetWidth;
      paper.classList.add("paper-shake");
    }
    if (fromUser) safeVibrate(10);
  }
  function diagnose() {
    const text = nextDiagnosis();
    stamp.classList.remove("landed");
    if (typing) clearTimeout(typing);
    if (reduced) { diagText.textContent = text; stamp.classList.add("landed"); return; }
    diagText.textContent = "";
    let i = 0;
    (function typeNext() {
      if (i >= text.length) { typing = null; setTimeout(() => landStamp(false), 300); return; }
      const ch = text.charAt(i++);
      diagText.appendChild(el("span", "dch", ch));
      const pause = /[。！？]/.test(ch) ? 280 : /[，、：；]/.test(ch) ? 155 : 42;
      typing = setTimeout(typeNext, pause);
    })();
  }
  $("#diag-btn").addEventListener("click", function () { diagnose(); burst(this, ["✚", "🩺"], 8, 44); });
  $("#stamp-btn").addEventListener("click", () => { landStamp(true); notify("诊断书已盖章，家属请签字"); });
  setTimeout(diagnose, reduced ? 0 : 650);

  const toggle = $("#monitor-toggle");
  toggle.addEventListener("click", () => {
    monitorOn = !monitorOn;
    toggle.setAttribute("aria-checked", String(monitorOn));
    monitor.classList.toggle("off", !monitorOn);
    pop(toggle, 1.07);
    notify(monitorOn ? "心电监测已恢复，病人状态良好" : "心电监测已暂停，仪器静养中");
    syncMonitorLoop();
  });
})();

/* ---------- ticket flip + hash copy ---------- */
(function initTicket() {
  const ticket = $("#admission-ticket");
  const btn = $("#flip-btn");
  if (!ticket || !btn) return;
  btn.addEventListener("click", () => {
    const flipped = ticket.classList.toggle("flipped");
    btn.setAttribute("aria-pressed", String(flipped));
    btn.textContent = flipped ? "翻回挂号单 ⟲" : "翻看背面化验单 ⟳";
    pop(btn, 1.06);
    safeVibrate(5);
  });
  $("#sel-hash-copy").addEventListener("click", function () {
    if (DATA) copyText(DATA.platforms[selectedOs].sha256, "校验值", this);
  });
})();

/* ---------- ward beds ---------- */
(function initWard() {
  const STATES = [
    { cls: "speaking", label: "会诊中 · 正在说话", icon: "ic-person" },
    { cls: "muted", label: "静养 · 已闭麦", icon: "ic-mic-off" },
    { cls: "deafened", label: "隔离 · 已闭耳机", icon: "ic-ear-off" }
  ];
  const NAMES = ["主坦克", "治疗位", "输出位"];
  const bedState = [0, 1, 2];
  let active = 0;
  let playing = true;
  const bedsBox = $("#beds");
  const wave = $("#waveform");
  const note = $("#ward-note");
  const heights = [10, 18, 26, 38, 30, 20, 34, 42, 28, 16, 24, 36, 44, 32, 18, 12, 22, 30, 40, 26, 15, 21, 33, 41, 27, 17, 11, 19, 29, 37, 25, 14];
  heights.forEach((h, i) => {
    const bar = el("i");
    bar.style.height = h + "px";
    bar.style.animationDelay = (-((i * 137) % 1150)) + "ms";
    if (i < heights.length * .62) bar.classList.add("hot");
    wave.appendChild(bar);
  });

  const bedEls = NAMES.map((name, i) => {
    const bed = el("button", "bed " + STATES[bedState[i]].cls);
    bed.setAttribute("aria-label", `${i + 1} 床 ${name}，点击切换状态`);
    const info = el("span");
    info.appendChild(el("span", "bed-no", `0${i + 1} 床 · BED 0${i + 1}`));
    info.appendChild(el("br"));
    const orb = el("span", "orb");
    orb.appendChild(svgIcon("ic-person"));
    bed.appendChild(info);
    bed.appendChild(orb);
    const meta = el("span");
    meta.appendChild(el("span", "b-name", name));
    meta.appendChild(el("br"));
    const st = el("span", "b-state");
    meta.appendChild(st);
    bed.appendChild(meta);

    const mini = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mini.setAttribute("class", "mini-ecg");
    mini.setAttribute("viewBox", "0 0 52 22");
    mini.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M0 11 H12 l4-8 5 15 4-7 H38 l4-8 5 15 5-7");
    mini.appendChild(path);
    bed.appendChild(mini);

    bed._state = st;
    bed._orb = orb;
    bed.addEventListener("click", () => {
      bedState[i] = (bedState[i] + 1) % 3;
      active = i;
      sync();
      pop(bed._orb, 1.24);
      pop(bed._state, 1.14);
      burst(bed, ["✚", "♥"], 6, 40);
      safeVibrate(6);
    });
    bedsBox.appendChild(bed);
    return bed;
  });

  function sync() {
    let anySpeaking = false;
    bedEls.forEach((bed, i) => {
      const s = STATES[bedState[i]];
      bed.className = "bed " + s.cls + (i === active ? " active" : "");
      bed._state.textContent = s.label;
      bed._orb.textContent = "";
      bed._orb.appendChild(svgIcon(s.icon));
      if (bedState[i] === 0) anySpeaking = true;
    });
    const speaking = playing && anySpeaking;
    wave.classList.toggle("live", speaking);
    $$("i", wave).forEach((bar, i) => {
      const base = heights[i];
      bar.style.height = (speaking ? Math.max(5, base * (0.72 + ((i * 37 + active * 13) % 10) / 16)) : Math.max(4, base * .34)) + "px";
      bar.style.animationDuration = speaking ? (0.82 + ((i * 29) % 7) * 0.09) + "s" : "";
    });
    const a = STATES[bedState[active]];
    note.textContent = `0${active + 1} 床${NAMES[active]} · ${a.label}${playing ? "" : "（演示已暂停）"}`;
  }

  const playBtn = $("#p-play");
  const playIcon = $("#p-play-icon");
  function setPlaying(on) {
    playing = on;
    playBtn.setAttribute("aria-pressed", String(on));
    playBtn.setAttribute("aria-label", on ? "暂停会诊演示" : "开始会诊演示");
    playIcon.setAttribute("href", on ? "#ic-pause" : "#ic-play");
    sync();
  }
  playBtn.addEventListener("click", () => { setPlaying(!playing); pop(playBtn, 1.14); });
  $("#p-prev").addEventListener("click", () => { active = (active + 2) % 3; sync(); pop(bedEls[active]._orb, 1.2); });
  $("#p-next").addEventListener("click", () => { active = (active + 1) % 3; sync(); pop(bedEls[active]._orb, 1.2); });

  if (finePointer && !reduced) {
    let waveRaf = null, waveX = null;
    wave.addEventListener("pointermove", (e) => {
      waveX = e.clientX;
      if (waveRaf) return;
      waveRaf = requestAnimationFrame(() => {
        waveRaf = null;
        const r = wave.getBoundingClientRect();
        const bars = $$("i", wave);
        const pos = (waveX - r.left) / r.width * (bars.length - 1);
        bars.forEach((bar, i) => {
          const d = i - pos;
          const boost = 1 + .52 * Math.exp(-(d * d) / (2 * 2.7 * 2.7));
          bar.style.setProperty("--boost", boost.toFixed(3));
          bar.classList.toggle("near", Math.abs(d) < 2.3);
        });
      });
    }, { passive: true });
    wave.addEventListener("pointerleave", () => {
      $$("i", wave).forEach((bar) => {
        bar.style.setProperty("--boost", "1");
        bar.classList.remove("near");
      });
    });
  }
  if (reduced) playing = false;
  sync();
  if (reduced) setPlaying(false);
})();

/* ---------- symptom self-test (阴暗癫狂彩蛋区) ---------- */
(function initSymptom() {
  const SYMPTOMS = [
    ["阴暗爬行等集合石", 18],
    ["不开麦浑身难受", 16],
    ["癫狂复盘到凌晨", 20],
    ["看见橙装心率飙升", 14],
    ["精神崩溃边缘假装掉线", 12],
    ["周三维护阴暗失眠", 20]
  ];
  const grid = $("#sym-grid");
  const fill = $("#gauge-fill");
  const num = $("#gauge-num");
  const label = $("#gauge-label");
  const chosen = SYMPTOMS.map(() => false);
  function score() { return SYMPTOMS.reduce((s, sym, i) => s + (chosen[i] ? sym[1] : 0), 0); }
  function sync() {
    const sc = score();
    fill.style.width = sc + "%";
    countTo(num, sc, 700);
    label.textContent = sc === 0 ? "尚未自测，先点症状"
      : sc <= 30 ? "阴暗初显 · 多喝热水"
      : sc <= 55 ? "癫狂中度 · 建议入院"
      : sc <= 80 ? "精神崩溃预警 · 立即会诊"
      : "精神崩溃 · 本院 VIP 终身床位";
    label.style.color = sc > 80 ? "#ff8fa0" : sc > 55 ? "#ffb37d" : sc > 30 ? "#f5cf7d" : "#5eead4";
    pop(label, 1.09);
    pop(num, 1.07);
  }
  SYMPTOMS.forEach((sym, i) => {
    const b = el("button", "sym", sym[0]);
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      chosen[i] = !chosen[i];
      b.classList.toggle("on", chosen[i]);
      b.setAttribute("aria-pressed", String(chosen[i]));
      pop(b, 1.13);
      if (chosen[i]) burst(b, ["✚"], 5, 30);
      sync();
    });
    grid.appendChild(b);
  });
  const pill = $("#pill-btn");
  const pillLabel = $("#pill-label");
  pill.addEventListener("click", () => {
    pill.classList.remove("spinning");
    void pill.offsetWidth;
    pill.classList.add("spinning");
    setTimeout(() => { pill.classList.remove("spinning"); }, 820);
    burst(pill, ["💊", "✚", "♥", "💉"], 15, 72);
    safeVibrate([8, 50, 14]);
    const sc = score();
    pill.classList.add("done");
    pillLabel.textContent = "已服药 · 语音畅通，心情舒畅";
    notify(sc > 55 ? "药效显著：今晚会诊准时参加" : "已服用 Debuff，预防胜于治疗");
    setTimeout(() => {
      pill.classList.remove("done");
      pillLabel.textContent = "服用 Debuff · 一次见效";
    }, 2400);
  });
})();

/* ---------- magnetic / tilt / cursor glow (auto-idle) / parallax ---------- */
function springLoop(state, apply) {
  if (state.raf) return;
  (function tick() {
    let settled = true;
    ["x", "y"].forEach((k) => {
      let v = state["v" + k];
      const target = state["t" + k];
      v += (target - state[k]) * .16;
      v *= .72;
      state["v" + k] = v;
      state[k] += v;
      if (Math.abs(target - state[k]) > .04 || Math.abs(v) > .04) settled = false;
    });
    apply(state);
    if (settled) {
      state.x = state.tx;
      state.y = state.ty;
      state.vx = state.vy = 0;
      apply(state);
      state.raf = null;
      return;
    }
    state.raf = requestAnimationFrame(tick);
  })();
}
function bindMagnetic(root) {
  if (!finePointer || reduced) return;
  $$(".magnetic", root).forEach((node) => {
    if (node._magnet) return;
    node._magnet = true;
    const st = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: null };
    function apply(s) {
      node.style.transform = (Math.abs(s.x) < .05 && Math.abs(s.y) < .05 && s.tx === 0 && s.ty === 0)
        ? ""
        : `translate(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px)`;
    }
    node.addEventListener("pointermove", (e) => {
      const r = node.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2;
      const dy = e.clientY - r.top - r.height / 2;
      const dist = Math.hypot(dx / (r.width / 2), dy / (r.height / 2));
      const falloff = Math.max(.25, 1 - dist * .42);
      st.tx = dx * .18 * falloff;
      st.ty = dy * .3 * falloff - 2;
      node.style.transition = "box-shadow .42s cubic-bezier(.22,1,.36,1),background .24s,color .24s";
      springLoop(st, apply);
    });
    node.addEventListener("pointerleave", () => {
      st.tx = 0;
      st.ty = 0;
      springLoop(st, apply);
      setTimeout(() => { node.style.transition = ""; }, 700);
    });
  });
}
function bindTilt() {
  if (!finePointer || reduced) return;
  $$(".package").forEach((card) => {
    if (card._tilt) return;
    card._tilt = true;
    const st = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: null };
    function apply(s) {
      if (s.tx === 0 && s.ty === 0 && Math.abs(s.x) < .03 && Math.abs(s.y) < .03) {
        card.style.transform = "";
        return;
      }
      card.style.transform = `rotateX(${s.y.toFixed(3)}deg) rotateY(${s.x.toFixed(3)}deg) translateY(-4px)`;
    }
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", (x * 100) + "%");
      card.style.setProperty("--my", (y * 100) + "%");
      st.tx = (x - .5) * 6.4;
      st.ty = (.5 - y) * 5.2;
      card.style.transition = "box-shadow .45s cubic-bezier(.22,1,.36,1)";
      springLoop(st, apply);
    });
    card.addEventListener("pointerleave", () => {
      st.tx = 0;
      st.ty = 0;
      springLoop(st, apply);
      setTimeout(() => { card.style.transition = ""; }, 760);
    });
  });
}

(function initAtmosphere() {
  const glow = $("#cursor-glow");
  if (finePointer && !reduced && glow) {
    let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy;
    let shown = false, gScale = 1, gTarget = 1, pressed = false, glowRaf = null;
    function stepGlow() {
      const px = gx, py = gy;
      gx += (tx - gx) * .085;
      gy += (ty - gy) * .085;
      const speed = Math.hypot(gx - px, gy - py);
      gScale += (gTarget + Math.min(.3, speed / 110) - gScale) * .09;
      glow.style.transform = `translate(${(gx - 210).toFixed(1)}px,${(gy - 210).toFixed(1)}px) scale(${gScale.toFixed(3)})`;
      if (Math.abs(tx - gx) < .3 && Math.abs(ty - gy) < .3 && Math.abs(gTarget - gScale) < .005) {
        glowRaf = null;
        return;
      }
      glowRaf = requestAnimationFrame(stepGlow);
    }
    function ensureGlow() { if (!glowRaf) glowRaf = requestAnimationFrame(stepGlow); }
    document.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) { shown = true; glow.style.opacity = ".55"; }
      const hot = e.target && e.target.closest && e.target.closest("a,button,.prow,.bed,input[type=range]");
      gTarget = pressed ? .72 : hot ? 1.28 : 1;
      ensureGlow();
    }, { passive: true });
    document.addEventListener("pointerdown", () => { pressed = true; gTarget = .72; ensureGlow(); }, { passive: true });
    document.addEventListener("pointerup", () => { pressed = false; gTarget = 1; ensureGlow(); }, { passive: true });
    document.addEventListener("pointerleave", () => { glow.style.opacity = "0"; shown = false; });
  }

  const crosses = $("#crosses");
  const spots = [[4, 12, 28], [92, 6, 22], [86, 64, 34], [58, 88, 18], [16, 78, 22], [70, 20, 16]];
  const nodes = spots.map((s) => {
    const i = el("i", "", "✚");
    i.style.left = s[0] + "%";
    i.style.top = s[1] + "%";
    i.style.fontSize = s[2] + "px";
    crosses.appendChild(i);
    return i;
  });
  if (finePointer && !reduced) {
    $("#hero").addEventListener("pointermove", function (e) {
      const r = this.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      nodes.forEach((n, i) => {
        const depth = (i % 3 + 1) * 9;
        n.style.transform = `translate(${x * depth}px,${y * depth}px) rotate(${x * 24}deg)`;
      });
    });
  }
})();

/* ---------- cute syringe cursor ---------- */
(function initSyringeCursor() {
  const syr = $("#syringe-cursor");
  if (!syr) return;
  let injectCount = 0, lastInjectToast = 0;
  const TOASTS = [
    "注射成功 · 药效立竿见影",
    "这一针下去，今晚稳稳上麦",
    "护士手法娴熟，病人毫无察觉",
    "药液已注入，精神状态稳定中"
  ];

  function spawnFx(x, y, big) {
    if (reduced) return;
    const old = $$(".inject-fx");
    if (old.length > 5) old[0].remove();
    const fx = el("div", "inject-fx");
    fx.setAttribute("aria-hidden", "true");
    fx.style.transform = `translate(${x}px,${y}px)`;
    document.body.appendChild(fx);
    const ring = el("span", "inject-ring");
    fx.appendChild(ring);
    ring.animate(
      [{ transform: "scale(.35)", opacity: .95 }, { transform: `scale(${big ? 3.1 : 2.4})`, opacity: 0 }],
      { duration: 580, easing: "cubic-bezier(.22,1,.36,1)" }
    );
    const ring2 = el("span", "inject-ring");
    ring2.style.borderColor = "rgba(226,58,78,.7)";
    fx.appendChild(ring2);
    ring2.animate([
      { transform: "scale(.25)", opacity: 0, offset: 0 },
      { transform: "scale(.8)", opacity: .8, offset: .25 },
      { transform: "scale(1.9)", opacity: 0, offset: 1 }
    ], { duration: 640, delay: 80, easing: "cubic-bezier(.22,1,.36,1)" });

    const dropCls = ["", "red", "amber", ""];
    for (let i = 0; i < 7; i++) {
      const d = el("span", "inject-drop " + dropCls[i % dropCls.length]);
      fx.appendChild(d);
      const ang = -Math.PI / 2 + (i - 3) * .5 + (Math.random() - .5) * .35;
      const dist = (big ? 40 : 30) + Math.random() * 26;
      const dx = Math.cos(ang) * dist;
      const dy = Math.sin(ang) * dist;
      d.animate([
        { transform: "translate(0,0) rotate(0deg) scale(.5)", opacity: 1, offset: 0 },
        { transform: `translate(${dx * .8}px,${dy}px) rotate(${dx * 2.4}deg) scale(1.1)`, opacity: 1, offset: .5 },
        { transform: `translate(${dx}px,${dy + 30 + Math.random() * 16}px) rotate(${dx * 3.4}deg) scale(.75)`, opacity: 0, offset: 1 }
      ], { duration: 700 + Math.random() * 280, easing: "cubic-bezier(.22,1,.36,1)" });
    }
    ["✚", "✚", "♥"].forEach((g, i) => {
      const c = el("span", "inject-cross", g);
      if (i === 2) c.style.color = "var(--emerald-d)";
      fx.appendChild(c);
      const dx = (i - 1) * 34 + (Math.random() - .5) * 12;
      const dy = -34 - Math.random() * 20;
      c.animate([
        { transform: "translate(0,0) scale(.4) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(1.15) rotate(${(i - 1) * 38}deg)`, opacity: 0 }
      ], { duration: 760 + i * 90, easing: "cubic-bezier(.22,1.28,.36,1)" });
    });
    setTimeout(() => { fx.remove(); }, 1050);
  }

  if (!finePointer || reduced) {
    if (!reduced) {
      let tap = null;
      document.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "touch") tap = { x: e.clientX, y: e.clientY, t: performance.now() };
      }, { passive: true });
      document.addEventListener("pointerup", (e) => {
        if (e.pointerType !== "touch" || !tap) return;
        if (performance.now() - tap.t < 380 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 14) {
          spawnFx(e.clientX, e.clientY, false);
        }
        tap = null;
      }, { passive: true });
    }
    return;
  }

  document.documentElement.classList.add("syringe-on");
  document.body.classList.add("syringe-on");
  let x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y;
  let rot = 0, slosh = 0, visible = false, raf = null;
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function loop() {
    const px = x, py = y;
    x += (tx - x) * .44;
    y += (ty - y) * .44;
    const vx = x - px, vy = y - py;
    const speed = Math.hypot(vx, vy);
    const rotT = clamp(vx * .55, -15, 15) + clamp(vy * .16, -6, 6);
    rot += (rotT - rot) * .13;
    slosh += (clamp(-vx * .5, -14, 14) - slosh) * .11;
    const stretch = 1 + Math.min(speed * .0016, .07);
    syr.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${stretch.toFixed(3)})`;
    syr.style.setProperty("--slosh", slosh.toFixed(2) + "deg");
    if (Math.abs(tx - x) < .12 && Math.abs(ty - y) < .12 && Math.abs(rot) < .12 && Math.abs(slosh) < .12) {
      x = tx; y = ty; rot = 0; slosh = 0;
      syr.style.transform = `translate3d(${x}px,${y}px,0)`;
      syr.style.setProperty("--slosh", "0deg");
      raf = null;
      return;
    }
    raf = requestAnimationFrame(loop);
  }
  function ensureLoop() { if (!raf) raf = requestAnimationFrame(loop); }

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    tx = e.clientX;
    ty = e.clientY;
    const inText = e.target && e.target.closest && e.target.closest("code,pre,.hash,.hash-sm");
    syr.classList.toggle("is-text", !!inText);
    if (!visible) { visible = true; x = tx; y = ty; syr.style.opacity = "1"; }
    const hot = e.target && e.target.closest && e.target.closest("a,button,summary,.prow,.bed,.sym,input,label,kbd");
    syr.classList.toggle("is-hot", !!hot && !inText);
    ensureLoop();
  }, { passive: true });
  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.button > 0) return;
    if (e.target && e.target.closest && e.target.closest("code,pre,.hash,.hash-sm")) return;
    tx = e.clientX;
    ty = e.clientY;
    if (!visible) { visible = true; x = tx; y = ty; syr.style.opacity = "1"; }
    syr.classList.add("is-injecting");
    if (e.target && e.target.closest && e.target.closest(".grip,input[type=range]")) syr.classList.add("is-dragging");
    spawnFx(e.clientX, e.clientY, syr.classList.contains("is-hot"));
    injectCount++;
    const now = performance.now();
    const toast = $("#toast");
    if (injectCount % 14 === 0 && now - lastInjectToast > 22000 && toast && !toast.classList.contains("visible")) {
      lastInjectToast = now;
      notify(TOASTS[(injectCount / 14 - 1) % TOASTS.length]);
    }
    ensureLoop();
  }, { passive: true });
  function release() { syr.classList.remove("is-injecting", "is-dragging"); }
  document.addEventListener("pointerup", release, { passive: true });
  document.addEventListener("pointercancel", release, { passive: true });
  document.addEventListener("contextmenu", release);
  document.addEventListener("pointerleave", () => { visible = false; syr.style.opacity = "0"; release(); });
  window.addEventListener("blur", () => { visible = false; syr.style.opacity = "0"; release(); });
})();

/* ---------- static copy buttons & ripple ---------- */
$$("[data-copy-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    copyText(document.getElementById(btn.dataset.copyTarget).textContent, btn.dataset.copyLabel || "命令", btn);
  });
});

document.addEventListener("pointerdown", (e) => {
  if (reduced || e.button > 0) return;
  const host = e.target.closest && e.target.closest(".btn,.big-get,.hero-get,.get,.copy,.sym,.flip-btn,.p-btn,.switch button,.cta");
  if (!host || host.hasAttribute("aria-busy")) return;
  const r = host.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 2.1;
  const wrap = el("span", "ripple-wrap");
  wrap.setAttribute("aria-hidden", "true");
  const rip = el("span", "ripple");
  rip.style.width = rip.style.height = size + "px";
  rip.style.left = (e.clientX - r.left - size / 2) + "px";
  rip.style.top = (e.clientY - r.top - size / 2) + "px";
  wrap.appendChild(rip);
  host.appendChild(wrap);
  const anim = rip.animate(
    [{ transform: "scale(.12)", opacity: .95 }, { transform: "scale(1)", opacity: 0 }],
    { duration: 540, easing: "cubic-bezier(.22,1,.36,1)" }
  );
  anim.onfinish = () => { wrap.remove(); };
}, { passive: true });

/* ---------- scroll progress + parallax + reveal ---------- */
let scrollTicking = false;
let lastScrolled = null;
const barEl = $("#bar");
const progressEl = $("#scroll-progress");
const heroEcgEl = $(".hero-ecg");
const crossesEl = $("#crosses");

function onScrollFrame() {
  scrollTicking = false;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = y > 12;
  if (barEl && scrolled !== lastScrolled) {
    lastScrolled = scrolled;
    barEl.classList.toggle("scrolled", scrolled);
  }
  if (progressEl) {
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
  if (finePointer && !reduced && y < 900) {
    if (heroEcgEl) heroEcgEl.style.transform = `translate3d(0,${(y * .06).toFixed(1)}px,0)`;
    if (crossesEl) crossesEl.style.transform = `translate3d(0,${(-y * .04).toFixed(1)}px,0)`;
  }
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScrollFrame); }
}, { passive: true });
onScrollFrame();

if ("IntersectionObserver" in window && !reduced && !isTouchDevice) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
        setTimeout(() => { e.target.style.transitionDelay = ""; }, 1000);
      }
    });
  }, { threshold: .04, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach((n, i) => {
    n.style.transitionDelay = ((i % 4) * 80) + "ms";
    io.observe(n);
  });
  setTimeout(() => {
    $$(".reveal:not(.in)").forEach((n) => { n.classList.add("in"); });
  }, 5000);
} else {
  $$(".reveal").forEach((n) => { n.classList.add("in"); });
}

bindMagnetic(document);
getReleases().then(render);
