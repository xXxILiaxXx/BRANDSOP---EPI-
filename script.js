// Product database
const products = [
    {
        id: 1,
        brand: "Gucci",
        name: "Куртка кожаная",
        category: "верхняя одежда",
        description: "Стильная кожаная куртка в отличном состоянии",
        condition: "Отличное",
        price: 45000,
        originalPrice: 120000,
        image: "Gucci Jacket"
    },
    {
        id: 2,
        brand: "Prada",
        name: "Джинсы классические",
        category: "джинсы",
        description: "Классические джинсы прямого кроя",
        condition: "Хорошее",
        price: 15000,
        originalPrice: 45000,
        image: "Prada Jeans"
    },
    {
        id: 3,
        brand: "Louis Vuitton",
        name: "Сумка-клатч",
        category: "аксессуары",
        description: "Элегантная сумка-клатч с фирменным принтом",
        condition: "Отличное",
        price: 55000,
        originalPrice: 150000,
        image: "LV Clutch"
    },
    {
        id: 4,
        brand: "Chanel",
        name: "Платье вечернее",
        category: "платья",
        description: "Изысканное вечернее платье черного цвета",
        condition: "Отличное",
        price: 38000,
        originalPrice: 95000,
        image: "Chanel Dress"
    },
    {
        id: 5,
        brand: "Dior",
        name: "Туфли на каблуке",
        category: "обувь",
        description: "Классические туфли на среднем каблуке",
        condition: "Хорошее",
        price: 22000,
        originalPrice: 65000,
        image: "Dior Heels"
    },
    {
        id: 6,
        brand: "Gucci",
        name: "Солнцезащитные очки",
        category: "аксессуары",
        description: "Стильные солнцезащитные очки в оригинальном футляре",
        condition: "Отличное",
        price: 12000,
        originalPrice: 35000,
        image: "Gucci Sunglasses"
    },
    {
        id: 7,
        brand: "Prada",
        name: "Пальто шерстяное",
        category: "верхняя одежда",
        description: "Теплое шерстяное пальто серого цвета",
        condition: "Отличное",
        price: 52000,
        originalPrice: 140000,
        image: "Prada Coat"
    },
    {
        id: 8,
        brand: "Louis Vuitton",
        name: "Джинсы скинни",
        category: "джинсы",
        description: "Облегающие джинсы темно-синего цвета",
        condition: "Хорошее",
        price: 18000,
        originalPrice: 50000,
        image: "LV Jeans"
    },
    {
        id: 9,
        brand: "Chanel",
        name: "Пиджак твидовый",
        category: "верхняя одежда",
        description: "Классический твидовый пиджак в стиле Коко Шанель",
        condition: "Отличное",
        price: 48000,
        originalPrice: 130000,
        image: "Chanel Blazer"
    },
    {
        id: 10,
        brand: "Dior",
        name: "Платье коктейльное",
        category: "платья",
        description: "Яркое коктейльное платье для особых случаев",
        condition: "Отличное",
        price: 42000,
        originalPrice: 110000,
        image: "Dior Dress"
    },
    {
        id: 11,
        brand: "Gucci",
        name: "Кроссовки",
        category: "обувь",
        description: "Дизайнерские кроссовки с фирменным логотипом",
        condition: "Хорошее",
        price: 28000,
        originalPrice: 75000,
        image: "Gucci Sneakers"
    },
    {
        id: 12,
        brand: "Prada",
        name: "Рюкзак кожаный",
        category: "аксессуары",
        description: "Практичный кожаный рюкзак черного цвета",
        condition: "Отличное",
        price: 35000,
        originalPrice: 90000,
        image: "Prada Backpack"
    }
];

// Display all products on page load
window.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
});

// Function to display products
function displayProducts(productsToDisplay) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    if (productsToDisplay.length === 0) {
        productList.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #666;">Товары не найдены. Попробуйте изменить фильтры.</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-condition">${product.condition} состояние</div>
                <div class="product-price">
                    ${formatPrice(product.price)} ₽
                    <span class="product-original-price">${formatPrice(product.originalPrice)} ₽</span>
                </div>
            </div>
        `;
        
        productList.appendChild(productCard);
    });
}

// Function to filter products
function filterProducts() {
    const categoryFilter = document.getElementById('category').value;
    const brandFilter = document.getElementById('brand').value;

    let filteredProducts = products;

    // Filter by category
    if (categoryFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === categoryFilter
        );
    }

    // Filter by brand
    if (brandFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.brand === brandFilter
        );
    }

    displayProducts(filteredProducts);
}

// Function to format price with thousands separator
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
