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
      "id": "ndm",
      "shortName": "NDM",
      "name": "Nexa Download Manager",
      "targetId": "nexa_ndm",
      "url": "https://nexa.io.vn/download-manager",
      "pricing": {
        "vi": "Dùng thử 30 ngày • Pro từ 20.000đ/tháng",
        "en": "30-Day Trial • Pro from 20k VND/mo"
      },
      "highlights": {
        "vi": [
          "Tăng tốc tải đa luồng 32 phân đoạn (10x)",
          "Tự động bắt link video 4K/8K & HLS m3u8",
          "Smart Resume & hỗ trợ P2P/BitTorrent"
        ],
        "en": [
          "32-segment multi-thread acceleration (10x)",
          "Smart 4K/8K DASH & HLS m3u8 stream capture",
          "Smart Resume & P2P/BitTorrent support"
        ]
      },
      "copy": {
        "vi": {
          "title": "Nexa Download Manager — Tăng tốc tải 32 phân đoạn & Bắt link 4K",
          "body": "Phân mảnh tệp tin đa luồng thông minh tăng tốc tới 10x, tự động bắt video 4K/8K, khôi phục kết nối khi rớt mạng và hỗ trợ BitTorrent. Dùng thử 30 ngày • Gói Pro từ 20k/tháng.",
          "cta": "Chi tiết NDM"
        },
        "en": {
          "title": "Nexa Download Manager — 32-Segment Acceleration & 4K Capture",
          "body": "Split downloads into 32 parallel segments for up to 10x speed, capture 4K/8K streams across 1,000+ sites, auto-resume dropped links, and download P2P/BitTorrent. 30-day trial • Pro from 20k/mo.",
          "cta": "Explore NDM"
        }
      }
    },
    {
      "id": "nox",
      "shortName": "NOX",
      "name": "Nexa Optimizer",
      "targetId": "nexa_optimizer",
      "url": "https://nexa.io.vn/optimizer",
      "pricing": {
        "vi": "Dùng thử 30 ngày • Pro từ 25.000đ/tháng",
        "en": "30-Day Trial • Pro from 25k VND/mo"
      },
      "highlights": {
        "vi": [
          "Triệt tiêu độ trễ DPC/ISR Latency < 0.9ms",
          "Auto RAM Standby Purger & khóa Timer 0.500ms",
          "Tạo điểm khôi phục Safe VSS & 0% Bloatware"
        ],
        "en": [
          "Reduce DPC/ISR Latency below 0.9ms",
          "Auto Standby RAM Purger & 0.500ms Timer lock",
          "Safe VSS Restore Point & 0% Bloatware"
        ]
      },
      "copy": {
        "vi": {
          "title": "Nexa Optimizer — Triệt tiêu độ trễ Windows & DPC Latency < 0.9ms",
          "body": "Tinh chỉnh chuyên sâu nhân Windows cho game thủ và lập trình viên: dọn RAM Standby tự động, khóa Timer Resolution 0.500ms, gỡ bloatware và tạo Safe VSS Restore Point.",
          "cta": "Chi tiết Optimizer"
        },
        "en": {
          "title": "Nexa Optimizer — Windows Kernel Tuning & DPC Latency < 0.9ms",
          "body": "Deep Windows optimization for gamers and developers: automatic Standby RAM purging, 0.500ms Timer Resolution lock, bloatware removal, and Safe VSS Restore Points.",
          "cta": "Explore Optimizer"
        }
      }
    },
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
    },
    {
      "id": "combo",
      "shortName": "Combo -20%",
      "name": "Combo Nexa & Student Pro",
      "targetId": "nexa_pricing",
      "url": "https://nexa.io.vn/pricing",
      "pricing": {
        "vi": "Combo 600.000đ/năm (-20%) • Sinh viên .edu.vn 0đ",
        "en": "Combo 600k VND/yr (-20%) • .edu.vn Students Free"
      },
      "highlights": {
        "vi": [
          "Combo 1 năm: NDM Pro + NOX Pro + NexaDNS Pro",
          "Tiết kiệm 150.000đ (600k thay vì 750k)",
          "Sinh viên .edu.vn: Miễn phí 1 tháng trọn bộ Pro"
        ],
        "en": [
          "1-Year Combo: NDM Pro + NOX Pro + NexaDNS Pro",
          "Save 20% (600k instead of 750k VND/year)",
          ".edu.vn Students: 1 month full Pro bundle free"
        ]
      },
      "copy": {
        "vi": {
          "title": "Combo Nexa Pro tiết kiệm 20% & Miễn phí 1 tháng cho Sinh viên",
          "body": "Sở hữu trọn bộ NDM Pro, NOX Pro và NexaDNS Pro chỉ 600.000đ/năm (tiết kiệm 150.000đ) hoặc đăng ký miễn phí 100% tháng đầu với email sinh viên .edu.vn tại nexa.io.vn.",
          "cta": "Xem bảng giá"
        },
        "en": {
          "title": "Nexa Pro Combo (20% Off) & Free 1-Month Student Bundle (.edu.vn)",
          "body": "Get NDM Pro, NOX Pro, and NexaDNS Pro together for 600k VND/year (save 20%), or claim 1 month free with a .edu.vn university email at nexa.io.vn.",
          "cta": "View Pricing"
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
