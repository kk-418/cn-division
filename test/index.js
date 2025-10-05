import {
  provinces,
  cities,
  counties,
  provincesNoCode,
  citiesNoCode,
  countiesNoCode,
  pca,
  pc,
  getAntdCascaderData,
  getAntdCascaderDataAsync,
  getAntdCascaderDataWithCode,
  getProvinceByCode,
  getCityByCode,
  getCountyByCode,
  getNameByCode,
  parseAddress,
  formatFullPath,
  MUNICIPALITY_CODES,
  VERSION
} from '../index.js';

/**
 * 基础测试脚本
 */

async function runTests() {
  console.log('🚀 开始测试 cn-division 包...\n');

  // 1. 基础数据测试
  console.log('=== 基础数据测试 ===');
  console.log(`版本: ${VERSION}`);
  console.log(`省份数量 (带编码): ${provinces.length}`);
  console.log(`城市数量 (带编码): ${cities.length}`);
  console.log(`区县数量 (带编码): ${counties.length}`);
  console.log(`省份数量 (无编码): ${provincesNoCode.length}`);
  console.log(`城市数量 (无编码): ${citiesNoCode.length}`);
  console.log(`区县数量 (无编码): ${countiesNoCode.length}`);
  console.log(`直辖市代码: ${MUNICIPALITY_CODES.join(', ')}\n`);

  // 2. 数据格式验证
  console.log('=== 数据格式验证 ===');
  console.log('省份示例 (带编码):', provinces.slice(0, 3));
  console.log('城市示例 (带编码):', cities.slice(0, 3));
  console.log('区县示例 (带编码):', counties.slice(0, 3));
  console.log('省份示例 (无编码):', provincesNoCode.slice(0, 3));
  console.log('PCA结构示例:', Object.keys(pca).slice(0, 3), '\n');

  // 3. 工具函数测试
  console.log('=== 工具函数测试 ===');

  // 测试getProvinceByCode
  const beijing = getProvinceByCode('110000');
  console.log('getProvinceByCode("110000"):', beijing);

  // 测试getCityByCode
  const shijingshan = getCityByCode('110100');
  console.log('getCityByCode("110100"):', shijingshan);

  // 测试getCountyByCode
  const dongcheng = getCountyByCode('110101');
  console.log('getCountyByCode("110101"):', dongcheng);

  // 测试getNameByCode
  console.log('getNameByCode("110000"):', getNameByCode('110000'));
  console.log('getNameByCode("110100"):', getNameByCode('110100'));
  console.log('getNameByCode("110101"):', getNameByCode('110101'));

  // 测试formatFullPath
  console.log('formatFullPath("110101"):', formatFullPath('110101'));
  console.log('formatFullPath("320505"):', formatFullPath('320505'));

  console.log('');

  // 4. 地址解析测试
  console.log('=== 地址解析测试 ===');
  const addresses = [
    '北京市朝阳区建国路88号',
    '上海市浦东新区陆家嘴环路1000号',
    '广东省深圳市南山区科技园',
    '浙江省杭州市西湖区文三路',
    '无效地址测试'
  ];

  addresses.forEach(addr => {
    const result = parseAddress(addr);
    console.log(`"${addr}" =>`, result);
  });

  console.log('');

  // 5. antd Cascader数据测试
  console.log('=== antd Cascader 数据测试 ===');

  // 同步版本
  const cascaderData = getAntdCascaderData();
  console.log('同步Cascader数据:', {
    provincesCount: cascaderData.length,
    firstProvince: cascaderData[0]?.label,
    firstCity: cascaderData[0]?.children?.[0]?.label,
    firstCounty: cascaderData[0]?.children?.[0]?.children?.[0]?.label
  });

  // 异步版本
  const asyncCascaderData = await getAntdCascaderDataAsync();
  console.log('异步Cascader数据:', {
    provincesCount: asyncCascaderData.length,
    firstProvince: asyncCascaderData[0]?.label
  });

  // 带编码版本
  const cascaderWithCode = await getAntdCascaderDataWithCode();
  console.log('带编码Cascader数据:', {
    provincesCount: cascaderWithCode.length,
    firstProvince: cascaderWithCode[0]?.label,
    firstProvinceCode: cascaderWithCode[0]?.code,
    firstCounty: cascaderWithCode[0]?.children?.[0]?.children?.[0]
  });

  console.log('');

  // 6. 数据一致性验证
  console.log('=== 数据一致性验证 ===');

  // 检查直辖市处理
  const municipalities = provinces.filter(p => MUNICIPALITY_CODES.includes(p.c));
  console.log('直辖市列表:', municipalities.map(p => p.n));

  // 检查直辖市的市级数据
  municipalities.forEach(province => {
    const provinceCode = province.c;
    const provinceCities = cities.filter(c => c.p === provinceCode);
    console.log(`${province.n} 下辖城市:`, provinceCities.map(c => c.n));
  });

  console.log('');

  // 7. 性能测试
  console.log('=== 性能测试 ===');

  const start = performance.now();
  for (let i = 0; i < 1000; i++) {
    getAntdCascaderData();
  }
  const end = performance.now();
  console.log(`生成Cascader数据1000次耗时: ${(end - start).toFixed(2)}ms`);

  const parseStart = performance.now();
  for (let i = 0; i < 1000; i++) {
    parseAddress('北京市朝阳区建国路88号');
  }
  const parseEnd = performance.now();
  console.log(`地址解析1000次耗时: ${(parseEnd - parseStart).toFixed(2)}ms`);

  console.log('\n✅ 所有测试完成！');
}

// 运行测试
if (import.meta.url === `file://${process.argv[1]}`) {
  runTests().catch(console.error);
}

export { runTests };