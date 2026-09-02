import fs from 'fs/promises';
import path from 'path';

/**
 * 微信小程序专用构建脚本
 * 生成 miniprogram_dist/ 目录，每个模块是独立的自包含 ESM 文件
 * 小程序用户可按需引入：import { getCascaderPCWithCode } from 'cn-division/cascader-pc-code';
 */

const MINIPROGRAM_DIR = 'miniprogram_dist';

/**
 * 读取 JSON 并序列化为内联字符串
 */
async function readJsonInline(filePath) {
    const content = await fs.readFile(filePath, 'utf8');
    return JSON.parse(content);
}

/**
 * 生成 cascader-pca-code.js — 三级省市区 Cascader（带编码）
 */
function generateCascaderPcaCode(pcaCode) {
    return `/**
 * cn-division — 省市区三级 Cascader 数据（带编码版）
 * 自包含模块，可独立引入
 */

const DATA = ${JSON.stringify(pcaCode)};

let _cache = null;

/**
 * 获取省市区三级 Cascader 数据（带编码版）
 * value = 行政区划编码（string），label = 名称
 * 兼容 antd Cascader 和 TDesign t-cascader
 */
export function getCascaderDataWithCode() {
  return _cache || (_cache = DATA.map(province => ({
    label: province.n,
    value: String(province.c),
    children: province.ch && province.ch.map(city => ({
      label: city.n,
      value: String(city.c),
      children: city.ch && city.ch.map(county => ({
        label: county.n,
        value: String(county.c),
      }))
    }))
  })));
}
`;
}

/**
 * 生成 cascader-pca.js — 三级省市区 Cascader（不带编码）
 */
function generateCascaderPca(pca) {
    return `/**
 * cn-division — 省市区三级 Cascader 数据（不带编码版）
 * 自包含模块，可独立引入
 */

const DATA = ${JSON.stringify(pca)};

let _cache = null;

/**
 * 获取省市区三级 Cascader 数据（不带编码版）
 * value = 名称（string）
 */
export function getCascaderData() {
  return _cache || (_cache = Object.entries(DATA).map(([province, cities]) => ({
    label: province,
    value: province,
    children: Object.entries(cities).map(([city, counties]) => ({
      label: city,
      value: city,
      children: counties.map(county => ({ label: county, value: county }))
    }))
  })));
}
`;
}

/**
 * 生成 cascader-pca.cjs — 三级省市区 Cascader（不带编码，CommonJS）
 */
function generateCascaderPcaCjs() {
    return `/**
 * cn-division — 省市区三级 Cascader 数据（不带编码版）
 * CommonJS 入口，供外部 CJS 包复用同一份 cn-division 数据。
 */

const DATA = require('../dist/no-code/pca.json');

let cache = null;

function getCascaderData() {
  if (cache) {
    return cache;
  }

  cache = Object.entries(DATA).map(([province, cities]) => ({
    label: province,
    value: province,
    children: Object.entries(cities).map(([city, counties]) => ({
      label: city,
      value: city,
      children: counties.map((county) => ({ label: county, value: county })),
    })),
  }));

  return cache;
}

module.exports = {
  getCascaderData,
};
`;
}

/**
 * 生成 cascader-pc-code.js — 二级省市 Cascader（带编码）
 */
function generateCascaderPcCode(pcaCode) {
    return `/**
 * cn-division — 省市二级 Cascader 数据（带编码版）
 * 自包含模块，可独立引入
 */

const DATA = ${JSON.stringify(pcaCode)};

let _cache = null;

/**
 * 获取省市二级 Cascader 数据（带编码版）
 * value = 行政区划编码（string），label = 名称
 * 适合查价格等只需省市的场景
 */
export function getCascaderPCWithCode() {
  return _cache || (_cache = DATA.map(province => ({
    label: province.n,
    value: String(province.c),
    children: province.ch && province.ch.map(city => ({
      label: city.n,
      value: String(city.c),
    }))
  })));
}
`;
}

/**
 * 生成 cascader-pc.js — 二级省市 Cascader（不带编码）
 */
function generateCascaderPc(pc) {
    return `/**
 * cn-division — 省市二级 Cascader 数据（不带编码版）
 * 自包含模块，可独立引入
 */

const DATA = ${JSON.stringify(pc)};

let _cache = null;

/**
 * 获取省市二级 Cascader 数据（不带编码版）
 */
export function getCascaderPC() {
  return _cache || (_cache = Object.entries(DATA).map(([province, cities]) => ({
    label: province,
    value: province,
    children: Object.keys(cities).map(city => ({
      label: city,
      value: city
    }))
  })));
}
`;
}

/**
 * 生成 lookup.js — 编码查询工具函数
 */
