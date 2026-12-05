# OAuth Provider Registration Reference

Copy-paste values for registering **AIBuzzBuilders Content Scheduler** across OAuth developer consoles (Google Cloud, TikTok for Developers, Meta, LinkedIn, X, etc.).

---

## 1. App Identity

| Field | Value |
|---|---|
| **App Name** (recommended) | `AIBuzzBuilders Content Scheduler` |
| **App Name** (short / slug) | `aibuzzbuilders` or `aibuzzbuilders-postiz` |
| **Alternate Name** | `AIBuzzBuilders Social Publishing Platform` |
| **Category** | `Business` / `Productivity` / `Education` |
| **Platforms** | `Web` |

---

## 2. Descriptions

### Short Description (≤ 120 characters — for TikTok & strict limits)
> **118 characters:**
```text
Internal content scheduler for AIBuzzBuilders to plan and publish posts across our owned websites and social channels.
```

### Standard Description (≤ 160 characters — for general OAuth forms)
> **146 characters:**
```text
Private, administrator-managed platform for scheduling and publishing content across websites and social media channels managed by AIBuzzBuilders.
```

### Extended Description / App Review Notes (for Google, Meta, LinkedIn)
```text
AIBuzzBuilders Content Scheduler is a private, internal organizational publishing platform running on a self-hosted installation of the open-source Postiz application (https://postiz.aibuzzbuilders.com). It is used solely by authorized AIBuzzBuilders team members to draft, schedule, and publish content and view post metrics across social media accounts and websites owned or managed by AIBuzzBuilders. Public registration is disabled; all accounts are provisioned and managed by administrators. Connected account data is never sold or used for advertising.
```

---

## 3. URLs & Domains

| Field | Value |
|---|---|
| **Application Homepage URL** | `https://social.aibuzzbuilders.com/` |
| **Privacy Policy URL** | `https://social.aibuzzbuilders.com/privacy` |
| **Terms of Service URL** | `https://social.aibuzzbuilders.com/terms` |
| **Data Deletion Instructions URL** (Meta) | `https://social.aibuzzbuilders.com/privacy#data-deletion` |
| **Support / Contact URL** | `https://social.aibuzzbuilders.com/contact` |
| **Main Organization Website** | `https://www.aibuzzbuilders.com` |
| **Authorized Domains** (Google) | `aibuzzbuilders.com` |
| **App Host / OAuth Redirect Domain** | `postiz.aibuzzbuilders.com` *(keep OAuth redirect URIs on Postiz, not `social.aibuzzbuilders.com`)* |

---

## 4. Contact Emails

| Purpose | Email |
|---|---|
| **User Support / General** | `support@aibuzzbuilders.com` |
| **Privacy & Data Deletion** | `privacy@aibuzzbuilders.com` |
| **Legal / Terms** | `legal@aibuzzbuilders.com` |

---

## 5. App Logos

All logo variants are hosted in `docs/assets/oauth/` (they do not affect site page load time unless directly linked):

| Provider / Use Case | Dimensions & Format | Direct URL / Local File |
|---|---|---|
| **Google Auth Platform** | 120×120 PNG (19 KB) | `https://social.aibuzzbuilders.com/assets/oauth/logo-120x120.png`<br>`docs/assets/oauth/logo-120x120.png` |
| **Google Auth Platform** (white bg) | 120×120 JPG (6.6 KB) | `https://social.aibuzzbuilders.com/assets/oauth/logo-120x120.jpg`<br>`docs/assets/oauth/logo-120x120.jpg` |
| **LinkedIn / X / General** | 512×512 PNG (248 KB) | `https://social.aibuzzbuilders.com/assets/oauth/logo-512x512.png`<br>`docs/assets/oauth/logo-512x512.png` |
| **TikTok for Developers / Meta** | 1024×1024 PNG (1.2 MB) | `https://social.aibuzzbuilders.com/assets/oauth/logo-1024x1024.png`<br>`docs/assets/oauth/logo-1024x1024.png` |
| **TikTok / Meta** (white bg) | 1024×1024 JPG (164 KB) | `https://social.aibuzzbuilders.com/assets/oauth/logo-1024x1024.jpg`<br>`docs/assets/oauth/logo-1024x1024.jpg` |

