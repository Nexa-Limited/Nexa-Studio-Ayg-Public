# Nexa Studio Ayg

**Nexa Studio Ayg** là ứng dụng desktop hiệu năng cao được xây dựng bằng **Rust**, **Tauri v2** và **Vue 3** (giao diện **Nexa Emerald `#2CC84E`**), đóng vai trò trạm điều phối **BYOM Gateway**, quản lý **OAuth Pool**, định tuyến model và cầu nối **Antigravity** trên máy cục bộ.

---

## Tính năng chính

- **Loopback AI Gateway (`127.0.0.1:24180`)**:
  - Cung cấp cổng API cục bộ tương thích **OpenAI**, **Gemini** và **CloudCode** với SSE streaming, xoay vòng API key (`gateway_rotate_key`), giới hạn RPM/luồng đồng thời và Circuit Breakers.
- **Kết nối đa nhà cung cấp & CLI cục bộ**:
  - Quản lý API HTTP Providers (OpenAI Responses/Chat, Anthropic, Gemini) cùng các Coding CLI & Agent qua **ACP Registry** (Codex, Claude, OpenCode, Cursor, Grok, Kiro...) và dịch vụ local (Ollama, LM Studio...).
  - Tự động quét model, cấu hình tham số chi tiết (`contextWindow`, `maxOutputTokens`, `temperature`, `topP`, `topK`, `thinkingMode`, `reasoningEffort`, `thinkingBudget`).
- **ChatGPT OAuth Pool & Hạn mức**:
  - Đăng nhập nhiều tài khoản qua **Sign in with ChatGPT (SIWC)** / **Codex OAuth (PKCE)**, hỗ trợ chiến lược xoay vòng `fill-first` và `round-robin`, giới hạn sticky và khóa model theo tài khoản.
- **Tích hợp Antigravity 1-Click**:
  - Cài đặt plugin & MCP server (`nexa-studio-telemetry`), đồng bộ cài đặt gateway và khởi chạy / reset **Antigravity** trực tiếp từ Trang chủ.
- **Thử nghiệm & Giám sát thời gian thực**:
  - **Playground** streaming trực tiếp qua Tauri Channel, **Activity Log** theo dõi độ trễ / TTFT / cache hit, và **Usage Telemetry** thống kê lưu lượng theo provider, model và tài khoản OAuth.
- **Bảo mật & Đóng gói Portable 1 file `.exe`**:
  - Kiểm soát IPC qua `require_local_main` và `main-capability`, CSP khóa chặt (`script-src 'self'`), `unwrap_used`/`expect_used = "deny"`, strip symbols, fat LTO, Control Flow Guard và remapping đường dẫn biên dịch.

---

## Cấu trúc thư mục

### `nexa-studio-ayg/`
- `readme.md` — Tài liệu giới thiệu **Nexa Studio Ayg**.
- `nexa.js` — Module dữ liệu sản phẩm và chiến dịch quảng cáo từ hệ sinh thái **Nexa (`https://nexa.io.vn`)**, được tích hợp trực tiếp vào banner quảng cáo tại Trang chủ của `nexa-studio-rust`.

### `nexa-studio-rust/`
- `crates/nexa-core` — Kiểu dữ liệu lõi, cấu trúc lỗi IPC, năng lực model và phiên ACP.
- `crates/nexa-engine` — Bộ máy quản lý provider, OAuth pool, routing/fallback, telemetry và tích hợp Antigravity.
- `crates/nexa-compat` — Loopback Gateway (OpenAI / Gemini / CloudCode) và admin API.
- `crates/nexa-cli` — Gateway headless, MCP server và quản lý background service.
- `src-tauri/` — Vỏ desktop Tauri v2, system tray, IPC commands và allowlist mở liên kết ngoài.
- `src/` — Giao diện Vue 3 + Pinia + Tailwind CSS (hỗ trợ **EN / VI**, **System / Light / Dark**).

---

## Build & Kiểm thử (`nexa-studio-rust`)

```powershell
# Kiểm tra TypeScript + build frontend
npm run build

# Chạy toàn bộ unit & integration tests của Rust workspace
cargo test --workspace

# Đóng gói thành 1 file portable duy nhất cho Windows
npm run build:portable:win
```

Tệp thực thi sau khi build nằm tại:
`nexa-studio-rust/release-portable/nexa-studio-desktop.exe`
