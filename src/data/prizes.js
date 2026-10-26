/**
 * @typedef {Object} PrizePerson
 * @property {string} name
 * @property {string} [nameJa]
 */

/**
 * @typedef {Object} PrizeFact
 * @property {string} label
 * @property {string} value
 */

/**
 * @typedef {Object} PrizeSource
 * @property {string} label
 * @property {string} url
 */

/**
 * @typedef {Object} Prize
 * @property {string} slug
 * @property {string} award
 * @property {string} [awardJa]
 * @property {string} competition
 * @property {string} [competitionJa]
 * @property {string} edition
 * @property {string} year
 * @property {string} theme
 * @property {PrizePerson[]} members
 * @property {string} organization
 * @property {string} image
 * @property {string} imageMobile
 * @property {string} imageFullHd
 * @property {string} image2k
 * @property {string} imageAlt
 * @property {string} imageCaption
 * @property {PrizeFact[]} facts
 * @property {string} description
 * @property {PrizeSource[]} sources
 */

/** @type {Prize[]} */
export const prizes = [
  {
    slug: "central-glass-43rd",
    award: "Merit Award",
    awardJa: "入選",
    competition: "Central Glass International Architectural Design Competition",
    competitionJa: "セントラル硝子国際建築設計競技 · 第43回",
    edition: "43rd",
    year: "2008",
    theme: "世界遺産と共生する建築 — Kiến trúc cộng sinh với Di sản Thế giới",
    members: [
      { name: "Nguyen Quoc Anh", nameJa: "グェン・クォック・アイン" },
      { name: "La Chen Hieu", nameJa: "ラ・チェン・ヒエウ" },
    ],
    organization:
      "Giao Nam Construction and Design Consultation Company Limited, Viet Nam",
    image: "/hotlink-ok/prize-central-glass-43rd.png",
    /* AI-upscaled (Real-ESRGAN) variants — served via srcset per screen resolution */
    imageMobile: "/hotlink-ok/prize-central-glass-43rd-mobile.webp",
    imageFullHd: "/hotlink-ok/prize-central-glass-43rd-fullhd.webp",
    image2k: "/hotlink-ok/prize-central-glass-43rd-2k.webp",
    imageAlt:
      "Bảng phương án đoạt giải: sơ đồ quy hoạch ven sông và phối cảnh dãy nhà phố mái dốc bên mặt nước",
    imageCaption: "Bảng phương án đoạt giải — bấm để phóng to",
    facts: [
      { label: "Chấm giải", value: "06/08/2008" },
      { label: "Lễ trao giải", value: "20/09/2008" },
      {
        label: "Tổng số bài dự thi",
        value: "733 bài (trong đó 254 bài từ nước ngoài)",
      },
      { label: "Cơ cấu giải 入選", value: "6 giải — mỗi giải 100.000 JPY" },
      { label: "Chủ tịch giám khảo", value: "KTS Toyo Ito (伊東豊雄)" },
      {
        label: "Hội đồng giám khảo",
        value:
          "Kengo Kuma, Riken Yamamoto, Satoshi Okamoto (Kume Sekkei), Kiyoshi Sakurai (Nikken Sekkei), Taro Ashihara",
      },
    ],
    description:
      "Phương án đoạt giải 入選 (Merit Award) — một trong 6 giải của cuộc thi Thiết kế Kiến trúc Quốc tế Central Glass lần thứ 43 (Nhật Bản, 2008), vượt qua 733 bài dự thi từ khắp thế giới.\n\nĐồ án đề xuất cấu trúc cư trú ven sông: dãy nhà phố mái dốc bám theo mặt nước, kế thừa không gian sông nước truyền thống — đặt trong đối thoại với chủ đề của cuộc thi: kiến trúc cộng sinh với Di sản Thế giới.",
    sources: [
      {
        label: "第43回の受賞作品 (2008) — cgco.co.jp",
        url: "https://www.cgco.co.jp/kyougi/archive/43rd/",
      },
      {
        label: "過去の受賞作品 — Central Glass Competition Archive",
        url: "https://www.cgco.co.jp/kyougi/archive/",
      },
    ],
  },
];
