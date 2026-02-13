export enum Services {
  Branding = "Branding",
  UX = "UI/UX Design",
  Motion = "Motion & Video",
  Other = "Other",
}

export const ServicesList = Object.values(Services);

export const ServicesOptions = {
  [Services.Branding]: [
    {
      label: "Brand Strategy",
      value: "Brand Strategy (品牌战略)",
    },
    {
      label: "LOGO Design",
      value: "LOGO Design (品牌标识)",
    },
  ],
  [Services.UX]: [
    {
      label: "AI Products & Robotics",
      value: "AI Products & Robotics (AI 产品与智能交互)",
    },
    {
      label: "SaaS & Enterprise Platforms",
      value: "SaaS & Enterprise Platforms (SaaS 与企业级后台)",
    },
    {
      label: "Web3 & DApp Interfaces",
      value: "Web3 & DApp Interfaces (Web3 与去中心化应用)",
    },
    {
      label: "Mobile App Experiences",
      value: "Mobile App Experiences (移动端应用体验)",
    },
    {
      label: "Landing Page & E-commerce",
      value: "Landing Page & E-commerce (沉浸式官网与电商)",
    },
  ],
  [Services.Motion]: [
    {
      label: "3D Motion & CGI Visuals",
      value: "3D Motion & CGI Visuals (3D 动态与 CGI 视觉)",
    },
    {
      label: "Product Explainers & Demos",
      value: "Product Explainers & Demos (产品演示与概念解析)",
    },
    {
      label: "UI Micro-interactions & Lottie",
      value: "UI Micro-interactions & Lottie (UI 微交互与动效交付)",
    },
    {
      label: "Brand & Identity Motion",
      value: "Brand & Identity Motion (品牌与识别系统动效)",
    },
    {
      label: "Commercials & Promo Videos",
      value: "Commercials & Promo Videos (商业宣传片与广告)",
    },
  ],
}

export enum CooperationModel {
  Subscription = "Subscription",
  Project = "Project",
}

export enum Timeline {
  LessThan2Weeks = "< 2 weeks",
  OneToThreeMonths = "1 - 3 months",
  ThreeToSixMonths = "3 - 6 months",
  SixPlusMonths = "6+ months",
}

export const TimelineOptions = [
  Timeline.LessThan2Weeks,
  Timeline.OneToThreeMonths,
  Timeline.ThreeToSixMonths,
  Timeline.SixPlusMonths,
] as const;

export enum Budget {
  UpTo6K = "≤ $6K",
  TenToTwentyK = "$10K-$20K",
  TwentyToFortyK = "$20K-$40K",
  FiftyToSixtyK = "$50K-$60K",
  Over100K = "> $100K",
}

export const BudgetOptions = [
  Budget.UpTo6K,
  Budget.TenToTwentyK,
  Budget.TwentyToFortyK,
  Budget.FiftyToSixtyK,
  Budget.Over100K,
] as const;