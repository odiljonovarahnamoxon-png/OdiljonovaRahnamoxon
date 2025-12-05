# Portfolio Rasmlarini Joylashtirish

## ❓ Har bir loyiha uchun alohida papka kerakmi?

**Javob: Yo'q, shart emas!** 

Ikkita variant bor:

---

## ✅ VARIANT 1: Barcha rasmlarni bir papkaga (Tavsiya etiladi)

Bu eng oddiy va qulay usul:

```
Новая папка/
  ├── index.html
  ├── styles.css
  ├── script.js
  ├── assets/                    ← Bu papkaga BARCHA rasmlarni qo'ying
      ├── project-1.jpg
      ├── project-2.jpg
      ├── python-loyiha.jpg
      ├── photoshop-ishi.jpg
      ├── coreldraw-dizayn.jpg
      └── boshqa-barcha-rasmlar.jpg
```

**Qanday qilish:**
1. `assets` papkasini yarating (agar yo'q bo'lsa)
2. **Barcha** loyiha rasmlarini shu papkaga qo'ying
3. HTML kodida faqat fayl nomini yozing:
   ```html
   <img src="assets/python-loyiha.jpg" ...>
   <img src="assets/photoshop-ishi.jpg" ...>
   ```

**Afzalliklari:**
- ✅ Oddiy va qulay
- ✅ Barcha rasmlarni bir joyda ko'rish oson
- ✅ Manbalarni topish oson
- ✅ Ko'p papkalar bilan chalkashmaydi

---

## 📁 VARIANT 2: Har bir loyiha uchun alohida papka (Agar ko'p loyihalar bo'lsa)

Bu varianti faqat agar juda ko'p loyihalar (10+ dona) bo'lsa va tashkilot kerak bo'lsa ishlatiladi:

```
Новая папка/
  ├── index.html
  ├── styles.css
  ├── script.js
  ├── assets/
      ├── project-1/
      │   ├── image1.jpg
      │   └── image2.jpg
      ├── project-2/
      │   ├── main.jpg
      │   └── detail.jpg
      └── python-loyiha/
          └── screenshot.jpg
```

**Qanday qilish:**
1. Har bir loyiha uchun alohida papka yarating
2. Rasmlarni mos papkalarga qo'ying
3. HTML kodida to'liq yo'l yozing:
   ```html
   <img src="assets/python-loyiha/screenshot.jpg" ...>
   <img src="assets/project-1/image1.jpg" ...>
   ```

**Afzalliklari:**
- ✅ Tashkilotli (juda ko'p loyihalar bo'lsa)
- ✅ Har bir loyiha uchun bir nechta rasm bo'lsa qulay

**Kamchiliklari:**
- ❌ Ko'p papkalar bilan chalkashadi
- ❌ Oddiy loyihalar uchun ortiqcha

---

## 💡 MENNING TAVSIYAM:

**Variant 1 ni ishlating!** 

Ya'ni:
- `assets` papkasini yarating
- Barcha rasmlarni shu papkaga qo'ying
- Faqat fayl nomlarini o'zgartiring

**Misol:**
```
assets/
  ├── python-matematika.jpg
  ├── photoshop-banner.jpg
  ├── coreldraw-logo.jpg
  ├── excel-tahlil.jpg
  └── word-dokument.jpg
```

---

## 📝 MISOL: Yangi loyiha qo'shish

**Qadam 1:** Rasmini `assets` papkasiga qo'ying
```
assets/python-project.jpg  ← Bu faylni qo'ydim
```

**Qadam 2:** HTML kodida shunday yozing:
```html
<img src="assets/python-project.jpg" alt="Python loyihasi" ...>
```

**Qadam 3:** JavaScript kodida ham shunday:
```javascript
image: 'assets/python-project.jpg',
```

**Tayyor!** Oddiy va oson! 🎉

---

## ⚠️ MUHIM ESKATMALAR:

1. **Fayl nomlarini lotin harflari bilan yozing:**
   - ✅ Yaxshi: `python-loyiha.jpg`, `project-1.jpg`
   - ❌ Yomon: `мой проект.jpg`, `проект 1.jpg` (kirill harflar bilan chalkashadi)

2. **Bo'sh joy o'rniga chiziqcha (-) yoki pastki chiziq (_) ishlating:**
   - ✅ `python-loyiha.jpg`
   - ✅ `python_loyiha.jpg`
   - ❌ `python loyiha.jpg` (bo'sh joy bilan)

3. **Rasm formatlari:**
   - `.jpg` yoki `.jpeg` (eng yaxshi)
   - `.png` (shaffof fon kerak bo'lsa)
   - `.webp` (zamonaviy, lekin eski brauzerlar qo'llab-quvvatlamaydi)

4. **Rasm o'lchami:**
   - Minimal: 600x400 piksel
   - Yaxshi: 1200x800 piksel yoki undan kattaroq
   - Katta fayllar sekin yuklanadi, shuning uchun rasmlarni siqib oling

---

## 🎯 XULOSA:

**Qisqa javob:** Yo'q, har bir loyiha uchun alohida papka shart emas! 

Barcha rasmlarni `assets` papkasiga qo'ying va fayl nomlarini farqlantiring. Bu eng oddiy va qulay usul!

**Tavsiya:** `assets` papkasini yarating va barcha rasmlarni u yerga qo'ying! 🚀

