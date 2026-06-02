export interface Application {
  title: string;
  titleZh: string;
  icon: string; // emoji，不翻译
  description: string;
  descriptionZh: string;
  image: string;
  useCases: string[];
  useCasesZh: string[];
}

export const applications: Application[] = [
  {
    title: "Construction",
    titleZh: "建筑施工",
    icon: "🏗️",
    description:
      "On-site testing of post-installed anchors in concrete structures. Verify that anchor bolts meet design load requirements before signing off on structural work.",
    descriptionZh:
      "在混凝土结构中现场测试后置锚栓。在结构验收前验证锚栓是否达到设计荷载要求。",
    image: "/images/applications/construction.svg",
    useCases: [
      "Post-installed anchor verification on high-rise buildings",
      "Curtain wall fixing pull-out tests",
      "Handrail & balustrade anchor testing",
      "Precast concrete connection testing",
    ],
    useCasesZh: [
      "混凝土锚栓拉拔测试",
      "钢筋植筋检测",
      "幕墙预埋件检测",
      "结构加固验收",
    ],
  },
  {
    title: "Bridge Inspection",
    titleZh: "桥梁检测",
    icon: "🌉",
    description:
      "Routine and special inspection of bridge bearings, expansion joints, and structural anchors. Ensure long-term safety of critical infrastructure.",
    descriptionZh:
      "对桥梁锚固系统进行定期安全检测。通过现场拉拔测试预防结构失效，确保公共安全。",
    image: "/images/applications/bridge.svg",
    useCases: [
      "Bridge bearing anchor testing",
      "Expansion joint bolt verification",
      "Stay cable anchor pull-out tests",
      "Seismic retrofit anchor validation",
    ],
    useCasesZh: [
      "桥墩锚栓检测",
      "护栏立柱测试",
      "支座锚固验证",
      "桥梁加固后评估",
    ],
  },
  {
    title: "Laboratory & QA",
    titleZh: "实验室与质检",
    icon: "🔬",
    description:
      "Controlled laboratory testing for material research, product development, and quality assurance programs. Generate certified test reports.",
    descriptionZh:
      "在实验室环境中进行受控拉拔测试，用于产品研发、质量控制和认证测试。",
    image: "/images/applications/lab.svg",
    useCases: [
      "Anchor bolt manufacturer QA testing",
      "Construction material research",
      "Adhesive anchor performance studies",
      "Third-party inspection & certification",
    ],
    useCasesZh: [
      "锚栓产品出厂检测",
      "第三方质检认证",
      "新产品研发测试",
      "高校科研实验",
    ],
  },
  {
    title: "Industrial",
    titleZh: "工业维护",
    icon: "🏭",
    description:
      "Factory acceptance testing, equipment installation verification, and routine maintenance inspection in industrial facilities.",
    descriptionZh:
      "对工厂设备基础、重型机械锚固和工业结构进行日常维护检测。",
    image: "/images/applications/industrial.svg",
    useCases: [
      "Heavy machinery foundation anchor testing",
      "Storage tank anchor bolt verification",
      "Pipeline support fixing tests",
      "Factory acceptance & commissioning",
    ],
    useCasesZh: [
      "设备基础螺栓检测",
      "重型机械锚固验证",
      "钢结构连接检测",
      "核电站/化工厂特种检测",
    ],
  },
];

/** 根据 locale 返回对应语言的应用数据 */
export function getLocalizedApp(app: Application, locale: string): Application {
  const isZh = locale === "zh";
  return {
    ...app,
    title: isZh && app.titleZh ? app.titleZh : app.title,
    description: isZh && app.descriptionZh ? app.descriptionZh : app.description,
    useCases: isZh && app.useCasesZh?.length ? app.useCasesZh : app.useCases,
  };
}
