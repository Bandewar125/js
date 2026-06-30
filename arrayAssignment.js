const productPrices = [15.50, 60.00, 45.00, 120.00, 30.00, 55.00];


const discountedPrices = productPrices.map(price => Math.round(price * 0.9 * 100) / 100); // here write a code to round off to 2 decimal places


const affordableProducts = discountedPrices.filter(price => price < 50);

const totalCost = affordableProducts.reduce((sum, price) => sum + price, 0);

console.log(discountedPrices);
console.log(affordableProducts);
console.log(totalCost);

