/**
 * @typedef {Object} ProjectInfo
 * @property {string} address
 * @property {string} year
 */

/**
 * @typedef {Object} Project
 * @property {string} slug
 * @property {string} title
 * @property {string} thumbnail
 * @property {ProjectInfo} info
 * @property {(string | null)[]} images  `null` = photo not sent yet → rendered as a grey cell
 */

/** @type {Project[]} */
export const projects = [
  {
    slug: "ly-house",
    title: "Ly house",
    thumbnail: "/hotlink-ok/house-placeholder-1.png",
    info: {
      address: "02 Trần Nguyên Hãn, Nha Trang, Khánh Hòa.",
      year: "2024"
    },
    images: [
      null,
      "/hotlink-ok/house-placeholder-1.png",
      "/hotlink-ok/house-placeholder-2.png",
      "/hotlink-ok/house-placeholder-4.png",
      "/hotlink-ok/house-placeholder-1.png",
      "/hotlink-ok/house-placeholder-2.png",
      "/hotlink-ok/house-placeholder-3.png",
      "/hotlink-ok/house-placeholder-4.png"
    ]
  },
  {
    slug: "phong-house",
    title: "Phong's House",
    thumbnail: "/hotlink-ok/house-placeholder-4.png",
    info: {
      address: "93/10 No Trang Long, Binh Loi Trung Ward, Ho Chi Minh City, Viet Nam",
      year: "2023"
    },
    images: [
      "/hotlink-ok/house-placeholder-1.png",
      "/hotlink-ok/house-placeholder-2.png",
      "/hotlink-ok/house-placeholder-3.png",
      "/hotlink-ok/house-placeholder-4.png",
      "/hotlink-ok/house-placeholder-1.png",
      "/hotlink-ok/house-placeholder-2.png",
      "/hotlink-ok/house-placeholder-3.png",
      "/hotlink-ok/house-placeholder-4.png"
    ]
  },
  {
    slug: "kim-vy-jewelry",
    title: "Kim Vy Jewelry",
    thumbnail: "/hotlink-ok/house-placeholder-2.png",
    info: {
      address: "12 Quốc Hương, Thảo Điền, Quận 2, Tp. Thủ Đức.",
      year: "2023"
    },
    images: [
      "/hotlink-ok/house-placeholder-1.png",
      "/hotlink-ok/house-placeholder-2.png",
      "/hotlink-ok/house-placeholder-3.png",
      "/hotlink-ok/house-placeholder-4.png",
      "/hotlink-ok/house-placeholder-1.png",
      "/hotlink-ok/house-placeholder-2.png"
    ]
  }
];

/**
 * Grey "coming soon" tiles shown after the real projects on /project/ —
 * slots for works the studio has not sent photos for yet.
 * 6 → two full rows on the 3-column desktop grid (the last one is hidden on
 * the 2-column phone grid so rows stay even).
 */
export const upcomingProjectSlots = 6;
