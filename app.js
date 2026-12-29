'use strict';

// 离线副本与 releases.json 同步。通过站点访问时优先读取 JSON。
const fallback = {
  "_hostNote": "发布时将各平台的 downloadUrl 填为 GitHub Releases、R2 或 dl.ningye.win 的真实 HTTPS 文件直链。留空时显示「下载链接待挂载」。如需直接预览同步更新，请将本文件内容同步到 app.js 的 fallback。跨域托管请配置附件下载响应头，允许跨域 HEAD 请求可启用失效链接提示。",
  "latest": "2.1.7",
  "channel": "stable",
  "platforms": {
    "win32-x64": {
      "name": "Windows x64",
      "file": "wow-voice-win-x64-setup-2.1.7.exe",
      "requirements": "Windows 10 / 11 · x64 一键安装版（免管理员 · 秒开）",
      "bytes": 112974782,
      "sha256": "97dac113a444b092a2b00ae382fef0e4c812c721246b37000a3888759f9a1de3",
      "downloadUrl": "https://nyx-594a.obs.cn-north-4.myhuaweicloud.com/releases/v2.1.7/wow-voice-win-x64-setup-2.1.7.exe"
    },
    "darwin-arm64": {
      "name": "macOS Apple Silicon",
      "file": "wow-voice-2.1.7-arm64.dmg",
      "requirements": "macOS 12+ · Apple Silicon",
      "bytes": 140493349,
      "sha256": "619f891aff1fd14365126ba508b97153561ec80b7851f17117554e41782a3ae1",
      "downloadUrl": "https://nyx-594a.obs.cn-north-4.myhuaweicloud.com/releases/v2.1.7/wow-voice-2.1.7-arm64.dmg"
    },
    "android-apk": {
      "name": "Android APK",
      "file": "wow-voice-android-2.1.6.apk",
      "requirements": "Android 10+ · 手机与平板通用（正式签名版）",
      "bytes": 20382825,
      "sha256": "fc1380a698cf79cac44024922d893cde256a127fa6b3d0cebd587553f05d6da4",
      "downloadUrl": "https://github.com/Oldning418/wow-voice-releases/releases/download/v2.1.6/wow-voice-android-2.1.6.apk"
    }
  },
  "releases": [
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

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const PLATFORM_ORDER = ['win32-x64', 'darwin-arm64', 'android-apk'];
const preferred = /Android/i.test(navigator.userAgent)
  ? 'android-apk'
  : /Macintosh/i.test(navigator.userAgent)
    ? 'darwin-arm64'
    : 'win32-x64';
function platformIcon(os) {
  return os === 'win32-x64' ? 'windows' : os === 'darwin-arm64' ? 'apple' : 'android';
}

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label !== undefined) node.textContent = label;
  return node;
}

function icon(id) {
  const svg = $('.notice svg').cloneNode(true);
  svg.firstElementChild.setAttribute('href', '#' + id);
  return svg;
}

let toastTimeout;
function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 3200);
}

async function copyText(node, label) {
  try {
    await navigator.clipboard.writeText(node.textContent);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try {
      if (!document.execCommand('copy')) throw new Error();
      selection.removeAllRanges();
    } catch {
      notify('已选中文字，请使用系统复制功能');
      return;
    }
  }
  notify(label + '已复制');
}

function directUrl(value) {
  if (typeof value !== 'string' || value.length > 2048 ||
      !/^https:\/\/[^/\\\s@?#]+(?:[/?#]|$)/i.test(value) ||
      /[\\\x00-\x20\x7f\u202a-\u202e\u2066-\u2069]|%(?:0a|0d|00)/i.test(value)) return '';
  try {
    const url = new URL(value);
    return url.username || url.password ? '' : url.href;
  } catch {
    return '';
  }
}

// 仅在点击时探测。部分跨域文件托管不允许 HEAD，此时保留浏览器原生下载。
async function checkDownload(event) {
  const link = event.currentTarget;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.hasAttribute('aria-busy')) return;
  link.setAttribute('aria-busy', 'true');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  let response;
  try {
    response = await fetch(link.href, {
      method: 'HEAD', credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
    });
  } catch {
    // CORS 限制或超时无法判断文件状态。
  } finally {
    clearTimeout(timer);
    link.removeAttribute('aria-busy');
  }
  if (response && [404, 410].includes(response.status)) {
    notify('暂时找不到该安装包，请稍后重试或联系会长');
    return;
  }
  link.cloneNode(true).click();
}

