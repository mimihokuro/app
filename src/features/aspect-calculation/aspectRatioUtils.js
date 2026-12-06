export const ASPECT_OPTIONS = [
  { label: "黄金比（1 : 1.618）", value: "1", ratioW: 1, ratioH: 1.618 },
  { label: "黄金比（1.618 : 1）", value: "2", ratioW: 1.618, ratioH: 1 },
  { label: "白銀比（1 : 1.414）", value: "3", ratioW: 1, ratioH: 1.414 },
  { label: "白銀比（1.414 : 1）", value: "4", ratioW: 1.414, ratioH: 1 },
  { label: "16 : 9", value: "5", ratioW: 16, ratioH: 9 },
  { label: "9 : 16", value: "6", ratioW: 9, ratioH: 16 },
  { label: "4 : 3", value: "7", ratioW: 4, ratioH: 3 },
  { label: "3 : 4", value: "8", ratioW: 3, ratioH: 4 },
  { label: "任意の比率", value: "9" },
];

/**
 * 最大公約数（GCD）を求める
 */
export function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

/**
 * 数値が小数の場合のみ小数点第4位までに丸めて整形する
 */
export function formatDimension(value) {
  return value % 1 !== 0 ? parseFloat(value.toFixed(4)) : value;
}

/**
 * 選択された比率オプションまたは任意比率から (ratioW, ratioH) を取得する
 */
export function resolveAspectRatio(selectedOption, customWidthRatio, customHeightRatio) {
  if (selectedOption === "9") {
    if (customWidthRatio <= 0 || customHeightRatio <= 0) {
      return null;
    }
    return { ratioW: customWidthRatio, ratioH: customHeightRatio };
  }
  const option = ASPECT_OPTIONS.find((opt) => opt.value === selectedOption);
  if (!option || option.ratioW == null || option.ratioH == null) {
    return null;
  }
  return { ratioW: option.ratioW, ratioH: option.ratioH };
}
