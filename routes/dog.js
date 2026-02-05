const express = require('express');
const router = express.Router();
const axios = require('axios');

// Dog API endpoint
const DOG_API_URL = 'https://dog.ceo/api/breeds/image/random';

router.get('/', async (req, res) => {
  try {
    // Call Dog API to get a random dog image
    const response = await axios.get(DOG_API_URL);
    const dogData = response.data;

    // Render the page with dog image
    res.render('dog', {
      title: 'Random Dog Image',
      imageUrl: dogData.message,
      status: dogData.status
    });
  } catch (error) {
    console.error('Error fetching dog image:', error);
    res.render('dog', {
      title: 'Error',
      imageUrl: null,
      status: 'error',
      error: 'Failed to fetch dog image'
    });
  }
});

module.exports = router;
