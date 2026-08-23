<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" 
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  
  <xsl:template match="/">
    <html>
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>زرهاب | نقشه سایت</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          
          body {
            font-family: 'Segoe UI', 'Tahoma', sans-serif;
            background: linear-gradient(145deg, #faf6f0 0%, #f0ebe3 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
          }
          
          .container {
            max-width: 860px;
            width: 100%;
            background: #ffffff;
            padding: 45px 50px;
            border-radius: 24px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.08), 0 8px 20px rgba(0,0,0,0.04);
            border: 1px solid rgba(212, 175, 55, 0.15);
            position: relative;
            max-height: 90vh;
            display: flex;
            flex-direction: column;
          }
          
          .container::before {
            content: '';
            position: absolute;
            top: -1px;
            left: 40px;
            right: 40px;
            height: 3px;
            background: linear-gradient(90deg, transparent, #d4af37, #f5d78c, #d4af37, transparent);
            border-radius: 4px;
          }
          
          .header {
            display: flex;
            flex-direction: column;
            align-items: center;
            border-bottom: 2px solid #f5f0e8;
            padding-bottom: 20px;
            margin-bottom: 28px;
            gap: 8px;
            flex-shrink: 0;
          }
          
          .logo-section {
            display: flex;
            align-items: center;
            gap: 16px;
          }
          
          .logo-section img {
            height: 50px;
            width: auto;
            display: block;
          }
          
          .brand {
            display: flex;
            flex-direction: column;
          }
          
          .brand h1 {
            font-size: 28px;
            font-weight: 700;
            color: #1a1a1a;
            letter-spacing: 1px;
          }
          
          .brand .sub {
            font-size: 11px;
            color: #999;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-top: 2px;
          }
          
          .header-description {
            font-size: 13px;
            color: #888;
            text-align: center;
            margin-top: 4px;
          }
          
          .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 12px;
            margin-bottom: 30px;
            flex-shrink: 0;
          }
          
          .stat-card {
            background: #faf8f5;
            padding: 14px 18px;
            border-radius: 14px;
            border: 1px solid #f0ebe3;
            text-align: center;
          }
          
          .stat-card .label {
            font-size: 11px;
            color: #999;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          
          .stat-card .value {
            font-size: 20px;
            font-weight: 700;
            color: #1a1a1a;
            margin-top: 4px;
          }
          
          .stat-card .value.gold {
            color: #d4af37;
          }
          
          .url-list {
            display: flex;
            flex-direction: column;
            gap: 6px;
            margin-bottom: 10px;
            overflow-y: auto;
            max-height: 420px;
            padding-right: 4px;
            flex: 1;
          }
          
          .url-list::-webkit-scrollbar {
            width: 6px;
          }
          
          .url-list::-webkit-scrollbar-track {
            background: #f0ebe3;
            border-radius: 10px;
          }
          
          .url-list::-webkit-scrollbar-thumb {
            background: #d4af37;
            border-radius: 10px;
          }
          
          .url-list::-webkit-scrollbar-thumb:hover {
            background: #b8943c;
          }
          
          .url-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 13px 18px;
            background: #faf8f5;
            border-radius: 12px;
            border: 1px solid transparent;
            transition: all 0.2s ease;
            flex-wrap: wrap;
            gap: 10px;
          }
          
          .url-item:hover {
            background: #ffffff;
            border-color: #d4af37;
            box-shadow: 0 4px 20px rgba(212, 175, 55, 0.08);
            transform: translateX(4px);
          }
          
          .url-item .link-number {
            font-size: 12px;
            font-weight: 600;
            color: #d4af37;
            min-width: 28px;
            opacity: 0.5;
          }
          
          .url-item a {
            color: #2a2a2a;
            text-decoration: none;
            font-size: 14px;
            font-weight: 500;
            word-break: break-all;
            flex: 1;
            transition: color 0.2s;
          }
          
          .url-item a:hover {
            color: #d4af37;
          }
          
          .freq-badge {
            font-size: 10px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            padding: 3px 14px;
            border-radius: 20px;
            background: #f0ebe3;
            color: #888;
            white-space: nowrap;
            transition: all 0.2s;
          }
          
          .url-item:hover .freq-badge {
            background: #d4af37;
            color: #fff;
          }
          
          .freq-badge.daily { background: #d4af37; color: #fff; }
          .freq-badge.weekly { background: #e8c86a; color: #1a1a1a; }
          .freq-badge.monthly { background: #c9a84c; color: #fff; }
          .freq-badge.yearly { background: #a88b4a; color: #fff; }
          .freq-badge.always { background: #f5d78c; color: #1a1a1a; }
          .freq-badge.hourly { background: #b8943c; color: #fff; }
          .freq-badge.never { background: #ccc; color: #666; }
          
          .footer {
            margin-top: 30px;
            padding-top: 22px;
            border-top: 2px solid #f5f0e8;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            flex-shrink: 0;
          }
          
          .footer .copyright {
            font-size: 12px;
            color: #aaa;
          }
          
          .footer .copyright strong {
            color: #d4af37;
            font-weight: 600;
          }
          
          .footer .gold-line {
            display: inline-block;
            width: 30px;
            height: 2px;
            background: linear-gradient(90deg, #d4af37, transparent);
            margin-right: 10px;
          }
          
          @media (max-width: 640px) {
            .container { padding: 25px 20px; }
            .brand h1 { font-size: 22px; }
            .stats-grid { grid-template-columns: 1fr 1fr; }
            .url-item { flex-direction: column; align-items: flex-start; }
            .footer { flex-direction: column; text-align: center; }
            .logo-section img { height: 40px; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          
          <!-- HEADER -->
          <div class="header">
            <div class="logo-section">
              <img src="/logos/ZarHubFavIcon.png" alt="زرهاب" 
                   onerror="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%23d4af37\'/%3E%3Ctext x=\'50\' y=\'67\' font-size=\'50\' text-anchor=\'middle\' fill=\'white\'%3Eز%3C/text%3E%3C/svg%3E';"/>
              <div class="brand">
                <h1>زرهاب</h1>
                <span class="sub">نقشه سایت</span>
              </div>
            </div>
            <div class="header-description">لیست تمام صفحات قابل ایندکس در وبسایت زرهاب</div>
          </div>
          
          <!-- STATS -->
          <div class="stats-grid">
            <div class="stat-card">
              <div class="label">تعداد صفحات</div>
              <div class="value gold"><xsl:value-of select="count(//sitemap:url)"/></div>
            </div>
            <div class="stat-card">
              <div class="label">آخرین بروزرسانی</div>
              <div class="value"><xsl:value-of select="//sitemap:url[1]/sitemap:lastmod"/></div>
            </div>
            <div class="stat-card">
              <div class="label">وضعیت</div>
              <div class="value gold">✓ فعال</div>
            </div>
          </div>
          
          <!-- URL LIST -->
          <div class="url-list">
            <xsl:for-each select="//sitemap:url">
              <div class="url-item">
                <span class="link-number">
                  <xsl:number value="position()" format="0#"/>
                </span>
                <a href="{sitemap:loc}" target="_blank">
                  <xsl:value-of select="sitemap:loc"/>
                </a>
                <span class="freq-badge {sitemap:changefreq}">
                  <xsl:value-of select="sitemap:changefreq"/>
                </span>
              </div>
            </xsl:for-each>
          </div>
          
          <!-- FOOTER -->
          <div class="footer">
            <div class="copyright">
              <span class="gold-line"></span>
              <strong>زرهاب</strong> — نقشه‌ی سایت بهینه برای موتورهای جستجو
            </div>
          </div>
          
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>