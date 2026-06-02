export interface Product {
  model: string;
  slug: string;
  capacity: string;
  boltRange: string;
  display: string;
  weight: string;
  dimensions: string;
  image: string;
  isBestSeller?: boolean;
  features: string[];
  featuresZh: string[];
  accessories: string[];
  accessoriesZh: string[];
  certifications: string[];
}

export const products: Product[] = [
  {
    model: "HM-3T",
    slug: "hm-3t",
    capacity: "30 kN / 3 Ton",
    boltRange: "ø6–12mm",
    display: "Digital LCD",
    weight: "8 kg",
    dimensions: "350×250×180mm",
    image: "/images/products/hm-3t.svg",
    features: [
      "Lightweight portable design",
      "High-precision digital load cell",
      "Rechargeable lithium battery",
      "Peak hold & real-time display modes",
      "USB data export",
    ],
    featuresZh: [
      "轻量化便携设计",
      "高精度数字传感器",
      "可充电锂电池",
      "峰值保持与实时显示模式",
      "USB 数据导出",
    ],
    accessories: [
      "Hydraulic pump (manual)",
      "Hollow cylinder (30kN)",
      "Anchor adapters (ø6/8/10/12mm)",
      "Digital display unit",
      "Carrying case",
      "USB cable & software CD",
    ],
    accessoriesZh: [
      "手动液压泵",
      "空心千斤顶（30kN）",
      "锚栓适配器（ø6/8/10/12mm）",
      "数字显示单元",
      "携带箱",
      "USB 数据线及软件光盘",
    ],
    certifications: ["CE"],
  },
  {
    model: "HM-10T",
    slug: "hm-10t",
    capacity: "100 kN / 10 Ton",
    boltRange: "ø10–25mm",
    display: "Digital LCD",
    weight: "15 kg",
    dimensions: "450×300×200mm",
    image: "/images/products/hm-10t.svg",
    isBestSeller: true,
    features: [
      "Most popular model for construction QA",
      "Dual-range precision sensor",
      "Rechargeable lithium battery (8h runtime)",
      "Peak hold & real-time display modes",
      "USB data export with analysis software",
      "Overload protection",
    ],
    featuresZh: [
      "建筑工程质检最畅销型号",
      "双量程高精度传感器",
      "可充电锂电池（续航 8 小时）",
      "峰值保持与实时显示模式",
      "USB 数据导出及分析软件",
      "过载保护",
    ],
    accessories: [
      "Hydraulic pump (manual)",
      "Hollow cylinder (100kN)",
      "Anchor adapters (ø10/12/16/20/25mm)",
      "Digital display unit",
      "Carrying case",
      "USB cable & software CD",
      "Calibration certificate",
    ],
    accessoriesZh: [
      "手动液压泵",
      "空心千斤顶（100kN）",
      "锚栓适配器（ø10/12/16/20/25mm）",
      "数字显示单元",
      "携带箱",
      "USB 数据线及软件光盘",
      "校准证书",
    ],
    certifications: ["CE", "ISO 9001"],
  },
  {
    model: "HM-30T",
    slug: "hm-30t",
    capacity: "300 kN / 30 Ton",
    boltRange: "ø16–40mm",
    display: "Digital LCD",
    weight: "25 kg",
    dimensions: "520×350×250mm",
    image: "/images/products/hm-30t.svg",
    features: [
      "Heavy-duty industrial grade",
      "Triple-range precision sensor",
      "Rechargeable lithium battery (10h runtime)",
      "Peak hold, real-time & graph display modes",
      "USB & Bluetooth data export",
      "Overload protection & auto-shutoff",
    ],
    featuresZh: [
      "重型工业级",
      "三量程高精度传感器",
      "可充电锂电池（续航 10 小时）",
      "峰值保持、实时与图表显示模式",
      "USB 与蓝牙数据导出",
      "过载保护与自动关机",
    ],
    accessories: [
      "Hydraulic pump (manual/electric option)",
      "Hollow cylinder (300kN)",
      "Anchor adapters (ø16/20/25/32/40mm)",
      "Digital display unit",
      "Heavy-duty carrying case",
      "USB cable & software CD",
      "Calibration certificate",
    ],
    accessoriesZh: [
      "液压泵（手动/电动可选）",
      "空心千斤顶（300kN）",
      "锚栓适配器（ø16/20/25/32/40mm）",
      "数字显示单元",
      "重型携带箱",
      "USB 数据线及软件光盘",
      "校准证书",
    ],
    certifications: ["CE", "ISO 9001"],
  },
  {
    model: "HM-50T",
    slug: "hm-50t",
    capacity: "500 kN / 50 Ton",
    boltRange: "ø20–50mm",
    display: "Digital LCD with touchscreen",
    weight: "35 kg",
    dimensions: "600×400×300mm",
    image: "/images/products/hm-50t.svg",
    features: [
      "Industrial & infrastructure grade",
      "High-accuracy load cell (±0.5%)",
      "Touchscreen display with data logging",
      "USB, Bluetooth & WiFi data export",
      "Electric hydraulic pump compatible",
      "Overload & overheat protection",
    ],
    featuresZh: [
      "工业与基础设施级",
      "高精度传感器（±0.5%）",
      "触摸屏显示与数据记录",
      "USB、蓝牙与 WiFi 数据导出",
      "兼容电动液压泵",
      "过载与过热保护",
    ],
    accessories: [
      "Electric hydraulic pump",
      "Hollow cylinder (500kN)",
      "Anchor adapters (ø20/25/32/40/50mm)",
      "Touchscreen display unit",
      "Industrial transport case",
      "USB cable & software CD",
      "Calibration certificate",
    ],
    accessoriesZh: [
      "电动液压泵",
      "空心千斤顶（500kN）",
      "锚栓适配器（ø20/25/32/40/50mm）",
      "触摸屏显示单元",
      "工业运输箱",
      "USB 数据线及软件光盘",
      "校准证书",
    ],
    certifications: ["CE", "ISO 9001"],
  },
  {
    model: "HM-100T",
    slug: "hm-100t",
    capacity: "1000 kN / 100 Ton",
    boltRange: "ø25–80mm",
    display: "Digital LCD with touchscreen",
    weight: "55 kg",
    dimensions: "750×500×400mm",
    image: "/images/products/hm-100t.svg",
    features: [
      "Maximum capacity for heavy infrastructure",
      "Precision load cell (±0.3%)",
      "Touchscreen with advanced data analytics",
      "USB, Bluetooth, WiFi & cloud export",
      "Electric hydraulic pump with auto-stage",
      "Full safety interlock system",
    ],
    featuresZh: [
      "重型基础设施最大吨位",
      "高精度传感器（±0.3%）",
      "触摸屏高级数据分析",
      "USB、蓝牙、WiFi 与云端导出",
      "电动液压泵自动分级加载",
      "全安全联锁系统",
    ],
    accessories: [
      "Electric hydraulic pump with remote control",
      "Hollow cylinder (1000kN)",
      "Anchor adapters (ø25/32/40/50/63/80mm)",
      "Digital display unit",
      "Reinforced transport crate",
      "USB cable & software license",
      "Calibration certificate (ISO 17025)",
    ],
    accessoriesZh: [
      "电动液压泵（带遥控）",
      "空心千斤顶（1000kN）",
      "锚栓适配器（ø25/32/40/50/63/80mm）",
      "触摸屏显示单元",
      "加固运输木箱",
      "USB 数据线及软件授权",
      "校准证书（ISO 17025）",
    ],
    certifications: ["CE", "ISO 9001", "ISO 17025"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return products.map((p) => p.slug);
}

/** 根据 locale 返回对应语言的特点列表 */
export function getLocalizedFeatures(product: Product, locale: string): string[] {
  if (locale === "zh" && product.featuresZh?.length) {
    return product.featuresZh;
  }
  return product.features;
}

/** 根据 locale 返回对应语言的配件列表 */
export function getLocalizedAccessories(product: Product, locale: string): string[] {
  if (locale === "zh" && product.accessoriesZh?.length) {
    return product.accessoriesZh;
  }
  return product.accessories;
}
