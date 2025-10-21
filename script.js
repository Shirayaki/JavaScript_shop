// JavaScript
console.log('Hello world!');

const products = [
    { name: '商品1', price: 1800, image: 'images/img01.png', inStock: true },
    { name: '商品2', price: 3500, image: 'images/img02.png', inStock: false },
    { name: '商品3', price: 1200, image: 'images/img03.png', inStock: true },
    { name: '商品4', price: 2100, image: 'images/img04.png', inStock: true },
    { name: '商品5', price: 10000, image: 'images/img05.png', inStock: false },
    { name: '商品5', price: 9999, image: 'images/img06.png', inStock: true },
    { name: 'カミキリムシ(外来種)', price: 300, image: 'images/kamikiri.JPG', inStock: true },
];

console.log('商品配列:', products);
console.log('商品数:', products.length);
console.log('2番目の商品:', products[1]);
console.log('1番目の商品名:', products[0].name);
console.log('値段', products[0].price);

const productContainer = document.getElementById('product-container');
const showAllBtn = document.getElementById('show-all');
const filterPriceBtn = document.getElementById('filter-price');
const filterExpenciveBtn = document.getElementById('filter-expencive');
const filterStockBtn = document.getElementById('filter-stock');

// --- 関数：商品の配列を受け取って、画面にカードを表示する ---
function displayProducts(productArray) {
    productContainer.innerHTML = ''; // 表示エリアを一度空にする

    productArray.forEach(product => {
        // 在庫状況に応じて表示を変える 
        // let stockStatus;
        // if (product.inStock) {
        //     stockStatus = '在庫あり';
        // } else {
        //     stockStatus = '在庫なし';
        // }前後で対応が取れてる

        const stockStatus = product.inStock ? '在庫あり' : '在庫なし';

        // カードのHTMLを文字列として組み立てる
        const cardHTML = `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h2>${product.name}</h2>
                <p class="price">¥${product.price.toLocaleString()}</p>
                <p class="stock">${stockStatus}</p>
            </div>
        `;
        // 組み立てたHTMLをコンテナに追加
        productContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}

//←ここにイベントを追加 一つ一つは独立している　処理はされる

showAllBtn.addEventListener('click', () => {
    displayProducts(products); // 全ての商品データをそのまま表示
});

filterPriceBtn.addEventListener('click', () => {
    // filterを使って、価格が2000円以下の商品だけを絞り込む
    const cheapProducts = products.filter(p => p.price <= 2000);
    displayProducts(cheapProducts); // 絞り込んだ結果を表示
});

filterExpenciveBtn.addEventListener('click', () => {
    // filterを使って、価格が10000円以下の商品だけを絞り込む
    const expenciveProducts = products.filter(p => p.price >= 10000);
    displayProducts(expenciveProducts); // 絞り込んだ結果を表示
});

filterStockBtn.addEventListener('click', () => {
    // filterを使って、在庫がある商品だけを絞り込む ===は比較
    const stockProducts = products.filter(p => p.inStock === true);
    displayProducts(stockProducts); // 絞り込んだ結果を表示
});

displayProducts(products); // 初期表示