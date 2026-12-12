/**
 * 設定ページの文言(日本語と英語)
 * 文言は t("キー") で取り出す。{名前} の部分は、第2引数の値に置き換わる
 */

import { createSignal } from "solid-js";

/** autoは、ブラウザの言語などから決める */
export const LANGUAGES = ["auto", "ja", "en"] as const;
export type LanguageSetting = (typeof LANGUAGES)[number];
type Language = Exclude<LanguageSetting, "auto">;

const ja = {
	appearance: "見た目",
	theme: "テーマ",
	language: "言語",
	languageAuto: "自動",
	behavior: "動作",
	linkTarget: "リンクの開き方",
	linkSelf: "同じページで開く",
	linkBlank: "新しいページで開く",
	showOpenAll: "グループタイトルを押して全て開く",

	name: "名前",
	cancel: "キャンセル",
	noFolder: "先にフォルダーを追加してください",
	failed: "失敗しました: {error}",

	backup: "バックアップ",
	export: "書き出し",
	copyJson: "クリップボードにjsonをコピー",
	import: "読み込み",
	pasteJson: "ここにjsonを貼り付け",
	replaceMessage: "今のブックマークと設定を、読み込む内容で置き換えます。元に戻せません。",
	replace: "置き換える",
	copied: "コピーしました",
	copyFailed: "コピーに失敗しました: {error}",
	importFailed: "読み込みに失敗しました: {error}",
	cannotImport: "読み込めません: {error}",

	invalidBookmark: "ブックマークの形式が正しくありません",
	invalidUrl: "URLが正しくありません: {url}",
	invalidFolder: "フォルダーの形式が正しくありません",
	invalidColumn: "列の形式が正しくありません",
	invalidJson: "JSONとして読み込めません",
	notBackup: "バックアップの形式ではありません",
	unsupportedVersion: "対応していない形式です(version: {version})",

	editorTitle: "ブックマークの編集",
	addFolder: "フォルダーを追加",
	addBookmark: "ブックマークを追加",
	undo: "戻る",
	add: "追加",
	save: "保存",
	column: "列",
	columnNumber: "{column}列目",
	columnFolder: "{column}列目 / {name}",
	folder: "フォルダー",
	editFolder: "フォルダーを編集",
	editFolderName: "フォルダー名を編集",
	deleteFolder: "フォルダーを削除",
	editBookmark: "ブックマークを編集",
	deleteBookmark: "ブックマークを削除",
	showInNewtab: "newtabに表示する",
	hideInNewtab: "newtabで非表示にする",
} as const;

type MessageKey = keyof typeof ja;

const en: Record<MessageKey, string> = {
	appearance: "Appearance",
	theme: "Theme",
	language: "Language",
	languageAuto: "Auto",
	behavior: "Behavior",
	linkTarget: "Open links",
	linkSelf: "In the same tab",
	linkBlank: "In a new tab",
	showOpenAll: "Click a group title to open all",

	name: "Name",
	cancel: "Cancel",
	noFolder: "Add a folder first",
	failed: "Failed: {error}",

	backup: "Backup",
	export: "Export",
	copyJson: "Copy JSON to clipboard",
	import: "Import",
	pasteJson: "Paste JSON here",
	replaceMessage: "This replaces your current bookmarks and settings with the imported data. It cannot be undone.",
	replace: "Replace",
	copied: "Copied",
	copyFailed: "Failed to copy: {error}",
	importFailed: "Failed to import: {error}",
	cannotImport: "Cannot import: {error}",

	invalidBookmark: "Invalid bookmark format",
	invalidUrl: "Invalid URL: {url}",
	invalidFolder: "Invalid folder format",
	invalidColumn: "Invalid column format",
	invalidJson: "Not valid JSON",
	notBackup: "Not a backup file",
	unsupportedVersion: "Unsupported format (version: {version})",

	editorTitle: "Edit bookmarks",
	addFolder: "Add folder",
	addBookmark: "Add bookmark",
	undo: "Undo",
	add: "Add",
	save: "Save",
	column: "Column",
	columnNumber: "Column {column}",
	columnFolder: "Column {column} / {name}",
	folder: "Folder",
	editFolder: "Edit folder",
	editFolderName: "Edit folder name",
	deleteFolder: "Delete folder",
	editBookmark: "Edit bookmark",
	deleteBookmark: "Delete bookmark",
	showInNewtab: "Show in newtab",
	hideInNewtab: "Hide from newtab",
};

const MESSAGES: Record<Language, Record<MessageKey, string>> = { ja, en };

/** 日本にいそうか(ブラウザの言語が日本語、またはタイムゾーンが日本) */
function seemsToBeInJapan(): boolean {
	if (navigator.language.startsWith("ja")) return true;

	const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
	return timeZone === "Asia/Tokyo";
}

/** 設定の言語から、実際に使う言語を決める */
export function resolveLanguage(setting: LanguageSetting): Language {
	if (setting !== "auto") return setting;
	return seemsToBeInJapan() ? "ja" : "en";
}

const [language, setLanguage] = createSignal<Language>("ja");

/** 使う言語を切り替える(t()を使っている表示も、切り替わる) */
export function useLanguage(setting: LanguageSetting): void {
	setLanguage(resolveLanguage(setting));
}

/** 今の言語の文言 */
export function t(key: MessageKey, values: Record<string, string> = {}): string {
	let text = MESSAGES[language()][key];
	for (const [name, value] of Object.entries(values)) {
		text = text.replaceAll(`{${name}}`, value);
	}
	return text;
}

/** 言語の設定の表示名、日本語とEnglishは、どの言語で表示していても同じ */
export function languageLabel(setting: LanguageSetting): string {
	if (setting === "ja") return "日本語";
	if (setting === "en") return "English";
	return t("languageAuto");
}