function downloadButton(pkg, os, hero) {
  const url = directUrl(pkg.downloadUrl);
  const action = element(url ? 'a' : 'button', 'action');
  if (os === preferred) action.classList.add('preferred');
  const label = url ? '下载安装包' : '下载链接待挂载';
  if (hero) {
    const words = element('span');
    words.append(element('strong', '', pkg.name.split(' ')[0]), element('small', '', label));
    action.append(icon(platformIcon(os)), words, icon('get'));
  } else {
    action.append(icon('get'), element('span', '', label));
  }
  action.setAttribute('aria-label', pkg.name + ' ' + label);
  if (url) {
    action.href = url;
    action.download = pkg.file;
    action.rel = 'noreferrer noopener';
    action.addEventListener('click', checkDownload);
  } else {
    action.addEventListener('click', () => notify('管理员挂载 R2 或 GitHub Releases 下载链接后立即启用'));
  }
  return action;
}

function packageCard(pkg, os) {
  const card = element('article', 'glass package');
  const head = element('div', 'package-head');
  const title = element('div');
  title.append(element('h3', '', pkg.name), element('p', '', pkg.requirements));
  const size = element('div', 'size', (pkg.bytes / 1048576).toFixed(1) + ' MB');
  size.append(element('p', '', pkg.bytes.toLocaleString('en-US') + ' 字节'));
  head.append(icon(platformIcon(os)), title, size);
  const hashHead = element('div', 'hash-head', 'SHA-256');
  const hash = element('code', 'hash', pkg.sha256);
  const copy = element('button', 'copy', '复制校验值');
  copy.prepend(icon('copy'));
  copy.addEventListener('click', () => copyText(hash, '校验值'));
  hashHead.append(copy);
  card.append(head, element('p', 'filename', pkg.file), downloadButton(pkg, os, false));
  if (os === 'darwin-arm64') {
    const tip = element('p', 'pkg-tip');
    tip.append('拖进「应用程序」后首次若提示已损坏，前往下方 ');
    const guideLink = element('a', '', '安装指引 → macOS');
    guideLink.href = '#guide';
    guideLink.addEventListener('click', () => {
      const macBtn = $('#system button[data-os="darwin-arm64"]');
      if (macBtn) macBtn.click();
    });
    tip.append(guideLink, ' 一键复制 xattr 命令执行一次即可永久正常打开。');
    card.append(tip);
  } else if (os === 'android-apk') {
    const tip = element('p', 'pkg-tip');
    tip.append('下载完成后在手机/平板「文件管理 → 下载」中点击安装即可，覆盖升级保留原登录状态。');
    card.append(tip);
  }
  card.append(hashHead, hash);
  return card;
}

function renderChanges(data, filter) {
  const timeline = $('#timeline');
  const entries = [];
  for (const release of data.releases) {
    const changes = release.changes.filter(([tag]) => tag !== '安全' && (filter === '全部' || tag === filter));
    if (!changes.length) continue;
    const latest = release.version === data.latest;
    const item = element('details', 'entry');
    item.open = latest || filter !== '全部';
    const head = element('summary');
    head.append(element('strong', '', 'v' + release.version));
    if (latest) head.append(element('span', 'badge', '最新'));
    const arrow = icon('chevron');
    arrow.classList.add('arrow');
    head.append(element('time', '', release.date), arrow);
    const list = element('ul');
    for (const [tag, text] of changes) {
      const line = element('li');
      const badge = element('span', 'badge', tag);
      badge.dataset.type = tag;
      line.append(badge, element('span', '', text));
      list.append(line);
    }
    item.append(head, list);
    entries.push(item);
  }
  timeline.replaceChildren(...(entries.length ? entries : [element('p', '', '暂无对应更新')]));
}

function switchGroup(selector, initial, render) {
  const buttons = [...$$(selector + ' button')];
  function choose(value) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String((button.dataset.os || button.textContent) === value));
    }
    render(value);
  }
  for (const button of buttons) {
    button.addEventListener('click', () => choose(button.dataset.os || button.textContent));
  }
  choose(initial);
}

