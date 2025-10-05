/**
 * 特殊地级市硬编码数据
 * 作者：kk
 *
 * 包含东莞市、中山市、儋州市、大兴安岭地区的区县数据
 * 这些城市在原始数据中缺少区县级行政区划，需要单独补充
 */

// 东莞市区县数据 (441900)
const dongguanAreas = [
  // 街道办事处
  { code: '441900003000', name: '东城街道', cityCode: '441900' },
  { code: '441900004000', name: '南城街道', cityCode: '441900' },
  { code: '441900005000', name: '万江街道', cityCode: '441900' },
  { code: '441900006000', name: '莞城街道', cityCode: '441900' },

  // 镇
  { code: '441900101000', name: '石碣镇', cityCode: '441900' },
  { code: '441900102000', name: '石龙镇', cityCode: '441900' },
  { code: '441900103000', name: '茶山镇', cityCode: '441900' },
  { code: '441900104000', name: '石排镇', cityCode: '441900' },
  { code: '441900105000', name: '企石镇', cityCode: '441900' },
  { code: '441900106000', name: '横沥镇', cityCode: '441900' },
  { code: '441900107000', name: '桥头镇', cityCode: '441900' },
  { code: '441900108000', name: '谢岗镇', cityCode: '441900' },
  { code: '441900109000', name: '东坑镇', cityCode: '441900' },
  { code: '441900110000', name: '常平镇', cityCode: '441900' },
  { code: '441900111000', name: '寮步镇', cityCode: '441900' },
  { code: '441900112000', name: '樟木头镇', cityCode: '441900' },
  { code: '441900113000', name: '大朗镇', cityCode: '441900' },
  { code: '441900114000', name: '黄江镇', cityCode: '441900' },
  { code: '441900115000', name: '清溪镇', cityCode: '441900' },
  { code: '441900116000', name: '塘厦镇', cityCode: '441900' },
  { code: '441900117000', name: '凤岗镇', cityCode: '441900' },
  { code: '441900118000', name: '大岭山镇', cityCode: '441900' },
  { code: '441900119000', name: '长安镇', cityCode: '441900' },
  { code: '441900121000', name: '虎门镇', cityCode: '441900' },
  { code: '441900122000', name: '厚街镇', cityCode: '441900' },
  { code: '441900123000', name: '沙田镇', cityCode: '441900' },
  { code: '441900124000', name: '道滘镇', cityCode: '441900' },
  { code: '441900125000', name: '洪梅镇', cityCode: '441900' },
  { code: '441900126000', name: '麻涌镇', cityCode: '441900' },
  { code: '441900127000', name: '望牛墩镇', cityCode: '441900' },
  { code: '441900128000', name: '中堂镇', cityCode: '441900' },
  { code: '441900129000', name: '高埗镇', cityCode: '441900' },

  // 功能区
  { code: '441900401000', name: '松山湖', cityCode: '441900' },
  { code: '441900402000', name: '东莞港', cityCode: '441900' },
  { code: '441900403000', name: '东莞生态园', cityCode: '441900' },
  { code: '441900404000', name: '东莞滨海湾新区', cityCode: '441900' }
];

// 中山市区县数据 (442000)
const zhongshanAreas = [
  // 街道办事处
  { code: '442000001000', name: '石岐街道', cityCode: '442000' },
  { code: '442000002000', name: '东区街道', cityCode: '442000' },
  { code: '442000003000', name: '中山港街道', cityCode: '442000' },
  { code: '442000004000', name: '西区街道', cityCode: '442000' },
  { code: '442000005000', name: '南区街道', cityCode: '442000' },
  { code: '442000006000', name: '五桂山街道', cityCode: '442000' },
  { code: '442000007000', name: '民众街道', cityCode: '442000' },
  { code: '442000008000', name: '南朗街道', cityCode: '442000' },

  // 镇
  { code: '442000101000', name: '黄圃镇', cityCode: '442000' },
  { code: '442000103000', name: '东凤镇', cityCode: '442000' },
  { code: '442000105000', name: '古镇镇', cityCode: '442000' },
  { code: '442000106000', name: '沙溪镇', cityCode: '442000' },
  { code: '442000107000', name: '坦洲镇', cityCode: '442000' },
  { code: '442000108000', name: '港口镇', cityCode: '442000' },
  { code: '442000109000', name: '三角镇', cityCode: '442000' },
  { code: '442000110000', name: '横栏镇', cityCode: '442000' },
  { code: '442000111000', name: '南头镇', cityCode: '442000' },
  { code: '442000112000', name: '阜沙镇', cityCode: '442000' },
  { code: '442000114000', name: '三乡镇', cityCode: '442000' },
  { code: '442000115000', name: '板芙镇', cityCode: '442000' },
  { code: '442000116000', name: '大涌镇', cityCode: '442000' },
  { code: '442000117000', name: '神湾镇', cityCode: '442000' },
  { code: '442000118000', name: '小榄镇', cityCode: '442000' }
];

// 儋州市区县数据 (460400)
const danzhouAreas = [
  // 镇
  { code: '460400100000', name: '那大镇', cityCode: '460400' },
  { code: '460400101000', name: '和庆镇', cityCode: '460400' },
  { code: '460400102000', name: '南丰镇', cityCode: '460400' },
  { code: '460400103000', name: '大成镇', cityCode: '460400' },
  { code: '460400104000', name: '雅星镇', cityCode: '460400' },
  { code: '460400105000', name: '兰洋镇', cityCode: '460400' },
  { code: '460400106000', name: '光村镇', cityCode: '460400' },
  { code: '460400107000', name: '木棠镇', cityCode: '460400' },
  { code: '460400108000', name: '海头镇', cityCode: '460400' },
  { code: '460400109000', name: '峨蔓镇', cityCode: '460400' },
  { code: '460400111000', name: '王五镇', cityCode: '460400' },
  { code: '460400112000', name: '白马井镇', cityCode: '460400' },
  { code: '460400113000', name: '中和镇', cityCode: '460400' },
  { code: '460400114000', name: '排浦镇', cityCode: '460400' },
  { code: '460400115000', name: '东成镇', cityCode: '460400' },
  { code: '460400116000', name: '新州镇', cityCode: '460400' },

  // 功能区
  { code: '460400499000', name: '洋浦经济开发区', cityCode: '460400' },
  { code: '460400500000', name: '华南热作学院', cityCode: '460400' }
];

// 大兴安岭地区区县数据 (232700)
const daxinganlingAreas = [
  // 区
  { code: '232761', name: '加格达奇区', cityCode: '232700' },
  { code: '232762', name: '松岭区', cityCode: '232700' },
  { code: '232763', name: '新林区', cityCode: '232700' },
  { code: '232764', name: '呼中区', cityCode: '232700' }
];

// 导出所有特殊城市数据
export const specialCitiesData = {
  // 东莞市
  '441900': dongguanAreas,
  // 中山市
  '442000': zhongshanAreas,
  // 儋州市
  '460400': danzhouAreas,
  // 大兴安岭地区
  '232700': daxinganlingAreas
};

// 获取特殊城市的区县数据
export function getSpecialCityAreas(cityCode) {
  return specialCitiesData[cityCode] || [];
}

// 检查是否为特殊城市
export function isSpecialCity(cityCode) {
  return Object.prototype.hasOwnProperty.call(specialCitiesData, cityCode);
}

// 获取所有特殊城市的区县数据
export function getAllSpecialAreas() {
  const allCounties = [];
  Object.values(specialCitiesData).forEach(counties => {
    allCounties.push(...counties);
  });
  return allCounties;
}