---

## 6. TikTok Developer Portal (Postiz Integration)

### Products & Scopes to Configure
Before submitting for App Review, **remove any unused scopes** (such as `discovery.cml.read`, `minis.public.upsert`, `smb.creator_data.read`, `smb.partner_event.write`, `video.collab`, `video.manage`) and add only the Products and Scopes that Postiz uses:

- **Products**:
  - **Login Kit** — Redirect URI: `https://postiz.aibuzzbuilders.com/integrations/social/tiktok`
  - **Content Posting API** — Enable **Direct Post** (and Upload/Draft)
- **Scopes**:
  - `user.info.basic` *(Login Kit — read basic profile name & avatar to display the connected TikTok account in Postiz)*
  - `user.info.profile` *(optional, if required by your Postiz version)*
  - `video.upload` *(Content Posting API — upload video drafts)*
  - `video.publish` *(Content Posting API — direct publish scheduled posts)*

### App Review: "Explain how each product and scope works within your app or website" (≤ 1000 chars)
> **685 characters:**
```text
AIBuzzBuilders Content Scheduler (https://postiz.aibuzzbuilders.com, info site at https://social.aibuzzbuilders.com) is an internal, self-hosted Postiz publishing tool used by authorized AIBuzzBuilders team members to manage our owned TikTok channels.

- Login Kit (user.info.basic): Authenticates our team's TikTok account via OAuth and displays the account's basic profile name and avatar inside Postiz so users can verify which channel is connected.
- Content Posting API (video.upload, video.publish): Allows authorized team members to upload video drafts and publish scheduled posts from Postiz directly to our connected TikTok account.
```

### Demo Video Checklist (`.mp4` or `.mov`, ≤ 50 MB)
1. Use TikTok's **Sandbox** environment on the Developer Portal if your app is not yet approved.
2. Record the full end-to-end flow on `https://postiz.aibuzzbuilders.com`:
   - Open Postiz and click **Add Channel → TikTok**.
   - Complete the TikTok OAuth consent screen (`user.info.basic`).
   - Show the connected TikTok account appearing in Postiz.
   - Create/schedule a video post and trigger upload/publish (`video.upload` / `video.publish`).

### Verify Domains (`pull_by_url` for Content Posting API)
TikTok's Content Posting API supports `push_by_file` and `pull_by_url`. To allow `pull_by_url` (where TikTok fetches media from your server/storage URL instead of receiving a direct file upload), click **Verify** next to **Verify domains** (or **URL properties** in the top-right):

- **Which domain to verify**: Verify the domain that serves your Postiz media files—typically `aibuzzbuilders.com` (or `postiz.aibuzzbuilders.com`, plus any separate S3/R2/CDN media domain if you configured external storage in Postiz).

#### Option A: DNS TXT Record (Recommended)
1. Click **Verify** → select **Domain** → enter `aibuzzbuilders.com` (verifying the root domain covers subdomains like `postiz.aibuzzbuilders.com`).
2. Copy the verification TXT value provided by TikTok (e.g. `tiktok-developers-site-verification=...`).
3. In your DNS provider (e.g. Cloudflare), add a **TXT** record:
   - **Name / Host**: `@` (or `postiz` if verifying only the subdomain)
   - **Value**: paste the TikTok verification string
4. Wait 1–2 minutes for DNS propagation, then click **Verify** in TikTok.

#### Option B: URL Prefix (Verification File)
1. Click **Verify** → select **URL prefix** → enter `https://postiz.aibuzzbuilders.com/` (or `https://social.aibuzzbuilders.com/`).
2. Download TikTok's `.txt` signature file and place it at the exact public path requested so it returns `200 OK` over HTTPS without redirects.
3. Click **Verify** in TikTok.

> **Note:** If you test `pull_by_url` in **Sandbox** mode, make sure the domain/URL prefix is also verified under the **Sandbox** tab (not only **Production**).

### Submit for Review: "Please describe your reason for this submission" (≤ 120 chars)
> **101 characters:**
```text
Initial submission for internal Postiz scheduler to connect and publish to our owned TikTok channels.
```




