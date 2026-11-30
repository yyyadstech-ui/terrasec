# TerraSec Consultancy — DNS 最终检查（给技术人员）

**域名：** `terrasecconsultancy.com`  
**DNS：** Cloudflare  
**托管：** GitHub Pages（`yyyadstech-ui.github.io`）  
**GitHub 仓库：** `https://github.com/yyyadstech-ui/terrasec`

---

## 当前状态（2026-11-30 检查）

- `https://terrasecconsultancy.com/`：**200，网站已正常打开**
- `https://www.terrasecconsultancy.com/`：**200，能打开**
- GitHub Pages 自定义域名：**已绑定**
- 仓库根目录：**已添加 `CNAME` 文件**
- 站点内容：27 个页面，全部可访问

**不要重新添加 A / AAAA / CNAME 记录。** 当前的站点记录已经指向 GitHub Pages，重新添加会中断网站。

---

## 还需要处理的两项（Cloudflare 设置）

### 1. 强制 HTTPS

Cloudflare 控制台：

**SSL/TLS → Edge Certificates → Always Use HTTPS → 开启（On）**

目前 `http://terrasecconsultancy.com/` 可能返回 502 或仍走 HTTP；开启后所有 HTTP 请求会自动跳到 HTTPS。

### 2. `www` 跳转到主域名

在 Cloudflare 添加一条 **Redirect Rule（重定向规则）**：

- **When incoming requests match：** Hostname equals `www.terrasecconsultancy.com`
- **Then：** Static redirect
- **URL：** `https://terrasecconsultancy.com/$1`
- **Status code：** `301`
- **Preserve query string：** 开启

这样 `https://www.terrasecconsultancy.com/privacy-policy.html` 会跳到 `https://terrasecconsultancy.com/privacy-policy.html`。

如果不想用 Redirect Rule，也可以在 Cloudflare 的 **Rules → Redirect Rules** 中创建同样的规则；不要用“页面规则”做临时跳转。

### 3. 建议的 SSL/TLS 模式

**SSL/TLS → Overview → Encryption mode：Full (strict)**

如果 Cloudflare 当前是 Flexible，请改成 Full (strict)。GitHub Pages 的源站支持 HTTPS，Full (strict) 可以避免“浏览器到 Cloudflare 是 HTTPS、Cloudflare 到源站是 HTTP”的混合链路。

---

## 不要改动的内容

- 不要删除 MX 记录（邮箱收信）
- 不要删除 SPF、DKIM、DMARC 等 TXT 记录
- 不要删除 `_github-pages-challenge-*` 开头的 TXT 记录（如果后续出现）
- 不要删除仓库根目录的 `CNAME` 文件
- 不要把 `www` 指向其他网站
- 不要在 GitHub Pages 里点击 “Enforce HTTPS” 直到 Cloudflare 代理关闭；当前 GitHub 显示 `https_enforced=false` 是因为 Cloudflare 代理隐藏了源站，Cloudflare 自己的证书已经在提供 HTTPS，不影响访问

---

## 验证命令

```powershell
# 主域名 HTTPS
curl.exe -I https://terrasecconsultancy.com/

# www 应该 301 到主域名 HTTPS
curl.exe -I https://www.terrasecconsultancy.com/

# HTTP 应该 301 到 HTTPS
curl.exe -I http://terrasecconsultancy.com/
```

预期：

```text
https://terrasecconsultancy.com/                 200
https://www.terrasecconsultancy.com/             301 -> https://terrasecconsultancy.com/
http://terrasecconsultancy.com/                  301 -> https://terrasecconsultancy.com/
```

---

## 给技术人员的复制版

```text
Domain: terrasecconsultancy.com
DNS: Cloudflare
Hosting: GitHub Pages (repo: yyyadstech-ui/terrasec)
Current status: HTTPS apex and www both return 200. Do NOT change existing A/AAAA/CNAME records.

Remaining Cloudflare tasks:
1) SSL/TLS -> Edge Certificates -> Always Use HTTPS: ON
2) Redirect Rule:
   Hostname equals www.terrasecconsultancy.com
   -> 301 to https://terrasecconsultancy.com/$1
   Preserve path and query string.
3) SSL/TLS -> Overview -> Encryption mode: Full (strict)

Do not touch MX / TXT / SPF / DKIM / DMARC.
Do not delete the CNAME file in the GitHub repo.
Do not remove the GitHub Pages custom domain.
```
