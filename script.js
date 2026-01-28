let products = [];
let cart = [];
let isAr = true;
let activeP = null;
let selectedColorImg = "";

// 1. قاموس الترجمة الكامل (تمت إضافة الفوتر هنا)
const i18n = {
    ar: {
        lang: "English", search: "ابحث عن منتج...", clothes: "ملابس", shoes: "أحذية", bags: "حقائب", 
        jewelry: "مجوهرات", acc: "إكسسوارات", all: "الكل", add: "إضافة إلى حقيبة التسوق",
        ship: "ثمن التوصيل: 30 MAD", total: "الإجمالي:", cart: "حقيبة التسوق", form: "بيانات الشحن",
        name: "الاسم الكامل", city: "المدينة", street: "العنوان بالتفصيل", order: "تأكيد وإرسال الطلب",
        sim: "منتجات قد تعجبك", descT: "مواصفات المنتج:", colorL: "اختر اللون:", 
        descText: "جودة ممتازة (Premium Quality)، خامات مختارة بعناية، مقاوم للبهتان والتلف، تصميم حصري لمتجرنا.",
        added: "تمت الإضافة للسلة!", empty: "السلة فارغة!", success: "تم إرسال طلبك بنجاح!",
        // نصوص الفوتر بالعربي
        f_guarantee: "جودة أصلية 100%", f_delivery: "توصيل سريع", f_payment: "دفع آمن",
        f_follow: "تابعونا على", f_about: "وجهتكم الأولى للأناقة والفخامة الكورية في المغرب."
    },
    en: {
        lang: "عربي", search: "Search products...", clothes: "Clothes", shoes: "Shoes", bags: "Bags", 
        jewelry: "Jewelry", acc: "Accessories", all: "All", add: "Add to Shopping Bag",
        ship: "Shipping Fee: 30 MAD", total: "Total:", cart: "Shopping Bag", form: "Shipping Details",
        name: "Full Name", city: "City", street: "Full Address", order: "Confirm & Send Order",
        sim: "You May Also Like", descT: "Product Specifications:", colorL: "Select Color:",
        descText: "Premium Quality, carefully selected materials, durable and fade-resistant, exclusive design.",
        added: "Added to bag!", empty: "Your bag is empty!", success: "Order sent successfully!",
        // نصوص الفوتر بالإنجليزي
        f_guarantee: "100% Authentic Quality", f_delivery: "Fast Delivery", f_payment: "Secure Payment",
        f_follow: "Follow Us", f_about: "Your first destination for Korean elegance and luxury in Morocco."
    }
};

// 2. إنشاء البيانات
function init() {
    const cats = ['clothes', 'shoes', 'bags', 'jewelry', 'acc'];
    cats.forEach(c => {
        for(let i=1; i<=30; i++) {
            products.push({
                id: c+i, cat: c,
                nameAr: `${i18n.ar[c]} موديل #${i}`,
                nameEn: `${i18n.en[c]} Model #${i}`,
                price: 150 + (i*25),
                img: `https://picsum.photos/500/700?random=${c}${i}`
            });
        }
    });
    render();
}

// 3. التبديل الكامل للغة (دمجنا الفوتر هنا)
function toggleLang() {
    isAr = !isAr;
    const lang = isAr ? 'ar' : 'en';
    document.body.className = isAr ? "" : "en-mode";
    
    // تحديث واجهة البحث والمنتجات
    document.getElementById('langBtn').innerText = i18n[lang].lang;
    document.getElementById('searchInput').placeholder = i18n[lang].search;
    document.getElementById('addBtn').innerText = i18n[lang].add;
    document.getElementById('shipTxt').innerText = i18n[lang].ship;
    document.getElementById('totalTxt').innerText = i18n[lang].total;
    document.getElementById('cartH').innerText = i18n[lang].cart;
    document.getElementById('formH').innerText = i18n[lang].form;
    document.getElementById('orderBtn').innerText = i18n[lang].order;
    document.getElementById('simH').innerText = i18n[lang].sim;
    document.getElementById('descTitle').innerText = i18n[lang].descT;
    document.getElementById('colorLabel').innerText = i18n[lang].colorL;
    document.getElementById('mDesc').innerText = i18n[lang].descText;

    // --- تحديث الفوتر (الضمانات ومعلومات الموقع) ---
    document.getElementById('f_guarantee').innerText = i18n[lang].f_guarantee;
    document.getElementById('f_delivery').innerText = i18n[lang].f_delivery;
    document.getElementById('f_payment').innerText = i18n[lang].f_payment;
    document.getElementById('f_follow').innerText = i18n[lang].f_follow;
    document.getElementById('footer_about').innerText = i18n[lang].f_about;

    // تحديث أسماء التصنيفات (الكل، ملابس، إلخ)
    ['all','clothes','shoes','bags','jewelry','acc'].forEach(id => {
        document.getElementById('cat_'+id).innerText = i18n[lang][id];
    });

    render();
}

