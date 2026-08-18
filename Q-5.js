const products = [
  { name: "Laptop", category: "Electronics", stock: 50, pricePerUnit: 1000 },
  { name: "Phone", category: "Electronics", stock: 150, pricePerUnit: 500 },
  { name: "T-shirt", category: "Clothing", stock: 40, pricePerUnit: 20 },
  { name: "Jeans", category: "Clothing", stock: 90, pricePerUnit: 40 },
  { name: "Watch", category: "Accessories", stock: 70, pricePerUnit: 150 }
];

// Step 1: Find low-stock products
const lowStockProducts = products.filter(product => product.stock < 100);

// Step 2: Create reorder information
const reorderProducts = lowStockProducts.map(product => ({
  name: product.name,
  category: product.category,
  reorderCost: product.pricePerUnit * (100 - product.stock)
}));

// Step 3: Group by category and calculate total reorder cost
const categoryTotals = reorderProducts.reduce((acc, product) => {
  if (!acc[product.category]) {
    acc[product.category] = 0;
  }

  acc[product.category] += product.reorderCost;

  return acc;
}, {});

// Step 4: Sort categories by total reorder cost (descending)
const result = Object.fromEntries(
  Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
);

console.log(result);