function generateLookup(provincesCode, citiesCode, countiesCode) {
    return `/**
 * cn-division — 行政区划编码查询工具
 * 自包含模块，可独立引入
 */

const PROVINCES = ${JSON.stringify(provincesCode)};
const CITIES = ${JSON.stringify(citiesCode)};
const COUNTIES = ${JSON.stringify(countiesCode)};
const MUNICIPALITY_CODES = ['11', '12', '31', '50'];

function toCityShortCode(code) {
  const value = String(code || '');
  if (value.length >= 6 && value.substring(2, 4) === '90') {
    return value.substring(0, 6);
  }
  return value.substring(0, 4);
}

/**
 * 根据编码获取名称
 */
export function getNameByCode(code) {
  if (!code) return undefined;
  const codeStr = String(code);
  if (codeStr.length === 12) {
    const county = COUNTIES.find(c => String(c.c) === codeStr);
    if (county) return county.n;
  }
  const province = PROVINCES.find(p => String(p.c) === codeStr);
  if (province) return province.n;
  const city = CITIES.find(c => String(c.c) === codeStr);
  if (city) return city.n;
  const county = COUNTIES.find(c => String(c.c) === codeStr);
  if (county) return county.n;
  return undefined;
}

/** 根据省级代码获取省份信息 */
export function getProvinceByCode(code) {
  if (!code) return undefined;
  const provinceCode = code.substring(0, 2);
  return PROVINCES.find(p => String(p.c) === provinceCode);
}

/** 根据市级代码获取城市信息 */
export function getCityByCode(code) {
  if (!code) return undefined;
  const cityCode = toCityShortCode(code);
  return CITIES.find(c => c.c === cityCode);
}

/** 根据区县代码获取区县信息 */
export function getCountyByCode(code) {
  if (!code) return undefined;
  return COUNTIES.find(c => c.c === code);
}

/** 获取省份下的所有城市 */
export function getCitiesByProvince(provinceCode) {
  if (!provinceCode) return [];
  const targetProvinceCode = provinceCode.substring(0, 2);
  return CITIES.filter(c => c.p === targetProvinceCode);
}

/** 获取城市下的所有区县 */
export function getCountiesByCity(cityCode) {
  if (!cityCode) return [];
  const targetCityCode = toCityShortCode(cityCode);
  return COUNTIES.filter(a => a.cc === targetCityCode);
}

/** 根据三级行政区划编码构建统一 AddressValue 对象 */
export function getAddressValueFromCodes(provinceCode, cityCode, countyCode) {
  const pStr = String(provinceCode);
  const ctStr = String(cityCode);
  const coStr = String(countyCode);
  const prov = getProvinceByCode(pStr);
  const city = getCityByCode(ctStr);
  const county = getCountyByCode(coStr);
  if (!prov) return null;
  return {
    province: { code: pStr, name: prov.n },
    city: { code: ctStr, name: city ? city.n : '' },
    county: { code: coStr, name: county ? county.n : '' }
  };
}

/** 检查是否为直辖市代码 */
export function isMunicipalityCode(code) {
  if (!code) return false;
  const provinceCode = code.substring(0, 2);
  return MUNICIPALITY_CODES.includes(provinceCode);
}

/** 验证行政区划代码格式（6位或12位数字） */
export function validateCode(code) {
  if (!code || typeof code !== 'string') return false;
  if (!/^(\\d{6}|\\d{12})$/.test(code)) return false;
  return code.substring(0, 2) !== '00';
}

/** 格式化显示完整的行政区划路径 */
export function formatFullPath(code) {
  if (!validateCode(code)) return '';
  const parts = [];
  const province = getProvinceByCode(code);
  if (province) parts.push(province.n);
  const city = getCityByCode(code);
  if (city && province && city.n !== province.n) parts.push(city.n);
  const county = getCountyByCode(code);
  if (county && (!city || county.n !== city.n)) parts.push(county.n);
  return parts.join(' / ');
}

export { MUNICIPALITY_CODES };
`;
}

/**
 * 生成 parse.js — 地址解析函数
 */
function generateParse(provincesNoCode, citiesNoCode, countiesNoCode) {
    return `/**
 * cn-division — 地址解析工具
 * 自包含模块，可独立引入
 */

const PROVINCES = ${JSON.stringify(provincesNoCode)};
const CITIES = ${JSON.stringify(citiesNoCode)};
const COUNTIES = ${JSON.stringify(countiesNoCode)};

/**
 * 简单的地址解析函数
 * 从地址字符串中提取省市区信息
 */
export function parseAddress(address) {
  if (!address || typeof address !== 'string') return null;
  const result = { province: undefined, city: undefined, county: undefined, rest: address };
  let remaining = address.trim();
  for (const p of PROVINCES) { if (remaining.includes(p)) { result.province = p; remaining = remaining.replace(p, ''); break; } }
  for (const c of CITIES) { if (remaining.includes(c)) { result.city = c; remaining = remaining.replace(c, ''); break; } }
  for (const a of COUNTIES) { if (remaining.includes(a)) { result.county = a; remaining = remaining.replace(a, ''); break; } }
  result.rest = remaining.trim();
  if (!result.province && !result.city && !result.county) return null;
  return result;
}
`;
}

