# Portfolio Loyihalarini Qo'shish Qo'llanmasi

## 1. LINKLARNI O'ZGARTIRISH

### Telegram, Instagram, Email linklarini o'zgartirish:

**index.html faylida quyidagi joylarni toping va o'zgartiring:**

1. **Telegram linki** (402-qator yaqinida):
   ```html
   <a href="https://t.me/YOUR_TELEGRAM_USERNAME" 
      class="contact__social-link">
      Telegram
   </a>
   ```
   `YOUR_TELEGRAM_USERNAME` o'rniga o'z Telegram username'ingizni yozing
   Masalan: `https://t.me/rahnamo529`

2. **Instagram linki** (381-qator yaqinida):
   ```html
   <a href="https://instagram.com/YOUR_INSTAGRAM_USERNAME" 
      class="contact__social-link">
      Instagram
   </a>
   ```
   `YOUR_INSTAGRAM_USERNAME` o'rniga o'z Instagram username'ingizni yozing

3. **Email** (395-qator yaqinida):
   ```html
   <a href="mailto:YOUR_EMAIL@gmail.com" 
      class="contact__social-link">
      Email
   </a>
   ```
   `YOUR_EMAIL@gmail.com` o'rniga o'z email'ingizni yozing

4. **Structured Data** (77-qator yaqinida):
   ```json
   "email": "YOUR_EMAIL@gmail.com",
   "sameAs": [
     "https://instagram.com/YOUR_INSTAGRAM_USERNAME"
   ]
   ```

5. **script.js faylida** (504-qator):
   ```javascript
   const recipientEmail = 'YOUR_EMAIL@gmail.com';
   ```

---

## 2. PORTFOLIO LOYIHALARINI QO'SHISH

### Qadam 1: Rasmni qo'yish

1. `assets` papkasini yarating (agar yo'q bo'lsa)
2. Loyiha rasmini `assets` papkasiga qo'ying
   - Masalan: `assets/my-project-1.jpg`

### Qadam 2: HTML kodini qo'shish

**index.html** faylida, Portfolio bo'limida (226-qatordan keyin) yangi loyiha qo'shing:

```html
<!-- Portfolio Item 4 - Yangi loyiha -->
<article class="portfolio-card" data-portfolio-id="4">
    <div class="portfolio-card__image-wrapper">
        <img 
            src="assets/my-project-1.jpg" 
            alt="Mening loyiham rasmi"
            class="portfolio-card__image"
            loading="lazy"
            width="600"
            height="400">
        <div class="portfolio-card__overlay">
            <button class="portfolio-card__view-btn" aria-label="Loyiha tafsilotlarini ko'rish">
                Loyihani ko'rish
            </button>
        </div>
    </div>
    <div class="portfolio-card__content">
        <h3 class="portfolio-card__title">Loyiha Nomi</h3>
        <p class="portfolio-card__description">Loyiha haqida qisqa tavsif. Nima qilganingiz, qanday texnologiyalar ishlatilgan, natijalar.</p>
        <div class="portfolio-card__tags">
            <span class="tag">Python</span>
            <span class="tag">Excel</span>
            <span class="tag">Photoshop</span>
        </div>
    </div>
</article>
```

**Eslatma:** `data-portfolio-id="4"` raqamini har yangi loyiha uchun oshiring (5, 6, 7...)

### Qadam 3: JavaScript ma'lumotlarini qo'shish

**script.js** faylida, `portfolioData` obyektiga (97-qator) yangi ma'lumot qo'shing:

```javascript
const portfolioData = {
    1: {
        image: 'assets/project-1.jpg',
        title: 'Loyiha 1',
        description: 'Loyiha haqida batafsil tavsif...',
        tags: ['HTML', 'CSS', 'JavaScript']
    },
    // ... boshqa loyihalar ...
    4: {  // Yangi loyiha
        image: 'assets/my-project-1.jpg',
        title: 'Mening Python Loyiham',
        description: 'Bu loyihada Python dasturlash tilida matematik masalalar yechish dasturi yaratdim. Excel fayllar bilan ishlash, ma\'lumotlarni tahlil qilish funksiyalari qo\'shilgan.',
        tags: ['Python', 'Excel', 'Data Analysis']
    }
};
```

---

## 3. MISOL: YANGI LOYIHA QO'SHISH

### Misol 1: Python loyihasi

**HTML (index.html):**
```html
<article class="portfolio-card" data-portfolio-id="4">
    <div class="portfolio-card__image-wrapper">
        <img src="assets/python-project.jpg" alt="Python loyihasi" class="portfolio-card__image" loading="lazy" width="600" height="400">
        <div class="portfolio-card__overlay">
            <button class="portfolio-card__view-btn">Loyihani ko'rish</button>
        </div>
    </div>
    <div class="portfolio-card__content">
        <h3 class="portfolio-card__title">Matematik Kalkulyator</h3>
        <p class="portfolio-card__description">Python dasturlash tilida yaratilgan matematik masalalar yechish dasturi. Kompleks hisob-kitoblar, grafiklar chizish imkoniyati.</p>
        <div class="portfolio-card__tags">
            <span class="tag">Python</span>
            <span class="tag">Matplotlib</span>
            <span class="tag">NumPy</span>
        </div>
    </div>
</article>
```

