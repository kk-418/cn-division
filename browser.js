/**
 * cn-division浏览器版本
 * 直接导入JSON数据，避免使用Node.js的fs模块
 */

import pca from './dist/no-code/pca.json';
import pc from './dist/no-code/pc.json';
import provinces from './dist/no-code/provinces.json';
import cities from './dist/no-code/cities.json';
import counties from './dist/no-code/counties.json';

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

// 导出数据
export { pca, pc, provinces, cities, counties };

// 默认导出
export default {
  pca,
  pc,
  provinces,
  cities,
  counties,
  getAntdCascaderData,
  getAntdCascaderPC
};