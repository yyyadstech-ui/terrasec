# TerraSec Consultancy — DNS 配置说明（可直接转给技术人员）

**域名：** `terrasecconsultancy.com`  
**DNS 服务商：** Cloudflare（当前 NS：`connie.ns.cloudflare.com`、`neil.ns.cloudflare.com`）  
**托管平台：** GitHub Pages  
**GitHub Pages 默认地址：** `https://yyyadstech-ui.github.io/terrasec/`

请只添加下面这些网站记录。**不要删除或修改现有的 MX、TXT、SPF、DKIM、DMARC 等邮箱记录。**

---

## 一、根域名 `terrasecconsultancy.com`

在 Cloudflare 的 DNS 页面添加以下 8 条记录。  
**代理状态：必须选择 DNS only（灰色云），不要开启橙色云代理。**

| 类型 | 名称 / Name | 内容 / Content | 代理状态 | TTL |
|---|---|---|---|---|
| A | `@` | `185.199.108.153` | DNS only | Auto / 3600 |
| A | `@` | `185.199.109.153` | DNS only | Auto / 3600 |
| A | `@` | `185.199.110.153` | DNS only | Auto / 3600 |
| A | `@` | `185.199.111.153` | DNS only | Auto / 3600 |
| AAAA | `@` | `2606:50c0:8000::153` | DNS only | Auto / 3600 |
| AAAA | `@` | `2606:50c0:8001::153` | DNS only | Auto / 3600 |
| AAAA | `@` | `2606:50c0:8002::153` | DNS only | Auto / 3600 |
| AAAA | `@` | `2606:50c0:8003::153` | DNS only | Auto / 3600 |

如果 Cloudflare 提示根域名已有 A 记录、AAAA 记录、CNAME 或“ parking / 停放页面”记录，请先删除旧的网站记录，再添加以上记录。

---

## 二、`www` 子域名

添加 1 条 CNAME：

| 类型 | 名称 / Name | 内容 / Content | 代理状态 | TTL |
|---|---|---|---|---|
| CNAME | `www` | `yyyadstech-ui.github.io` | DNS only | Auto / 3600 |

注意：CNAME 的值只写 `yyyadstech-ui.github.io`，不要加 `https://`，不要加 `/terrasec/`。

---

## 三、不要改动的内容

- 不要删除现有的 MX 记录（邮箱收信）
- 不要删除 SPF、DKIM、DMARC 等 TXT 记录
- 不要删除 `_github-pages-challenge-*` 开头的 TXT 记录（如果后续出现）
- 不要给根域名设置 CNAME
- 不要把 `www` 指向其他网站

---

## 四、添加完成后的检查

在电脑终端执行：

```powershell
nslookup terrasecconsultancy.com
nslookup www.terrasecconsultancy.com
```

应能看到类似：

```text
terrasecconsultancy.com -> 185.199.108.153 / 185.199.109.153 / ...
www.terrasecconsultancy.com -> yyyadstech-ui.github.io
```

也可以使用在线工具检查：

- `https://dns.google/query?name=terrasecconsultancy.com&type=A`
- `https://dns.google/query?name=www.terrasecconsultancy.com&type=CNAME`

DNS 通常 5—30 分钟生效，最长可能需要 24 小时。

---

## 五、DNS 生效后还需要做什么

DNS 只完成“把域名指向 GitHub Pages”。接下来还需要在 GitHub 仓库中绑定自定义域名：

1. GitHub 仓库：`https://github.com/yyyadstech-ui/terrasec`
2. 打开 **Settings → Pages**
3. 在 **Custom domain** 中填写 `terrasecconsultancy.com`
4. 保存
5. 等 GitHub 签发证书后，勾选 **Enforce HTTPS**

如果 GitHub 要求添加 `_github-pages-challenge-yyyadstech-ui.terrasecconsultancy.com` 的 TXT 记录，请按 GitHub 页面显示的值添加，不要自行猜测。

**建议：DNS 添加完成后，把“已完成”告诉 TerraSec 这边，由这边完成 GitHub 自定义域名绑定和 HTTPS 验证。** 在绑定完成前，`https://terrasecconsultancy.com` 可能暂时打不开，这是正常的。

---

## 六、给技术人员的简短版（可直接复制）

```text
Domain: terrasecconsultancy.com
DNS provider: Cloudflare
Hosting: GitHub Pages (yyyadstech-ui.github.io)

Add for @ (apex), all DNS only / grey cloud:
A      @  185.199.108.153
A      @  185.199.109.153
A      @  185.199.110.153
A      @  185.199.111.153
AAAA   @  2606:50c0:8000::153
AAAA   @  2606:50c0:8001::153
AAAA   @  2606:50c0:8002::153
AAAA   @  2606:50c0:8003::153

Add for www:
CNAME  www  yyyadstech-ui.github.io

Do not touch MX / TXT / SPF / DKIM / DMARC.
Do not enable Cloudflare proxy (keep DNS only) until GitHub issues the certificate.
```
