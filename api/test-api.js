#!/usr/bin/env node

// Test script for AI category generation

const testCategory = async (category) => {
  try {
    console.log(`Testing category: "${category}"`);
    const response = await fetch('http://localhost:3000/api/generate-category', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ category }),
    });

    if (!response.ok) {
      console.error(`Error: ${response.status} ${response.statusText}`);
      const errorData = await response.json();
      console.error('Error details:', errorData);
      return;
    }

    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));
    console.log(`Generated ${data.words?.length || 0} words`);
  } catch (error) {
    console.error('Test failed:', error.message);
  }
};

// Test multiple categories
const categories = [
  'películas de terror',
  'Messi',
  'programación',
  'dinosaurios',
  'comida argentina'
];

(async () => {
  for (const cat of categories) {
    await testCategory(cat);
    console.log('---');
    // Wait a bit between requests
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
})();