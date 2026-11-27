function printBits(label: string, value: number): void {
  // 符号なし32ビット表現（>>> 0）にして2進数文字列に変換
  const unsigned = value >>> 0;
  const bin32 = unsigned.toString(2).padStart(32, "0");
  // 見やすいように8ビットごとに区切る
  const grouped = bin32.match(/.{1,8}/g)?.join(" ") ?? bin32;
  console.log(`${label}: 10進=${value} (符号なし=${unsigned}) | 2進=${grouped}`);
}

const positive = 20;   // 00000000 00000000 00000000 00010100
const negative = -20;  // 11111111 11111111 11111111 11101100 (2の補数)

console.log("=== 初期値 ===");
printBits("positive", positive);
printBits("negative", negative);

console.log("\n=== 算術右シフト (>>) ：符号ビット（最上位ビット）を複製して埋める ===");
printBits("negative >> 1", negative >> 1);
printBits("negative >> 2", negative >> 2);
printBits("positive >> 2", positive >> 2);

console.log("\n=== 論理右シフト (>>>) ：左端を 0 で埋める（結果は符号なし扱い） ===");
printBits("negative >>> 1", negative >>> 1);
printBits("negative >>> 2", negative >>> 2);
printBits("positive >>> 2", positive >>> 2);

console.log("\n=== 左シフト (<<) ：右端を 0 で埋める（論理・算術共通） ===");
printBits("positive << 1", positive << 1);
printBits("negative << 1", negative << 1);
