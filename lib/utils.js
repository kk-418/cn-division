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

// 读取数据
const provincesCode = readJsonSync('../dist/code/provinces.json');
const citiesCode = readJsonSync('../dist/code/cities.json');
const countiesCode = readJsonSync('../dist/code/counties.json');
const provincesNoCode = readJsonSync('../dist/no-code/provinces.json');
const citiesNoCode = readJsonSync('../dist/no-code/cities.json');
const countiesNoCode = readJsonSync('../dist/no-code/counties.json');

/**
 * 工具函数库
 */

// 常量导出
export const MUNICIPALITY_CODES = ['11', '12', '31', '50'];
export const VERSION = '2025.0.0';

/**
 * 根据省级代码获取省份信息
 */
export function getProvinceByCode(code) {
  if (!code) return undefined;

  // 处理不同长度的代码
  const provinceCode = code.substring(0, 2);
  return provincesCode.find(p => p.c === provinceCode);
}

/**
 * 根据市级代码获取城市信息
 */
export function getCityByCode(code) {
  if (!code) return undefined;

  const cityCode = code.substring(0, 4);
  return citiesCode.find(c => c.c === cityCode);
}

/**
 * 根据区县代码获取区县信息
 */
export function getCountyByCode(code) {
  if (!code) return undefined;

  return countiesCode.find(a => a.c === code);
}

/**
 * 根据行政区划代码获取名称
 */
export function getNameByCode(code) {
  if (!code) return undefined;

  // 根据代码长度判断级别
  const cleanCode = code.replace(/0+$/, ''); // 去掉末尾的0

  if (cleanCode.length <= 2) {
    // 省级
    const province = getProvinceByCode(code);
    return province?.n;
  } else if (cleanCode.length <= 4) {
    // 市级
    const city = getCityByCode(code);
    return city?.n;
  } else {
    // 区县级
    const county = getCountyByCode(code);
    return county?.n;
  }
}

/**
 * 简单的地址解析函数
 * 从地址字符串中提取省市区信息
 */
export function parseAddress(address) {
  if (!address || typeof address !== 'string') {
    return null;
  }

  const result = {
    province: undefined,
    city: undefined,
    county: undefined,
    rest: address
  };

  let remainingAddress = address.trim();

  // 1. 匹配省份
  for (const province of provincesNoCode) {
    if (remainingAddress.includes(province)) {
      result.province = province;
      remainingAddress = remainingAddress.replace(province, '');
      break;
    }
  }

  // 2. 匹配城市
  for (const city of citiesNoCode) {
    if (remainingAddress.includes(city)) {
      result.city = city;
      remainingAddress = remainingAddress.replace(city, '');
      break;
    }
  }

  // 3. 匹配区县
  for (const county of countiesNoCode) {
    if (remainingAddress.includes(county)) {
      result.county = county;
      remainingAddress = remainingAddress.replace(county, '');
      break;
    }
  }

  // 4. 剩余地址
  result.rest = remainingAddress.trim();

  // 如果没有匹配到任何信息，返回null
  if (!result.province && !result.city && !result.county) {
    return null;
  }

  return result;
}

/**
 * 检查是否为直辖市代码
 */
export function isMunicipalityCode(code) {
  if (!code) return false;
  const provinceCode = code.substring(0, 2);
  return MUNICIPALITY_CODES.includes(provinceCode);
}

/**
 * 获取省份下的所有城市
 */
export function getCitiesByProvince(provinceCode) {
  if (!provinceCode) return [];

  const targetProvinceCode = provinceCode.substring(0, 2);
  return citiesCode.filter(c => c.p === targetProvinceCode);
}

/**
 * 获取城市下的所有区县
 */
export function getCountiesByCity(cityCode) {
  if (!cityCode) return [];

  const targetCityCode = cityCode.substring(0, 4);
  return countiesCode.filter(a => a.cc === targetCityCode);
}

/**
 * 验证行政区划代码格式
 */
export function validateCode(code) {
  if (!code || typeof code !== 'string') {
    return false;
  }

  // 必须是6位数字
  if (!/^\d{6}$/.test(code)) {
    return false;
  }

  // 省级代码不能是00
  const provinceCode = code.substring(0, 2);
  if (provinceCode === '00') {
    return false;
  }

  return true;
}

/**
 * 格式化显示完整的行政区划路径
 */
export function formatFullPath(code) {
  if (!validateCode(code)) {
    return '';
  }

  const parts = [];

  const province = getProvinceByCode(code);
  if (province) {
    parts.push(province.n);
  }

  const city = getCityByCode(code);
  if (city && city.n !== province?.n) { // 避免直辖市重复显示
    parts.push(city.n);
  }

  const county = getCountyByCode(code);
  if (county) {
    parts.push(county.n);
  }

  return parts.join(' / ');
}