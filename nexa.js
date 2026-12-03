/**
 * Nexa Ecosystem Product Catalog & Ad Feed (nexa.io.vn)
 * Hosted at: https://github.com/Nexa-Limited/Nexa-Studio-Ayg-Public
 * Consumed by Nexa Studio Ayg (Rust backend + HomePromoCard.vue).
 * All external navigation goes through Tauri's `promo_open_url` allowlist by `targetId`.
 */

// <NEXA_DATA_JSON>
const NEXA_DATA = {
  "schemaVersion": 2,
  "feedId": "nexa-io-vn-2026",
  "ecosystem": {
    "brand": "Nexa Software",
    "website": "https://nexa.io.vn",
    "pricingUrl": "https://nexa.io.vn/pricing",
    "downloadUrl": "https://nexa.io.vn/download",
    "aboutUrl": "https://nexa.io.vn/about",
    "wikiUrl": "https://wiki.nexa.io.vn",
    "supportUrl": "https://nexa.io.vn/support",
    "trustBadges": [
      "100% Zero Bloatware",
      "VirusTotal 0/70",
      "EV Code Signed"
    ]
  },
  "products": [
    {
      "id": "nexadns",
      "shortName": "NexaDNS",
      "name": "NexaDNS",
      "targetId": "nexa_dns",
      "url": "https://nexa.io.vn/dns",
      "pricing": {
        "vi": "Miễn phí trọn đời • Pro từ 25.000đ/tháng",
        "en": "Free Forever • Pro from 25k VND/mo"
      },
      "highlights": {
        "vi": [
          "Định tuyến Anycast BGP nội địa VN < 5ms",
          "Chặn 99.8% quảng cáo, tracker & web lừa đảo",
          "Mã hóa DoH / DoT / DoQ • Cài đặt 1-chạm"
        ],
        "en": [
          "Sub-5ms Anycast BGP edge nodes in Vietnam",
          "Blocks 99.8% of ads, trackers & phishing",
          "DoH / DoT / DoQ encryption • 1-tap zero-app setup"
        ]
      },
      "copy": {
        "vi": {
          "title": "NexaDNS — Lá chắn DNS đám mây Anycast < 5ms & Chặn 99.8% Ads",
          "body": "Bảo vệ mọi thiết bị qua DoH/DoT/DoQ với cụm máy chủ Hà Nội, Đà Nẵng, TP.HCM độ trễ < 5ms. Miễn phí 300.000 truy vấn/tháng hoặc Pro không giới hạn từ 25k/tháng.",
          "cta": "Cấu hình NexaDNS"
        },
        "en": {
          "title": "NexaDNS — Sub-5ms Anycast DNS Shield & 99.8% Ad/Malware Blocking",
          "body": "Encrypted DoH/DoT/DoQ DNS protection with Vietnam edge PoPs (< 5ms). Free forever tier (300k queries/mo) or unlimited Pro from 25k/mo with 1-tap device profiles.",
          "cta": "Explore NexaDNS"
        }
      }
    }
  ]
};
// </NEXA_DATA_JSON>

export const NEXA_ECOSYSTEM = Object.freeze(NEXA_DATA.ecosystem);
export const NEXA_PRODUCTS = Object.freeze(NEXA_DATA.products);

export const NEXA_PROMO_FEED = Object.freeze({
  schemaVersion: NEXA_DATA.schemaVersion,
  feedId: NEXA_DATA.feedId,
  website: NEXA_DATA.ecosystem.website,
  campaigns: NEXA_PRODUCTS.map((product) => ({
    id: `nexa-io-vn-${product.id}-2026`,
    productId: product.id,
    shortName: product.shortName,
    kind: 'sponsored',
    targetId: product.targetId,
    pricing: product.pricing,
    highlights: product.highlights,
    copy: product.copy,
  })),
});

export function getNexaProducts(locale = 'vi') {
  const lang = locale === 'en' ? 'en' : 'vi';
  return NEXA_PRODUCTS.map((item) => ({
    id: item.id,
    shortName: item.shortName,
    name: item.name,
    targetId: item.targetId,
    url: item.url,
    pricing: item.pricing[lang],
    highlights: item.highlights[lang],
    ...item.copy[lang],
  }));
}

export function getPromoFeed() {
  return NEXA_PROMO_FEED;
}

export default {
  ecosystem: NEXA_ECOSYSTEM,
  products: NEXA_PRODUCTS,
  campaigns: NEXA_PROMO_FEED.campaigns,
  getNexaProducts,
  getPromoFeed,
};
