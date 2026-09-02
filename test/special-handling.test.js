/**
 * 特殊处理区县单元测试
 *
 * 验证以下三类特殊处理在构建产物中仍然正确存在：
 *
 * 1. 接口下钻（四级→三级）：东莞市、中山市、儋州市等无县级子节点的地级市，
 *    抓取时继续下钻获取街道/镇级数据作为三级节点。
 *
 * 2. supplemental-counties 补充：民政部接口当前未返回的功能区/历史管理区，
 *    由 lib/supplemental-counties.js 在构建阶段手动合并。
 *
 * 3. 重庆虚拟城市映射：为 cityCode=500200 的县级单位补充虚拟城市"县"。
 *
 * 4. 省直辖县级市（石河子等）使用接口原名作为市级，不合成与省同名的虚拟市。
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  countiesCode,
  citiesCode,
  getCountyByCode,
  getCityByCode,
  getNameByCode,
  formatFullPath,
  validateCode,
  getCascaderDataWithCode,
  getCascaderPCWithCode,
} from '../index.js';

// ─── 辅助 ───────────────────────────────────────────────────────────────────

function findCityInCascader(cascader, cityValue) {
  for (const province of cascader) {
    const city = province.children?.find(c => c.value === cityValue);
    if (city) return city;
  }
  return null;
}

function findCountyInCascader(cascader, countyValue) {
  for (const province of cascader) {
    for (const city of province.children ?? []) {
      const county = city.children?.find(c => c.value === countyValue);
      if (county) return county;
    }
  }
  return null;
}

// ─── 测试套件 ────────────────────────────────────────────────────────────────

describe('特殊处理区县 - supplemental-counties 补丁数据', () => {

  describe('东莞市功能区（441900）', () => {
    const cases = [
      { code: '441900401000', name: '松山湖' },
      { code: '441900402000', name: '东莞港' },
      { code: '441900403000', name: '东莞生态园' },
      { code: '441900404000', name: '东莞滨海湾新区' },
    ];

    for (const { code, name } of cases) {
      it(`countiesCode 包含 ${name}（${code}）`, () => {
        const county = getCountyByCode(code);
        assert.ok(county, `未找到区县 ${name}（${code}）`);
        assert.equal(county.n, name);
        assert.equal(county.cc, '4419', `${name} 的市级编码应为 4419`);
      });

      it(`${name} 可通过 getNameByCode 查询`, () => {
        assert.equal(getNameByCode(code), name);
      });

      it(`${name} 的 12 位编码通过 validateCode 验证`, () => {
        assert.equal(validateCode(code), true);
      });

      it(`formatFullPath(${code}) 返回完整路径`, () => {
        const path = formatFullPath(code);
        assert.ok(path.includes('广东省'), `路径应含广东省，实际: ${path}`);
        assert.ok(path.includes('东莞市'), `路径应含东莞市，实际: ${path}`);
        assert.ok(path.includes(name), `路径应含 ${name}，实际: ${path}`);
      });

      it(`getCascaderDataWithCode 三级结构包含 ${name}`, () => {
        const cascader = getCascaderDataWithCode();
        const county = findCountyInCascader(cascader, code);
        assert.ok(county, `Cascader 未找到 ${name}（${code}）`);
        assert.equal(county.label, name);
      });
    }

    it('东莞市 countiesCode 总量 ≥ 4（功能区全部存在）', () => {
      const dongguanCounties = countiesCode.filter(c => c.cc === '4419');
      assert.ok(
        dongguanCounties.length >= 4,
        `东莞市区县数量 ${dongguanCounties.length} < 4`
      );
    });
  });

  describe('儋州市功能区（460400）', () => {
    const cases = [
      { code: '460400499000', name: '洋浦经济开发区' },
      { code: '460400500000', name: '华南热作学院' },
    ];

    for (const { code, name } of cases) {
      it(`countiesCode 包含 ${name}（${code}）`, () => {
        const county = getCountyByCode(code);
        assert.ok(county, `未找到区县 ${name}（${code}）`);
        assert.equal(county.n, name);
        assert.equal(county.cc, '4604');
      });

      it(`${name} 可通过 getNameByCode 查询`, () => {
        assert.equal(getNameByCode(code), name);
      });

      it(`formatFullPath(${code}) 包含儋州市`, () => {
        const path = formatFullPath(code);
        assert.ok(path.includes('儋州市'), `路径应含儋州市，实际: ${path}`);
      });
    }

    it('儋州市同时保留接口下钻的街道数据（如三都街道）', () => {
      const danzhouCounties = countiesCode.filter(c => c.cc === '4604');
      const names = danzhouCounties.map(c => c.n);
      assert.ok(names.includes('三都街道'), `儋州市应包含三都街道，实际: ${names.join(', ')}`);
    });
  });

  describe('大兴安岭地区历史管理区（232700）', () => {
    const cases = [
      { code: '232761', name: '加格达奇区' },
      { code: '232762', name: '松岭区' },
      { code: '232763', name: '新林区' },
      { code: '232764', name: '呼中区' },
    ];

    for (const { code, name } of cases) {
      it(`countiesCode 包含 ${name}（${code}）`, () => {
        const county = getCountyByCode(code);
        assert.ok(county, `未找到区县 ${name}（${code}）`);
        assert.equal(county.n, name);
        assert.equal(county.cc, '2327');
      });

      it(`${name} 6 位编码通过 validateCode 验证`, () => {
        assert.equal(validateCode(code), true);
      });

      it(`${name} 可通过 getNameByCode 查询`, () => {
        assert.equal(getNameByCode(code), name);
      });

      it(`formatFullPath(${code}) 包含大兴安岭地区`, () => {
        const path = formatFullPath(code);
        assert.ok(path.includes('大兴安岭地区'), `路径应含大兴安岭地区，实际: ${path}`);
        assert.ok(path.includes(name), `路径应含 ${name}，实际: ${path}`);
      });
    }
  });
});

describe('特殊处理区县 - 接口下钻（四级→三级）', () => {

  describe('东莞市（441900）- 无县级子节点，下钻获取街道级', () => {
    it('东莞市在 citiesCode 中存在', () => {
      const city = getCityByCode('4419');
      assert.ok(city, '未找到东莞市');
      assert.equal(city.n, '东莞市');
    });

    it('东莞市在 getCascaderDataWithCode 中有子节点', () => {
      const cascader = getCascaderDataWithCode();
      const city = findCityInCascader(cascader, '4419');
      assert.ok(city, 'Cascader 中未找到东莞市');
      assert.ok(city.children && city.children.length > 0, '东莞市 Cascader 子节点为空');
    });

    it('东莞市在 getCascaderPCWithCode 中存在', () => {
      const pc = getCascaderPCWithCode();
      const city = findCityInCascader(pc, '4419');
      assert.ok(city, 'PC Cascader 中未找到东莞市');
    });
  });

  describe('中山市（442000）- 无县级子节点，下钻获取街道级', () => {
    it('中山市在 citiesCode 中存在', () => {
      const city = getCityByCode('4420');
      assert.ok(city, '未找到中山市');
      assert.equal(city.n, '中山市');
    });

    it('中山市区县数量 > 0', () => {
      const zhongshanCounties = countiesCode.filter(c => c.cc === '4420');
      assert.ok(zhongshanCounties.length > 0, '中山市没有区县数据');
    });

    it('中山市在 getCascaderDataWithCode 中有子节点', () => {
      const cascader = getCascaderDataWithCode();
      const city = findCityInCascader(cascader, '4420');
      assert.ok(city, 'Cascader 中未找到中山市');
      assert.ok(city.children && city.children.length > 0, '中山市 Cascader 子节点为空');
    });
  });

  describe('儋州市（460400）- 无县级子节点，下钻获取街道级', () => {
    it('儋州市在 citiesCode 中存在', () => {
      const city = getCityByCode('4604');
      assert.ok(city, '未找到儋州市');
      assert.equal(city.n, '儋州市');
    });

    it('儋州市区县数量 > 0', () => {
      const danzhouCounties = countiesCode.filter(c => c.cc === '4604');
      assert.ok(danzhouCounties.length > 0, '儋州市没有区县数据');
    });
  });
});

describe('省直辖县级市 - 使用接口原名当市', () => {
  it('石河子市是城市而不是「新疆维吾尔自治区」容器下的区县', () => {
    const city = getCityByCode('659001');
    assert.ok(city, '未找到石河子市');
    assert.equal(city.n, '石河子市');
    assert.equal(city.c, '659001');
  });

  it('不再存在名为「新疆维吾尔自治区」的市级节点', () => {
    const xinjiangCities = citiesCode.filter(c => c.p === '65');
    assert.equal(xinjiangCities.some(c => c.n === '新疆维吾尔自治区'), false);
    assert.equal(citiesCode.some(c => c.c === '6590'), false);
  });

  it('济源/仙桃/五指山使用原名作为市级', () => {
    assert.equal(getCityByCode('419001')?.n, '济源市');
    assert.equal(getCityByCode('429004')?.n, '仙桃市');
    assert.equal(getCityByCode('469001')?.n, '五指山市');
  });

  it('getCascaderDataWithCode 中石河子为第二级', () => {
    const cascader = getCascaderDataWithCode();
    const xinjiang = cascader.find(p => p.label === '新疆维吾尔自治区');
    assert.ok(xinjiang, '未找到新疆');
    const shihezi = xinjiang.children?.find(c => c.label === '石河子市');
    assert.ok(shihezi, 'Cascader 第二级未找到石河子市');
    assert.equal(shihezi.children?.[0]?.label, '石河子市');
  });

  it('formatFullPath(659001) 含新疆与石河子市，不含重复区县', () => {
    const path = formatFullPath('659001');
    assert.equal(path, '新疆维吾尔自治区 / 石河子市');
  });
});

describe('特殊处理区县 - 重庆市虚拟城市映射', () => {

  it('重庆市 citiesCode 包含虚拟城市"县"（500200）', () => {
    const virtualCity = citiesCode.find(c => c.c === '5002');
    assert.ok(virtualCity, '未找到重庆虚拟城市（5002）');
    assert.equal(virtualCity.n, '县');
    assert.equal(virtualCity.p, '50');
  });

  it('虚拟城市"县"下有区县数据', () => {
    const counties = countiesCode.filter(c => c.cc === '5002');
    assert.ok(counties.length > 0, '重庆虚拟城市"县"下没有区县');
  });

  it('城口县（500229）归属重庆虚拟城市"县"', () => {
    const chengkou = countiesCode.find(c => c.n === '城口县' && c.cc === '5002');
    assert.ok(chengkou, '未找到城口县（cityCode=5002）');
  });

  it('重庆虚拟城市在 Cascader 中有子节点', () => {
    const cascader = getCascaderDataWithCode();
    const city = findCityInCascader(cascader, '5002');
    assert.ok(city, 'Cascader 中未找到重庆虚拟城市');
    assert.ok(city.children && city.children.length > 0, '重庆虚拟城市 Cascader 子节点为空');
  });
});
