/**
 * cn-division浏览器版本
 * 直接导入JSON数据，避免使用Node.js的fs模块
 */

import pca from './dist/no-code/pca.json';
import pc from './dist/no-code/pc.json';
import provinces from './dist/no-code/provinces.json';
import cities from './dist/no-code/cities.json';
import counties from './dist/no-code/counties.json';

// 带编码数据
import pcaCode from './dist/code/pca.json';
import provincesCode from './dist/code/provinces.json';
import citiesCode from './dist/code/cities.json';
import countiesCode from './dist/code/counties.json';

/**
 * 获取antd Cascader格式数据（同步版本）
 */
export function getAntdCascaderData() {
  return Object.entries(pca).map(([province, cities]) => ({
    label: province,
    value: province,
    children: Object.entries(cities).map(([city, counties]) => ({
      label: city,
      value: city,
      children: counties.map(county => ({
        label: county,
        value: county
      }))
    }))
  }));
}

/**
 * 获取省市二级Cascader数据
 */
export function getAntdCascaderPC() {
  return Object.entries(pc).map(([province, cities]) => ({
    label: province,
    value: province,
    children: Object.keys(cities).map(city => ({
      label: city,
      value: city
    }))
  }));
}

/**
 * 获取带编码的antd Cascader格式数据
 * @returns {CascaderOptionWithCode[]}
 */
export function getAntdCascaderDataWithCode() {
  return pcaCode.map(province => ({
    label: province.n,
    value: String(province.c),
    code: String(province.c),
    children: province.ch?.map(city => ({
      label: city.n,
      value: String(city.c),
      code: String(city.c),
      children: city.ch?.map(county => ({
        label: county.n,
        value: String(county.c),
        code: String(county.c)
      }))
    }))
  }));
}

/**
 * 根据编码获取名称
 * @param {string} code - 行政区划编码
 * @returns {string | undefined}
 */
export function getNameByCode(code) {
  if (!code) return undefined;
  const codeStr = String(code);

  // 查找省份 (2位编码)
  const province = provincesCode.find(p => String(p.c) === codeStr);
  if (province) return province.n;

  // 查找城市 (4位编码)
  const city = citiesCode.find(c => String(c.c) === codeStr);
  if (city) return city.n;

  // 查找区县 (6位编码)
  const county = countiesCode.find(c => String(c.c) === codeStr);
  if (county) return county.n;

  return undefined;
}

// 导出数据
export { pca, pc, provinces, cities, counties };
// 导出带编码数据
export { pcaCode, provincesCode, citiesCode, countiesCode };

// 默认导出
export default {
  pca,
  pc,
  provinces,
  cities,
  counties,
  pcaCode,
  provincesCode,
  citiesCode,
  countiesCode,
  getAntdCascaderData,
  getAntdCascaderPC,
  getAntdCascaderDataWithCode,
  getNameByCode
};