function showVerifier() {
  if (location.hash === '#verify') $('#verify').open = true;
}

function render(data) {
  const current = data.releases.find(item => item.version === data.latest);
  $$('[data-version]').forEach(node => { node.textContent = 'v' + data.latest; });
  $$('.release time, footer time').forEach(node => { node.textContent = current.date; });
  $('#channel').textContent = data.channel === 'stable' ? '稳定版' : data.channel;
  for (const os of PLATFORM_ORDER) {
    const pkg = data.platforms[os];
    if (!pkg) continue;
    $('#actions').append(downloadButton(pkg, os, true));
    $('#packages').append(packageCard(pkg, os));
  }
  switchGroup('#shell', preferred, os => {
    const pkg = data.platforms[os];
    if (!pkg) return;
    const command = os === 'darwin-arm64'
      ? 'shasum -a 256 '
      : os === 'android-apk'
        ? 'sha256sum '
        : 'Get-FileHash -Algorithm SHA256 -LiteralPath ';
    $('#verify code').textContent = command + "'" + pkg.file + "'";
  });
  switchGroup('#system', preferred, os => {
    $$('.steps ol').forEach(list => { list.hidden = list.id !== os; });
    $('.shortcuts').hidden = os === 'android-apk';
    $('.shortcuts').classList.toggle('mac', os === 'darwin-arm64');
  });
  $$('.command button').forEach(button => {
    button.addEventListener('click', () => copyText(button.previousElementSibling, '命令'));
  });
  switchGroup('#filters', '全部', filter => renderChanges(data, filter));
  $('nav a[href="#verify"]').addEventListener('click', () => { $('#verify').open = true; });
  window.addEventListener('hashchange', showVerifier);
  showVerifier();
  const target = [...$$('nav a')].find(link => link.hash === location.hash);
  if (target) $(target.hash).scrollIntoView({ behavior: 'instant' });
}

async function getReleases() {
  if (location.protocol === 'file:') return fallback;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch('./releases.json', { cache: 'no-cache', signal: controller.signal });
    if (!response.ok) return fallback;
    const data = await response.json();
    if (data.releases.some(entry => entry.version === data.latest) &&
        data.releases.every(entry => Array.isArray(entry.changes) && entry.changes.every(Array.isArray)) &&
        Object.keys(fallback.platforms).every(key => {
          const p = data.platforms?.[key];
          const ext = key === 'win32-x64' ? '\\.exe' : key === 'darwin-arm64' ? '\\.dmg' : '\\.apk';
          return p && typeof p.name === 'string' && typeof p.file === 'string'
            && new RegExp(`^[A-Za-z0-9._-]{1,120}${ext}$`).test(p.file)
            && Number.isSafeInteger(p.bytes) && p.bytes > 0
            && /^[a-f0-9]{64}$/i.test(p.sha256);
        })) {
      return data;
    }
  } catch {
    // 离线、超时或清单格式异常时使用随站发布的完整副本。
  } finally {
    clearTimeout(timeout);
  }
  return fallback;
}

function updateBar() {
  $('.bar').classList.toggle('scrolled', window.scrollY > 12);
}
window.addEventListener('scroll', updateBar, { passive: true });
updateBar();
getReleases().then(data => {
  render(data);
  drawSky();
});

