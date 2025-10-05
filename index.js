/**
 * cn-division - 中国行政区划数据 2025版
 * 基于民政部2025年1月最新数据
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 获取当前文件目录
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 同步读取JSON数据
function readJsonSync(filePath) {
  const fullPath = path.join(__dirname, filePath);
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

// 导出数据
export const provinces = readJsonSync('./dist/code/provinces.json');
export const cities = readJsonSync('./dist/code/cities.json');
export const counties = readJsonSync('./dist/code/counties.json');
export const pcaCode = readJsonSync('./dist/code/pca.json');
export const pcCode = readJsonSync('./dist/code/pc.json');
export const provincesNoCode = readJsonSync('./dist/no-code/provinces.json');
export const citiesNoCode = readJsonSync('./dist/no-code/cities.json');
export const countiesNoCode = readJsonSync('./dist/no-code/counties.json');
export const pca = readJsonSync('./dist/no-code/pca.json');
export const pc = readJsonSync('./dist/no-code/pc.json');

// 工具函数导出
export * from './lib/utils.js';

/**
 * 获取antd Cascader格式数据（同步版本）
 * 直接使用已导入的pca数据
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
 * 异步获取antd Cascader格式数据
 * 用于减小初始包体积
 */
export async function getAntdCascaderDataAsync() {
  // 使用同步读取替代异步import
  return getAntdCascaderData();
}

/**
 * 获取带编码的antd Cascader格式数据
 * value包含行政区划代码，label显示名称
 */
export async function getAntdCascaderDataWithCode() {
  return pcaCode.map(province => ({
    label: province.n,
    value: province.c,
    code: province.c + '0000',
    children: province.ch.map(city => ({
      label: city.n,
      value: city.c,
      code: city.c + '00',
      children: city.ch.map(county => ({
        label: county.n,
        value: county.c,
        code: county.c
      }))
    }))
  }));
}

/**
 * 获取省市二级Cascader数据
 */
export async function getAntdCascaderPC() {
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
 * 同步获取Cascader数据
 * 直接使用已导入的pca数据，与getAntdCascaderData相同
 */
export function getCascaderDataSync() {
  return getAntdCascaderData();
}

// 默认导出（主要API）
export default {
  // 数据
  provinces,
  cities,
  counties,
  provincesNoCode,
  citiesNoCode,
  countiesNoCode,
  pca,
  pc,
  pcaCode,
  pcCode,

  // 函数
  getAntdCascaderData: getAntdCascaderDataAsync, // 默认使用异步版本
  getAntdCascaderDataAsync,
  getAntdCascaderDataWithCode,
  getAntdCascaderPC,
  getCascaderDataSync,

  // 工具函数会通过 export * 自动包含
};