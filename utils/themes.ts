/**
 * プリセットのテーマの色
 * base=背景、accent=文字や線、hover=ホバーしたときの背景、iconBase=faviconの下地
 */

export interface Colors {
	base: string;
	accent: string;
	hover: string;
	iconBase: string;
}

function colors(base: string, accent: string, hover: string, iconBase: string): Colors {
	return { base, accent, hover, iconBase };
}

export const PRESET_COLORS = {
	// 最初からあるテーマ
	light: colors("#ffffff", "#2b2a33", "#f0f0f4", "#ffffff"),
	dark: colors("#2b2a33", "#d9d9e4", "#42414d", "#666680"),

	// ダーク
	midnight: colors("#0f1424", "#cfd8f0", "#1d2540", "#4a5578"),
	nord: colors("#2e3440", "#d8dee9", "#3b4252", "#5e6b85"),
	dracula: colors("#282a36", "#f8f8f2", "#44475a", "#6272a4"),
	"solarized-dark": colors("#002b36", "#93a1a1", "#073642", "#586e75"),
	"gruvbox-dark": colors("#282828", "#ebdbb2", "#3c3836", "#7c6f64"),
	"tokyo-night": colors("#1a1b26", "#c0caf5", "#292e42", "#565f89"),
	monokai: colors("#272822", "#f8f8f2", "#3e3d32", "#75715e"),
	"one-dark": colors("#282c34", "#abb2bf", "#3a3f4b", "#5c6370"),
	ocean: colors("#0b2a3a", "#d4eaf2", "#134158", "#3d7a94"),
	"forest-night": colors("#16231c", "#cfe3d3", "#21352a", "#4f7a5e"),
	mocha: colors("#2a211c", "#e8d9c8", "#3b2f27", "#7a6455"),
	amoled: colors("#000000", "#e6e6e6", "#1a1a1a", "#444444"),

	// ライト
	paper: colors("#f7f5ef", "#33312c", "#ebe8dd", "#ffffff"),
	"solarized-light": colors("#fdf6e3", "#586e75", "#eee8d5", "#ffffff"),
	"gruvbox-light": colors("#fbf1c7", "#3c3836", "#ebdbb2", "#fffbe6"),
	sakura: colors("#fff5f7", "#5a3a44", "#ffe3ea", "#ffffff"),
	mint: colors("#f0fbf6", "#1f4a38", "#d9f3e6", "#ffffff"),
	sky: colors("#eef7ff", "#1d3d5c", "#d6ebfc", "#ffffff"),
	lavender: colors("#f5f1fc", "#3d3257", "#e6ddf7", "#ffffff"),
	cream: colors("#fffbea", "#4a4128", "#fff1b8", "#ffffff"),
	sand: colors("#efe6d6", "#473e2e", "#e1d5bd", "#faf6ec"),
	snow: colors("#fafcfd", "#2c3a44", "#e8eff3", "#ffffff"),
	latte: colors("#f3ebe3", "#4b3a2f", "#e6d8ca", "#fbf7f2"),
	"github-light": colors("#ffffff", "#1f2328", "#eaeef2", "#f6f8fa"),

	// その他
	sepia: colors("#f4ecd8", "#5b4636", "#e8dcc0", "#fbf5e6"),
	terminal: colors("#000000", "#33ff66", "#0d2614", "#1a6633"),
	amber: colors("#1a1100", "#ffb000", "#2e1f00", "#8a5f00"),
	cyberpunk: colors("#0d0221", "#00f0ff", "#26054d", "#ff2a6d"),
	synthwave: colors("#241b2f", "#ff7edb", "#34294f", "#72f1b8"),
	sunset: colors("#2d1b2e", "#ffd6a5", "#4a2c40", "#ff7b54"),
	candy: colors("#ffe8f5", "#6b2a5a", "#ffc9e8", "#ffffff"),
	coffee: colors("#3b2a20", "#f2e3d0", "#54392b", "#a67c52"),
	"high-contrast": colors("#000000", "#ffffff", "#333333", "#808080"),
	blueprint: colors("#12427a", "#e8f1ff", "#1b5aa0", "#6fa3dd"),
	grape: colors("#2a1740", "#e9d9ff", "#3f2461", "#8d62c9"),
	matcha: colors("#e4ecd2", "#2f3d1c", "#d3deb8", "#f5f9ea"),
	"rose-gold": colors("#3a2a2e", "#f4d3cf", "#52393e", "#c98f8a"),
	ice: colors("#e6f4f8", "#0f3a4a", "#cde9f1", "#ffffff"),
	vaporwave: colors("#2b1055", "#ffd1ff", "#4a1d86", "#01cdfe"),
	newspaper: colors("#e9e9e4", "#111111", "#d6d6cf", "#fafaf7"),
} as const satisfies Record<string, Colors>;

export type PresetTheme = keyof typeof PRESET_COLORS;