// 在本地按可视宽度绘制一次星空与极光，缓动只移动整层画布。
function drawSky() {
  const canvas = $('.sky canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2, 3200 / w);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  ctx.globalCompositeOperation = 'lighter';
  let seed = 127;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const mobile = matchMedia('(max-width: 760px)').matches;
  const demo = $('.overlay-demo');
  const center = demo.getBoundingClientRect().top - canvas.parentElement.getBoundingClientRect().top
    + demo.clientHeight * .51;
  const span = demo.clientWidth;
  const left = demo.getBoundingClientRect().left;
  const at = f => left + f * span;

  function star(x, y, r, alpha, color) {
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r < 1.15) return;
    const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 8);
    halo.addColorStop(0, color);
    halo.addColorStop(1, 'transparent');
    ctx.globalAlpha *= .35;
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 8, y - r * 8, r * 16, r * 16);
    ctx.fillStyle = color;
    ctx.fillRect(x - .4, y - r * 4, .8, r * 8);
    ctx.fillRect(x - r * 3, y - .4, r * 6, .8);
  }
  for (let i = 0; i < w * h / 910; i++) {
    const x = random() * w;
    const y = random() * h;
    const quiet = mobile ? y < center - span * .4 : x < left && y < center + span * .43;
    star(x, y, .22 + Math.pow(random(), 6) * 1.24, (.16 + random() * .68) * (quiet ? .44 : .82), random() < .35 ? '#fde68a' : '#ffd1e3');
  }

  // 用低分辨率的连续亮度场绘制柔光，避免低透明度笔触累加产生网纹（绯红 -> 玫瑰金 -> 暮紫）。
  const glow = document.createElement('canvas');
  glow.width = Math.ceil(w / 2);
  glow.height = Math.ceil(h / 2);
  const brush = glow.getContext('2d');
  const pixels = brush.createImageData(glow.width, glow.height);
  const mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
  const beam = (dist, radius) => 1 / (1 + (dist / radius) ** 2);
  for (let x = 0; x < glow.width; x++) {
    const f = (x * 2 - left) / span;
    const fade = mobile ? .82 : mix(.14, .92, (f + .38) * 1.7);
    const goldBand = (f - .16) * 2.4;
    const violetBand = (f - .58) * 2.2;
    const red = mix(mix(242, 250, goldBand), 192, violetBand);
    const green = mix(mix(54, 136, goldBand), 98, violetBand);
    const blue = mix(mix(108, 128, goldBand), 240, violetBand);
    const main = .18 - .48 * f + .083 * Math.sin(f * 6.8 + 2.1);
    const split = .1 * Math.sin(f * 5.6 + .5);
    for (let y = 0; y < glow.height; y++) {
      const d = (y * 2 - center) / span - main;
      const light = fade * (.2 * beam(d, .23) + .17 * beam(d, .06) +
        .19 * beam(d + split, .033) + .14 * beam(d - split * .72, .016) +
        .25 * beam(d, .008) + .15 * beam(d - .065 + split, .11));
      const i = (y * glow.width + x) * 4;
      pixels.data[i] = red * light;
      pixels.data[i + 1] = green * light;
      pixels.data[i + 2] = blue * light;
      pixels.data[i + 3] = 255;
    }
  }
  brush.putImageData(pixels, 0, 0);
  ctx.globalAlpha = 1;
  ctx.drawImage(glow, 0, 0, w, h);
  const spectrum = ctx.createLinearGradient(at(-.5), 0, at(1.2), 0);
  spectrum.addColorStop(0, 'transparent');
  spectrum.addColorStop(.3, '#ff3366');
  spectrum.addColorStop(.62, '#fb923c');
  spectrum.addColorStop(1, '#c084fc');
  ctx.strokeStyle = spectrum;
  for (let i = 0; i < 48; i++) {
    const offset = (random() - .5) * .22;
    const fan = (random() - .5) * .35;
    ctx.beginPath();
    ctx.moveTo(at(-.5), center + span * (.51 + offset));
    ctx.bezierCurveTo(at(.28), center + span * (.47 + fan),
      at(.12), center + span * (-.09 + offset), at(.67), center + span * (-.12 + offset));
    ctx.bezierCurveTo(at(.93), center + span * (-.14 + offset),
      at(1.12), center + span * (-.36 + fan), at(1.65), center + span * (-.73 + fan));
    ctx.lineWidth = random() + .25;
    ctx.globalAlpha = .04 + random() * .16;
    ctx.stroke();
  }
  for (let i = 0; i < span * 1.65; i++) {
    const f = random() * 1.55 - .36;
    const scatter = (random() - .5) * random() * .47;
    const y = center + span * (.18 - .48 * f + Math.sin(f * 6.8 + 2.1) * .083 + scatter);
    star(at(f), y, .2 + random() ** 4 * 1.2, .2 + random() * .65, random() < .28 ? '#fde68a' : '#ff9ebb');
  }
}
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(drawSky, 140);
});