// --- باقي الأكواد ثابتة كما هي لتعمل السلة والبحث ---
function render(data = products) {
    const grid = document.getElementById('mainGrid');
    grid.innerHTML = data.map(p => `
        <div class="product-card" onclick="openProduct('${p.id}')">
            <img src="${p.img}">
            <h3>${isAr ? p.nameAr : p.nameEn}</h3>
            <p><b>${p.price} MAD</b></p>
        </div>
    `).join('');
}

function openProduct(id) {
    activeP = products.find(x => x.id === id);
    selectedColorImg = activeP.img;
    document.getElementById('mImg').src = activeP.img;
    document.getElementById('mTitle').innerText = isAr ? activeP.nameAr : activeP.nameEn;
    document.getElementById('mPrice').innerText = activeP.price + " MAD";
    
    const colors = [activeP.img, `https://picsum.photos/500/700?random=${id}1`, `https://picsum.photos/500/700?random=${id}2` ];
    document.getElementById('colorThumbs').innerHTML = colors.map((img, idx) => `
        <img src="${img}" class="${idx===0?'active-thumb':''}" onclick="changeColor('${img}', this)">
    `).join('');

    const rel = products.filter(x => x.cat === activeP.cat && x.id !== id).slice(0, 20);
    document.getElementById('relatedGrid').innerHTML = rel.map(p => `
        <div class="product-card" onclick="openProduct('${p.id}')">
            <img src="${p.img}">
            <h3>${isAr ? p.nameAr : p.nameEn}</h3>
            <p><b>${p.price} MAD</b></p>
        </div>
    `).join('');
    document.getElementById('pModal').style.display = 'block';
    window.scrollTo(0,0);
}

function changeColor(src, el) {
    selectedColorImg = src;
    document.getElementById('mImg').src = src;
    document.querySelectorAll('.thumb-container img').forEach(i => i.classList.remove('active-thumb'));
    el.classList.add('active-thumb');
}

function addToCart() {
    cart.push({ ...activeP, finalImg: selectedColorImg });
    document.getElementById('cartBadge').innerText = cart.length;
    alert(isAr ? i18n.ar.added : i18n.en.added);
    closeModal();
}

function openCart() {
    if(cart.length === 0) return alert(isAr ? i18n.ar.empty : i18n.en.empty);
    const list = document.getElementById('cartList');
    list.innerHTML = cart.map(i => `<div style="padding:10px; border-bottom:1px solid #eee;">• ${isAr ? i.nameAr : i.nameEn} - ${i.price} MAD</div>`).join('');
    const subtotal = cart.reduce((s, i) => s + i.price, 0);
    document.getElementById('totalVal').innerText = subtotal + 30;
    document.getElementById('cartModal').style.display = 'block';
}

function submitOrder() {
    const name = document.getElementById('cName').value;
    const phone = document.getElementById('cPhone').value;
    const city = document.getElementById('cCity').value;
    const street = document.getElementById('cStreet').value;

    if (!name || !phone || !city) {
        alert(isAr ? "يرجى ملء البيانات الأساسية" : "Please fill in all details");
        return;
    }

    // تجميع تفاصيل الطلب
    let orderDetails = cart.map(i => `${isAr ? i.nameAr : i.nameEn} (${i.price} MAD)`).join(' + ');
    const total = cart.reduce((s, i) => s + i.price, 0) + 30;
    const finalOrderString = orderDetails + " | الإجمالي: " + total + " MAD";

    // رابط الإرسال الخاص بنموذجك
    const formURL = "https://docs.google.com/forms/d/e/1FAIpQLSemKhPRx0Ll3PPLkJ33aYIW6aiHqLrtDNAiufyP2PPvFOOm7Q/formResponse";

    const formData = new FormData();
    formData.append('entry.187544497', name);
    formData.append('entry.156429197', phone);
    formData.append('entry.1585682956', city + " - " + street);
    formData.append('entry.1614010230', finalOrderString);

    // إرسال البيانات
    fetch(formURL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
    })
    .then(() => {
        alert(isAr ? "شكراً لك! تم استلام طلبك بنجاح." : "Thank you! Your order has been received.");
        cart = []; // تفريغ السلة
        document.getElementById('cartBadge').innerText = 0;
        closeCart();
        window.location.reload(); // إعادة تحميل الصفحة لتصفير البيانات
    })
    .catch(error => {
        alert("خطأ في الإرسال، يرجى المحاولة لاحقاً");
        console.error(error);
    });
}

function runSearch() {
    const v = document.getElementById('searchInput').value.toLowerCase();
    render(products.filter(p => (isAr?p.nameAr:p.nameEn).toLowerCase().includes(v)));
}

function filterData(c, el) {
    document.querySelectorAll('.cat-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
    render(c === 'all' ? products : products.filter(p => p.cat === c));
}

function closeModal() { document.getElementById('pModal').style.display = 'none'; }
function closeCart() { document.getElementById('cartModal').style.display = 'none'; }

init();