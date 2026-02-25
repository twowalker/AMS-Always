exports.seed = async function(knex) {
  // Purana data delete karein taaki duplicate na ho
  await knex('products').del();
  
  // Naya sample data insert karein
  await knex('products').insert([
    {
      name: 'Classic White T-Shirt',
      description: '100% Cotton, comfortable summer wear.',
      price: 999.00,
      category: 'T-Shirt',
      image_url: 'https://placehold.co/400',
      stock: 50
    },
    {
      name: 'Slim Fit Blue Jeans',
      description: 'Durable and stylish slim fit denim.',
      price: 2499.00,
      category: 'Jeans',
      image_url: 'https://placehold.co/400',
      stock: 30
    },
    {
      name: 'Black Hoodie',
      description: 'Warm and cozy hoodie for winters.',
      price: 1899.00,
      category: 'Hoodie',
      image_url: 'https://placehold.co/400',
      stock: 20
    }
  ]);
};