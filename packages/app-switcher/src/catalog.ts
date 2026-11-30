/**
 * The apps one account signs in to, in the order the switcher lists them.
 * Static on purpose: the IdP has no public catalog API, and the strict CSP
 * of Chat and Scribe blocks requests to it. Every app lives under the same
 * root domain, given by the caller. Entries come in two groups, Tools and
 * Learning, each under its own heading. Tiểu Đệ and Hành Trình are listed
 * but do not show the switcher themselves.
 * Knowledge Base (`kb`) is a main app: it can pass itself as `current`
 * once it shows the switcher; the Learning heading then has no app under
 * it and is left out.
 */

/** Locales the labels are written in. */
export const APP_SWITCHER_LOCALES = ["en", "vi", "zh-CN"] as const;
export type AppSwitcherLocale = (typeof APP_SWITCHER_LOCALES)[number];

/** Apps that show the switcher (the value of `current`). */
export const APP_SWITCHER_APP_IDS = [
	"chat",
	"kb",
	"scribe",
	"localman",
	"tunelo",
] as const;
export type AppSwitcherAppId = (typeof APP_SWITCHER_APP_IDS)[number];

/** Every entry of the list: the apps by group, then the account page. */
export type AppSwitcherEntryId =
	| AppSwitcherAppId
	| "tieude"
	| "hanhtrinh"
	| "account";

/** The kinds of app, in the order the switcher lists them. */
export const APP_SWITCHER_GROUPS = ["tools", "learn"] as const;
export type AppSwitcherGroup = (typeof APP_SWITCHER_GROUPS)[number];

export type LocalizedText = Readonly<Record<AppSwitcherLocale, string>>;

export interface AppSwitcherCatalogEntry {
	readonly id: AppSwitcherEntryId;
	/** Product name, or what the link does for the account page. */
	readonly label: LocalizedText;
	/** One short line under the label. */
	readonly description: LocalizedText;
	/** Host under the root domain, e.g. `chat.{domain}`. */
	readonly hostTemplate: string;
	/** Path on that host, starting with `/`. */
	readonly path: string;
	/** The group heading it is listed under; the account page has none. */
	readonly group?: AppSwitcherGroup;
}

function same(text: string): LocalizedText {
	return { en: text, vi: text, "zh-CN": text };
}

export const APP_SWITCHER_CATALOG: readonly AppSwitcherCatalogEntry[] = [
	{
		id: "chat",
		label: same("Chat"),
		description: {
			en: "Messaging, group chats and bots; your Telegram and Zalo chats in one place, and the AI on your own machine at hand.",
			vi: "Nhắn tin, nhóm chat và bot; gom chat Telegram, Zalo về một chỗ và điều khiển AI trên máy riêng của bạn.",
			"zh-CN":
				"聊天、群聊和机器人；把 Telegram、Zalo 聊天汇到一处，还能操控你自己电脑上的 AI。",
		},
		hostTemplate: "chat.{domain}",
		path: "/",
		group: "tools",
	},
	{
		id: "hanhtrinh",
		label: same("Hành Trình"),
		description: {
			en: "Your private career memory: jobs, income, skills and plans for the years ahead, kept up by your own AI over MCP.",
			vi: "Kho trí nhớ sự nghiệp riêng tư: công việc, thu nhập, kỹ năng và kế hoạch các năm tới, AI của bạn ghi giúp qua MCP.",
			"zh-CN":
				"私密的职业记忆库：工作、收入、技能和未来几年的计划，由你自己的 AI 通过 MCP 帮你记录。",
		},
		hostTemplate: "hanhtrinh.{domain}",
		path: "/",
		group: "tools",
	},
	{
		id: "tieude",
		label: same("Tiểu Đệ"),
		description: {
			en: "An AI guide that points you to the free app that fits, with easy guides.",
			vi: "Bot AI chỉ bạn app miễn phí hợp với việc cần làm, kèm cẩm nang dễ hiểu.",
			"zh-CN": "AI 向导：为你推荐合适的免费应用，并附上简明指南。",
		},
		hostTemplate: "tieude.{domain}",
		path: "/",
		group: "tools",
	},
	{
		id: "scribe",
		label: same("Scribe"),
		description: {
			en: "Record audio and get a Vietnamese transcript you can search and edit.",
			vi: "Ghi âm rồi chép lời tiếng Việt để tìm lại và chỉnh sửa.",
			"zh-CN": "录音并生成可搜索、可编辑的越南语文字稿。",
		},
		hostTemplate: "scribe.{domain}",
		path: "/",
		group: "tools",
	},
	{
		id: "localman",
		label: same("Localman"),
		description: {
			en: "Mock APIs and send test requests right in your browser.",
			vi: "Mock API và gửi thử request ngay trên trình duyệt.",
			"zh-CN": "在浏览器里模拟 API、发送测试请求。",
		},
		hostTemplate: "localman.{domain}",
		path: "/",
		group: "tools",
	},
	{
		id: "tunelo",
		label: same("Tunelo"),
		description: {
			en: "Put an app running on localhost on the internet with one command.",
			vi: "Đưa app đang chạy ở localhost ra internet bằng một lệnh.",
			"zh-CN": "一条命令把 localhost 上运行的应用发布到互联网。",
		},
		hostTemplate: "tunnel.{domain}",
		path: "/",
		group: "tools",
	},
	{
		id: "kb",
		label: same("Knowledge Base"),
		description: {
			en: "A bilingual English–Vietnamese library on infrastructure and software engineering: read without an account, write your own articles, ask AI with your own key.",
			vi: "Kho kiến thức song ngữ Anh – Việt về hạ tầng và kỹ thuật phần mềm: đọc không cần tài khoản, tự viết bài, hỏi AI bằng key riêng.",
			"zh-CN":
				"英越双语的基础设施与软件工程知识库：无需账号即可阅读，可自己写文章，用自己的密钥向 AI 提问。",
		},
		hostTemplate: "kb.{domain}",
		path: "/",
		group: "learn",
	},
	{
		id: "account",
		label: {
			en: "Manage your account",
			vi: "Quản lý tài khoản",
			"zh-CN": "管理你的账号",
		},
		description: {
			en: "Sign-in, devices and app access.",
			vi: "Đăng nhập, thiết bị và quyền của ứng dụng.",
			"zh-CN": "登录、设备和应用权限。",
		},
		hostTemplate: "auth.{domain}",
		path: "/account",
	},
];
