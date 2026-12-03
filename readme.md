# Nexa Studio Ayg

**Nexa Studio Ayg** là ứng dụng desktop hiệu năng cao đóng vai trò trạm điều phối **Nexa Gateway**, quản lý **OAuth Pool**, định tuyến model và cầu nối **Antigravity** trên máy cục bộ.

---

## Nhà phát triển

- **Đội ngũ phát triển**: **Nexa Team** ([Nexa Software](https://nexa.io.vn))
- **Trang chủ**: https://nexa.io.vn
- **Tài liệu & Wiki**: https://wiki.nexa.io.vn
- **Trung tâm hỗ trợ**: https://nexa.io.vn/support
- **Mã nguồn & Ad Feed công khai**: https://github.com/Nexa-Limited/Nexa-Studio-Ayg-Public
- **Cộng đồng**: [Facebook](https://facebook.com/nexa.software) · [Telegram](https://t.me/nexa_discussion)


## Tính năng chính

- **Loopback AI Gateway**:
  - Cung cấp cổng API cục bộ tương thích **OpenAI**, **Gemini** và **Claude** với SSE streaming, xoay vòng API key (`gateway_rotate_key`), giới hạn RPM/luồng đồng thời và Circuit Breakers.
- **Kết nối đa nhà cung cấp & CLI cục bộ**:
  - Quản lý API HTTP Providers (OpenAI Responses/Chat, Anthropic, Gemini) cùng các Coding CLI & Agent qua **ACP Registry** (Codex, Claude, OpenCode, Cursor, Grok, Kiro...) và dịch vụ local (Ollama, LM Studio...).
  - Tự động quét model, cấu hình tham số chi tiết (`contextWindow`, `maxOutputTokens`, `temperature`, `topP`, `topK`, `thinkingMode`, `reasoningEffort`, `thinkingBudget`).
- **ChatGPT OAuth Pool & Hạn mức**:
  - Đăng nhập nhiều tài khoản qua **Sign in with ChatGPT (SIWC)** / **Codex OAuth (PKCE)**, hỗ trợ chiến lược xoay vòng `fill-first` và `round-robin`, giới hạn sticky và khóa model theo tài khoản.
- **Thử nghiệm & Giám sát thời gian thực**:
  - **Playground** streaming trực tiếp qua Tauri Channel, **Activity Log** theo dõi độ trễ / TTFT / cache hit, và **Usage Telemetry** thống kê lưu lượng theo provider, model và tài khoản OAuth.
- **Bảo mật & Đóng gói Portable 1 file `.exe`**:
  - Kiểm soát IPC qua `require_local_main` và `main-capability`, CSP khóa chặt (`script-src 'self'`), `unwrap_used`/`expect_used = "deny"`, strip symbols, fat LTO, Control Flow Guard và remapping đường dẫn biên dịch.

---

## Nhà phát triển

- **Đội ngũ phát triển**: **Nexa Team** ([Nexa Software](https://nexa.io.vn))
- **Trang chủ**: https://nexa.io.vn
- **Tài liệu & Wiki**: https://wiki.nexa.io.vn
- **Trung tâm hỗ trợ**: https://nexa.io.vn/support
- **Mã nguồn & Ad Feed công khai**: https://github.com/Nexa-Limited/Nexa-Studio-Ayg-Public
- **Cộng đồng**: [Facebook](https://facebook.com/nexa.software) · [Telegram](https://t.me/nexa_discussion)