**JavaScript (script.js):**
```javascript
4: {
    image: 'assets/python-project.jpg',
    title: 'Matematik Kalkulyator',
    description: 'Python dasturlash tilida yaratilgan matematik masalalar yechish dasturi. Kompleks hisob-kitoblar, grafiklar chizish imkoniyati. Excel fayllardan ma\'lumotlarni import qilish va natijalarni export qilish funksiyalari mavjud.',
    tags: ['Python', 'Matplotlib', 'NumPy', 'Excel']
}
```

### Misol 2: Photoshop ishi

**HTML:**
```html
<article class="portfolio-card" data-portfolio-id="5">
    <div class="portfolio-card__image-wrapper">
        <img src="assets/photoshop-work.jpg" alt="Photoshop dizayni" class="portfolio-card__image" loading="lazy" width="600" height="400">
        <div class="portfolio-card__overlay">
            <button class="portfolio-card__view-btn">Loyihani ko'rish</button>
        </div>
    </div>
    <div class="portfolio-card__content">
        <h3 class="portfolio-card__title">Banner Dizayni</h3>
        <p class="portfolio-card__description">Adobe Photoshopda yaratilgan reklama banner dizayni. Ranglar va tipografiya kombinatsiyasi.</p>
        <div class="portfolio-card__tags">
            <span class="tag">Photoshop</span>
            <span class="tag">Graphic Design</span>
        </div>
    </div>
</article>
```

**JavaScript:**
```javascript
5: {
    image: 'assets/photoshop-work.jpg',
    title: 'Banner Dizayni',
    description: 'Adobe Photoshopda yaratilgan reklama banner dizayni. Professional darajada ranglar va tipografiya kombinatsiyasi. Mijozning brend identifikatsiyasini aks ettiruvchi dizayn.',
    tags: ['Photoshop', 'Graphic Design', 'Branding']
}
```

### Misol 3: CorelDRAW dizayni

**HTML:**
```html
<article class="portfolio-card" data-portfolio-id="6">
    <div class="portfolio-card__image-wrapper">
        <img src="assets/coreldraw-design.jpg" alt="CorelDRAW dizayni" class="portfolio-card__image" loading="lazy" width="600" height="400">
        <div class="portfolio-card__overlay">
            <button class="portfolio-card__view-btn">Loyihani ko'rish</button>
        </div>
    </div>
    <div class="portfolio-card__content">
        <h3 class="portfolio-card__title">Logo Dizayni</h3>
        <p class="portfolio-card__description">CorelDRAWda yaratilgan professional logo dizayni. Vektor grafikalar.</p>
        <div class="portfolio-card__tags">
            <span class="tag">CorelDRAW</span>
            <span class="tag">Logo Design</span>
        </div>
    </div>
</article>
```

---

## 4. TEGLAR (TAGS) QO'YISH

Loyiha teglarini qo'yishda o'z ko'nikmalaringizni ko'rsating:
- Python, Excel, Word
- Photoshop, CorelDRAW
- HTML, CSS, JavaScript
- Data Analysis, Mathematics
- Graphic Design

---

## 5. ESKIRGAN LOYIHALARNI O'CHIRISH

Agar loyihani o'chirmoqchi bo'lsangiz:

1. **HTML kodini o'chiring** (index.html dan)
2. **JavaScript ma'lumotini o'chiring** (script.js dan `portfolioData` obyektidan)
3. **Rasmni o'chiring** (ixtiyoriy)

---

## 6. YANGILASH TARTIBI

1. Rasmni `assets` papkasiga qo'ying
2. HTML kodini qo'shing (yoki yangilang)
3. JavaScript ma'lumotini qo'shing (yoki yangilang)
4. Brauzerni yangilang (Ctrl + F5)
5. Tekshirib ko'ring!

---

## FOYDALI MASLAHATLAR

✅ Har bir loyiha uchun yaxshi sifoatli rasm ishlating (600x400px yoki undan kattaroq)
✅ Tavsiflarni qisqa va tushunarli yozing
✅ Teglar bilan to'g'ri ko'nikmalarni ko'rsating
✅ `data-portfolio-id` raqamini har doim yangi loyiha uchun oshiring

❌ Bir xil `data-portfolio-id` raqamini takrorlamang
❌ Rasm yo'lini noto'g'ri yozmang
❌ JavaScript ma'lumotlarini unutmang





