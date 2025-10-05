// 带编码类型定义
export interface ProvinceCode {
  c: string;  // code (2位)
  n: string;  // name
}

export interface CityCode {
  c: string;  // code (4位)
  n: string;  // name
  p: string;  // provinceCode (2位)
}

export interface CountyCode {
  c: string;   // code (6位)
  n: string;   // name
  cc: string;  // cityCode (4位)
}

// 带编码层级结构
export interface PCACodeItem {
  c: string;
  n: string;
  ch?: PCACodeItem[];
}

export interface PCCodeItem {
  c: string;
  n: string;
  ch?: Omit<PCACodeItem, 'ch'>[];
}

// 不带编码类型
export type ProvinceList = string[];
export type CityList = string[];
export type CountyList = string[];

// 层级关系类型
export type PCA = Record<string, Record<string, string[]>>;
export type PC = Record<string, Record<string, 1>>;

// Cascader类型
export interface CascaderOption {
  label: string;
  value: string;
  children?: CascaderOption[];
}

export interface CascaderOptionWithCode {
  label: string;
  value: string;
  code: string;
  children?: CascaderOptionWithCode[];
}

// 带编码数据导出
export const provinces: ProvinceCode[];
export const cities: CityCode[];
export const counties: CountyCode[];
export const pcaCode: PCACodeItem[];
export const pcCode: PCCodeItem[];

// 不带编码数据导出
export const provincesNoCode: ProvinceList;
export const citiesNoCode: CityList;
export const countiesNoCode: CountyList;
export const pca: PCA;
export const pc: PC;

// 函数导出
export function getAntdCascaderData(): CascaderOption[];
export function getAntdCascaderDataAsync(): Promise<CascaderOption[]>;
export function getAntdCascaderDataWithCode(): CascaderOptionWithCode[];

// 工具函数
export function getProvinceByCode(code: string): ProvinceCode | undefined;
export function getCityByCode(code: string): CityCode | undefined;
export function getCountyByCode(code: string): CountyCode | undefined;
export function getNameByCode(code: string): string | undefined;
export function parseAddress(address: string): {
  province?: string;
  city?: string;
  county?: string;
  rest?: string;
} | null;

// 常量导出
export const MUNICIPALITY_CODES: string[];
export const VERSION: string;