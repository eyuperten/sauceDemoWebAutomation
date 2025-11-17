# SauceDemo Web Automation

SauceDemo web sitesi için WebdriverIO + TypeScript ile geliştirilmiş otomasyon test projesi.

## 🚀 Özellikler

- **WebdriverIO v9** ile modern web otomasyonu
- **TypeScript** ile tip güvenli kod
- **Page Object Model** pattern ile sürdürülebilir kod yapısı
- **Mocha** test framework
- **Allure** raporlama desteği

## 📋 Gereksinimler

- Node.js (v16 veya üzeri)
- npm veya yarn
- Chrome browser

## 🔧 Kurulum

```bash
npm install
```

## 🧪 Testleri Çalıştırma

```bash
npm test
```

## 📁 Proje Yapısı

```
sauceDemoWebAutomation/
├── src/
│   ├── pages/          # Page Object Model dosyaları
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   ├── tests/          # Test dosyaları
│   │   ├── login.spec.ts
│   │   ├── products.spec.ts
│   │   └── checkout.spec.ts
│   ├── utils/          # Yardımcı fonksiyonlar
│   └── config/         # Konfigürasyon dosyaları
├── reports/            # Test raporları
├── wdio.conf.ts       # WebdriverIO konfigürasyonu
├── tsconfig.json      # TypeScript konfigürasyonu
└── package.json       # Proje bağımlılıkları
```

## 🧩 Test Senaryoları

### Login Tests
- Başarılı giriş testi
- Geçersiz kimlik bilgileri ile hata mesajı testi

### Product List
- Ürün listesini alma testi

### Checkout Flow
- Tam checkout akışı testi

## 📝 Notlar

- Test kullanıcı bilgileri: `standard_user` / `secret_sauce`
- Testler Chrome browser'da çalıştırılmaktadır
- Allure raporları `reports/allure-results` klasöründe oluşturulur

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

