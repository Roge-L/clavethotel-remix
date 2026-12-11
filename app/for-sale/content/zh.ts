import type { SaleContent } from "./types";

/** Simplified Chinese. */
export const zh: SaleContent = {
  languageName: "中文",
  htmlLang: "zh-Hans",
  ogLocale: "zh_CN",
  fontStack:
    '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Noto Sans CJK SC", sans-serif',
  ogImage: "/sale/og-zh.jpg",
  ogImageAlt: "生意出售：加拿大萨省 Clavet 酒吧、汽车旅馆和酒类商店，24.8 万加元",
  shareCard: "/sale/share-zh.jpg",
  qrCode: "/sale/qr-zh.svg",

  title: "生意出售：萨斯卡通附近的酒吧、汽车旅馆和酒类商店，24.8 万加元",
  description:
    "一个生意，三项收入。年销售额约 200 万加元。距离萨斯卡通约 15 分钟车程。符合条件的买家可申请卖方融资。",
  forSale: "生意出售",
  cta: "索取完整资料",

  hero: {
    heading: "一次拥有酒吧、汽车旅馆和酒类商店",
    intro:
      "一个生意，三项收入。年销售额约 200 万加元。近期已翻新。距离萨斯卡通（Saskatoon）约 15 分钟车程。",
    photoAlt: "夕阳下的 Clavet Motor Inn",
  },
  price: {
    label: "要价",
    amount: "$248,000 加元",
    financing: "符合条件的买家可申请卖方融资",
  },

  numbers: {
    heading: "经营数字",
    items: [
      { value: "约 200 万加元", label: "年销售额" },
      { value: "约 17 万加元", label: "业主年收益（付租金前）" },
      { value: "超过 11 万加元", label: "自己经营的业主年收益（付租金后）" },
    ],
    disclaimer:
      "以上均为约数。符合条件的买家签署保密协议（NDA）后，可以收到完整的财务资料。",
  },
  streams: {
    heading: "一个地方，三项收入",
    intro: "三项生意一起出售。",
    items: [
      {
        id: "bar",
        name: "酒吧",
        detail:
          "大型酒吧，有舞池、VLT 博彩游戏机、台球桌、街机游戏和户外露台。",
      },
      { id: "motel", name: "汽车旅馆", detail: "10 间以上客房，提供完整的住宿服务。" },
      { id: "liquor", name: "酒类商店", detail: "约 2 年前新建。" },
    ],
    photoAlts: {
      bar: "酒吧里的台球桌",
      motel: "换了新床和新家具的客房",
      liquor: "酒类商店",
    },
  },
  deal: {
    heading: "买下生意，租用场地",
    intro: "土地和房屋不出售。",
    terms: [
      { label: "要价", value: "$248,000 加元" },
      {
        label: "融资",
        value: "符合条件的买家可申请卖方融资（Vendor Take-Back）",
      },
      { label: "租金", value: "每月 $5,000 加元" },
      { label: "租期", value: "5 年" },
      {
        label: "续租",
        value: "按市场租金续租，由独立评估师评定，涨幅最多 15%。",
      },
    ],
  },
  upgrades: {
    heading: "近期翻新",
    items: [
      "酒类商店约 2 年前新建",
      "酒吧全部换了新地板",
      "客房换了新床和新家具",
      "酒吧洗手间正在陆续翻新",
      "近几年陆续更新水电等设施",
    ],
    photoAlt: "酒吧的新地板",
  },
  location: {
    heading: "位置",
    detail:
      "萨斯喀彻温省（萨省）Clavet，16 号公路旁，萨斯卡通以东约 15 分钟车程。",
  },
  buyers: {
    heading: "适合您吗？",
    items: [
      {
        name: "想自己当老板",
        detail: "您住在加拿大，有一些积蓄，想为自己工作，换一种生活方式。",
      },
      {
        name: "已经在做这一行",
        detail: "您已经在经营酒吧、旅馆或其他服务业生意，想再开一家。",
      },
    ],
  },
  steps: {
    heading: "怎么开始",
    items: [
      "填写下面的表格。",
      "签署保密协议（NDA），保护双方的隐私。",
      "符合条件的买家会收到完整的财务资料。",
    ],
  },

  form: {
    heading: "索取完整资料",
    intro: "请简单介绍一下您自己，大约需要 2 分钟。",
    labels: {
      name: "姓名",
      email: "电子邮箱",
      phone: "电话",
      location: "您住在哪里？",
      residency: "您是加拿大公民或永久居民（PR）吗？",
      funds: "您可用于投资的资金有多少？",
      experience: "您有酒店、餐饮或酒吧经验吗？",
      experienceNote: "请简单介绍",
      timeline: "您打算什么时候购买？",
      nda: "保密协议（NDA）",
    },
    locationHint: "城市和省份",
    hospitalityNote: "例如：做过 3 年酒吧经理",
    yes: "是",
    no: "否",
    choose: "请选择",
    optional: "选填",
    funds: {
      under_50k: "5 万加元以下",
      "50k_100k": "5 万至 10 万加元",
      "100k_150k": "10 万至 15 万加元",
      "150k_250k": "15 万至 25 万加元",
      over_250k: "25 万加元以上",
    },
    timeline: {
      now: "越快越好",
      "3_months": "3 个月内",
      "6_months": "3 至 6 个月",
      "12_months": "6 至 12 个月",
      looking: "目前只是了解一下",
    },
    nda: "我同意在收到任何财务资料之前签署保密协议（NDA）。",
    privacy: "您的信息只用于与您联系本次出售事宜。",
    submit: "提交",
    sending: "正在提交…",
    fixErrors: "请检查标红的项目。",
    sendFailed: "提交失败。请再试一次，或发邮件至",
    errors: {
      required: "请填写此项。",
      email: "请填写正确的电子邮箱。",
      phone: "请填写正确的电话号码。",
      choose: "请选择一项。",
      nda: "请勾选此项以继续。",
      tooLong: "内容太长，请缩短。",
    },
  },
  thanks: {
    title: "已收到您的申请",
    heading: "谢谢，我们已收到您的申请。",
    body: "我们会与您联系，下一步是签署保密协议（NDA）。",
    back: "返回出售页面",
  },
  share: {
    label: "分享本页",
    copied: "链接已复制",
    picture: "保存分享图片",
  },
  teaser: {
    link: "一页简介（可打印）",
    title: "一页简介：酒吧、汽车旅馆和酒类商店出售",
    print: "打印或保存为 PDF",
    back: "返回出售页面",
    scan: "扫码索取完整资料",
  },
  stay: "旅馆照常营业，欢迎订房",
};
