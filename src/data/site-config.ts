export const siteConfig = {
  name: "PullMeter",  // 品牌名不翻译
  tagline: "Professional Pull Test Equipment",
  taglineZh: "专业拉拔测试设备",
  description:
    "PullMeter manufactures anchor bolt pull-out testers for construction, bridge inspection, and industrial quality assurance. ISO 9001 certified, factory direct, global shipping.",
  descriptionZh:
    "PullMeter 专业制造锚栓拉拔测试仪，用于建筑、桥梁检测和工业质量保证。ISO 9001 认证，工厂直销，全球发货。",
  url: "https://pullmeter.com",
  email: "sales@pullmeter.com",
  phone: "+86-XXX-XXXXXXX",
  whatsapp: "+86XXXXXXXXXXX",
  address: {
    street: "",
    city: "",
    country: "China",
  },
} as const;

/** 根据 locale 返回对应的 tagline 和 description */
export function getSiteConfig(locale: string) {
  const isZh = locale === "zh";
  return {
    ...siteConfig,
    tagline: isZh ? siteConfig.taglineZh : siteConfig.tagline,
    description: isZh ? siteConfig.descriptionZh : siteConfig.description,
  };
}
