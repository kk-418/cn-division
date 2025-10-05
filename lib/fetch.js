import https from 'https';
import * as cheerio from 'cheerio';
import fs from 'fs/promises';
import path from 'path';

// 配置常量
const CONFIG = {
  url: 'https://www.mca.gov.cn/mzsj/xzqh/2025/202401xzqh.html',
  municipalityCodes: ['11', '12', '31', '50'], // 北京、天津、上海、重庆
  excludedProvinceCodes: ['710000', '810000', '820000'] // 台湾省、香港特别行政区、澳门特别行政区
};

/**
 * 根据省份代码获取省直辖县级市的虚拟城市名称
 */
function getProvinceDomainName(provinceCode) {
  // 所有省直辖县级市统一使用"省直辖县级行政单位"
  return '省直辖县级行政单位';
}

/**
 * 获取HTML内容
 */
function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      res.setEncoding('utf8');
      let html = '';

      res.on('data', (chunk) => {
        html += chunk;
      });

      res.on('end', () => {
        resolve(html);
      });

      res.on('error', (err) => {
        reject(err);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

/**
 * 解析省市区数据
 */
function parseData(html) {
  const $ = cheerio.load(html);
  console.log('开始解析HTML数据...');

  const provinces = [];
  const cities = [];
  const counties = [];

  // 查找所有可能的CSS类，自动识别数据模式
  const possibleClasses = [];

  // 遍历所有td元素，找到包含数字代码的模式
  $('td').each((index, element) => {
    const text = $(element).text().trim();
    const className = $(element).attr('class');

    // 查找6位数字代码
    if (/^\d{6}$/.test(text) && className) {
      if (!possibleClasses.includes(className)) {
        possibleClasses.push(className);
      }
    }
  });

  console.log('发现可能的CSS类:', possibleClasses);

  // 使用所有发现的CSS类来获取数据
  let allTds = $();

  if (possibleClasses.length > 0) {
    // 使用所有发现的类
    possibleClasses.forEach(className => {
      const elements = $(`.${className}`);
      allTds = allTds.add(elements);
      console.log(`CSS类 ${className}: ${elements.length} 个元素`);
    });
    console.log(`总共找到 ${allTds.length} 个元素`);
  } else {
    // 直接查找所有包含6位数字的td
    allTds = $('td').filter((index, element) => {
      const text = $(element).text().trim();
      return /^\d{6}$/.test(text);
    });
    console.log(`直接查找方式，找到 ${allTds.length} 个代码元素`);
  }

  // 解析数据
  allTds.each((index, element) => {
    const code = $(element).text().trim();
    const nextElement = $(element).next('td');
    const name = nextElement.text().trim();

    if (code && name && /^\d{6}$/.test(code)) {
      // 清理名称中的星号
      const cleanName = name.replace(/\*+$/, '');

      if (code.endsWith('0000')) {
        // 省级数据
        provinces.push({
          code: code,
          name: cleanName
        });
      } else if (code.endsWith('00')) {
        // 市级数据
        cities.push({
          code: code,
          name: cleanName,
          provinceCode: code.substring(0, 2) + '0000'
        });
      } else {
        // 区县数据
        counties.push({
          code: code,
          name: cleanName,
          cityCode: code.substring(0, 4) + '00',
          provinceCode: code.substring(0, 2) + '0000'
        });
      }
    }
  });

  console.log(`解析完成: 省份 ${provinces.length} 个, 城市 ${cities.length} 个, 区县 ${counties.length} 个`);

  // 处理省直辖县级市，为它们创建虚拟城市
  addProvincialCities({ provinces, cities, counties });

  return { provinces, cities, counties };
}

/**
 * 为省直辖县级市创建虚拟城市
 */
function addProvincialCities(data) {
  console.log('处理省直辖县级市数据...');

  const { cities, counties } = data;

  // 收集所有以9000结尾的城市代码
  const provincialCityCodes = new Set();
  counties.forEach(county => {
    if (county.cityCode && county.cityCode.endsWith('9000')) {
      provincialCityCodes.add(county.cityCode);
    }
  });

  // 为每个省直辖县级市代码创建虚拟城市
  provincialCityCodes.forEach(cityCode => {
    const existingCity = cities.find(c => c.code === cityCode);
    if (!existingCity) {
      const provinceCode = cityCode.substring(0, 2);
      const virtualCityName = getProvinceDomainName(provinceCode);

      cities.push({
        code: cityCode,
        name: virtualCityName,
        provinceCode: provinceCode + '0000'
      });

      console.log(`添加省直辖县级市虚拟城市: ${virtualCityName} (${cityCode})`);
    }
  });

  console.log(`省直辖县级市处理完成，新增 ${provincialCityCodes.size} 个虚拟城市`);
}

/**
 * 处理直辖市特殊情况
 */
function processMunicipalities(data) {
  console.log('处理直辖市数据...');

  const { provinces, cities, counties } = data;

  // 为直辖市添加市级数据（"市辖区"）
  CONFIG.municipalityCodes.forEach(code => {
    const provinceCode = code + '0000';
    const cityCode = code + '0100';

    const province = provinces.find(p => p.code === provinceCode);
    if (province) {
      // 检查是否已经存在对应的市级数据
      const existingCity = cities.find(c => c.code === cityCode);
      if (!existingCity) {
        cities.push({
          code: cityCode,
          name: province.name, // 直辖市的市级使用省级名称
          provinceCode: provinceCode
        });
        console.log(`为直辖市添加市级数据: ${province.name} -> ${cityCode}`);
      } else if (existingCity.name === '市辖区') {
        existingCity.name = province.name;
        console.log(`直辖市处理: 区县 -> ${province.name}`);
      }
    }
  });

  return { provinces, cities, counties };
}

/**
 * 验证数据完整性
 */
function validateData(data) {
  const { provinces, cities, counties } = data;

  console.log('验证数据完整性...');

  // 过滤掉台湾、香港、澳门
  const originalProvinceCount = provinces.length;
  data.provinces = provinces.filter(p => !CONFIG.excludedProvinceCodes.includes(p.code));
  data.cities = cities.filter(c => !CONFIG.excludedProvinceCodes.includes(c.provinceCode));
  data.counties = counties.filter(a => !CONFIG.excludedProvinceCodes.includes(a.provinceCode));

  if (originalProvinceCount !== data.provinces.length) {
    console.log(`过滤了 ${originalProvinceCount - data.provinces.length} 个省级行政区（台湾、香港、澳门）`);
  }

  // 验证省份数量
  if (data.provinces.length !== 31) {
    console.warn(`省份数量异常: 期望31个，实际${data.provinces.length}个`);
  }

  // 验证每个城市都有对应的省份
  const provinceMap = new Map(data.provinces.map(p => [p.code, p.name]));
  const invalidCities = data.cities.filter(c => !provinceMap.has(c.provinceCode));
  if (invalidCities.length > 0) {
    console.warn(`发现${invalidCities.length}个城市缺少对应省份`);
  }

  // 验证每个区县都有对应的城市
  const cityMap = new Map(data.cities.map(c => [c.code, c.name]));
  const invalidAreas = data.counties.filter(a => !cityMap.has(a.cityCode));
  if (invalidAreas.length > 0) {
    console.warn(`发现${invalidAreas.length}个区县缺少对应城市`);
  }

  console.log('数据验证完成');

  return data;
}

/**
 * 保存原始数据
 */
async function saveRawData(data) {
  const rawDataPath = path.join(process.cwd(), 'temp', 'raw-data.json');

  await fs.writeFile(rawDataPath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`原始数据已保存到: ${rawDataPath}`);

  // 打印数据统计
  const { provinces, cities, counties } = data;
  console.log('\n=== 数据统计 ===');
  console.log(`省份数量: ${provinces.length}`);
  console.log(`城市数量: ${cities.length}`);
  console.log(`区县数量: ${counties.length}`);
  console.log(`总计: ${provinces.length + cities.length + counties.length}`);

  // 打印前几个数据示例
  console.log('\n=== 数据示例 ===');
  console.log('省份示例:', provinces.slice(0, 3));
  console.log('城市示例:', cities.slice(0, 3));
  console.log('区县示例:', counties.slice(0, 3));
}

/**
 * 主函数
 */
async function main() {
  try {
    console.log('开始从民政部获取2025年行政区划数据...');
    console.log(`数据源: ${CONFIG.url}`);

    // 1. 获取HTML
    console.log('正在获取HTML数据...');
    const html = await fetchHTML(CONFIG.url);
    console.log(`HTML数据获取成功，大小: ${html.length} 字符`);

    // 2. 解析数据
    const rawData = parseData(html);

    // 3. 处理直辖市
    const processedData = processMunicipalities(rawData);

    // 4. 验证数据
    const validatedData = validateData(processedData);

    // 5. 保存原始数据
    await saveRawData(validatedData);

    console.log('\n数据抓取完成！');

  } catch (error) {
    console.error('数据抓取失败:', error.message);
    process.exit(1);
  }
}

// 运行脚本
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { main as fetchData };