/**
 * 生成类型声明文件
 */
function generateTypeDeclarations() {
    const cascaderPcaCode = `export interface CascaderOption {
  label: string;
  value: string;
  children?: CascaderOption[];
}
export function getCascaderDataWithCode(): CascaderOption[];
`;

    const cascaderPca = `export interface CascaderOption {
  label: string;
  value: string;
  children?: CascaderOption[];
}
export function getCascaderData(): CascaderOption[];
`;

    const cascaderPcCode = `export interface CascaderOptionPC {
  label: string;
  value: string;
  children?: Array<{ label: string; value: string }>;
}
export function getCascaderPCWithCode(): CascaderOptionPC[];
`;

    const cascaderPc = `export interface CascaderOptionPC {
  label: string;
  value: string;
  children?: Array<{ label: string; value: string }>;
}
export function getCascaderPC(): CascaderOptionPC[];
`;

    const lookup = `export interface ProvinceCode { c: string; n: string; }
export interface CityCode { c: string; n: string; p: string; }
export interface CountyCode { c: string; n: string; cc: string; }
export interface AddressValue {
  province: { name: string; code: string };
  city: { name: string; code: string };
  county: { name: string; code: string };
}
export function getNameByCode(code: string): string | undefined;
export function getProvinceByCode(code: string): ProvinceCode | undefined;
export function getCityByCode(code: string): CityCode | undefined;
export function getCountyByCode(code: string): CountyCode | undefined;
export function getCitiesByProvince(provinceCode: string): CityCode[];
export function getCountiesByCity(cityCode: string): CountyCode[];
export function getAddressValueFromCodes(provinceCode: string | number, cityCode: string | number, countyCode: string | number): AddressValue | null;
export function isMunicipalityCode(code: string): boolean;
export function validateCode(code: string): boolean;
export function formatFullPath(code: string): string;
export const MUNICIPALITY_CODES: string[];
`;

    const parse = `export function parseAddress(address: string): {
  province?: string;
  city?: string;
  county?: string;
  rest?: string;
} | null;
`;

    return {
        'cascader-pca-code.d.ts': cascaderPcaCode,
        'cascader-pca.d.ts': cascaderPca,
        'cascader-pc-code.d.ts': cascaderPcCode,
        'cascader-pc.d.ts': cascaderPc,
        'lookup.d.ts': lookup,
        'parse.d.ts': parse,
    };
}

/**
 * 主构建函数
 */
export async function buildMiniprogramDist() {
    console.log('\n=== 构建小程序专用模块 ===');

    // 读取所有需要的 JSON 数据
    const [pcaCode, pca, pc, provincesCode, citiesCode, countiesCode, provincesNoCode, citiesNoCode, countiesNoCode] =
        await Promise.all([
            readJsonInline('dist/code/pca.json'),
            readJsonInline('dist/no-code/pca.json'),
            readJsonInline('dist/no-code/pc.json'),
            readJsonInline('dist/code/provinces.json'),
            readJsonInline('dist/code/cities.json'),
            readJsonInline('dist/code/counties.json'),
            readJsonInline('dist/no-code/provinces.json'),
            readJsonInline('dist/no-code/cities.json'),
            readJsonInline('dist/no-code/counties.json'),
        ]);

    // 生成所有模块
    const modules = {
        'cascader-pca-code.js': generateCascaderPcaCode(pcaCode),
        'cascader-pca.js': generateCascaderPca(pca),
        'cascader-pca.cjs': generateCascaderPcaCjs(),
        'cascader-pc-code.js': generateCascaderPcCode(pcaCode),
        'cascader-pc.js': generateCascaderPc(pc),
        'lookup.js': generateLookup(provincesCode, citiesCode, countiesCode),
        'parse.js': generateParse(provincesNoCode, citiesNoCode, countiesNoCode),
    };

    // 生成类型声明
    const typeDecls = generateTypeDeclarations();

    // 创建输出目录
    await fs.mkdir(MINIPROGRAM_DIR, { recursive: true });

    // 写入所有文件
    const allFiles = { ...modules, ...typeDecls };
    await Promise.all(
        Object.entries(allFiles).map(([filename, content]) =>
            fs.writeFile(path.join(MINIPROGRAM_DIR, filename), content, 'utf8')
        )
    );

    // 打印统计
    console.log(`生成 ${Object.keys(modules).length} 个 JS 模块 + ${Object.keys(typeDecls).length} 个类型声明:`);
    for (const [filename, content] of Object.entries(modules)) {
        const sizeKB = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(1);
        console.log(`  ${filename}: ${sizeKB} KB`);
    }
    console.log('小程序模块构建完成！');
}
