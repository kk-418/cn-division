/**
 * 城市短码：普通地级市 4 位（6501），省直辖县级市 6 位（659001）。
 *
 * 石河子等 *90 节点若截成 4 位会全部撞成 6590。
 *
 * @param {string|number} code
 * @returns {string}
 */
export function toCityShortCode(code) {
  const value = String(code || '');
  if (value.length >= 6 && value.substring(2, 4) === '90') {
    return value.substring(0, 6);
  }
  return value.substring(0, 4);
}
