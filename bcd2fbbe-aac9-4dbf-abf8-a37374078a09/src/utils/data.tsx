import React from 'react';
export const products = [{
  id: 1,
  name: 'Natural Cleanser',
  price: 200,
  image: "/photo_2025-09-20_21-42-57.jpg",
  description: 'Used to wash and cleanse the face. Removes dirt and natural skin build-up.',
  benefits: ['Removes dirt and impurities', 'Cleanses deep into pores', '100% Natural ingredients', 'Gentle on sensitive skin'],
  usage: 'Mix with water before applying to face. Massage gently and rinse thoroughly.',
  category: 'cleanser'
}, {
  id: 2,
  name: 'Skin Brightening Cream',
  price: 200,
  image: "/photo_2025-09-20_21-42-58.jpg",
  description: 'Brightens the skin and gives natural glow. Helps reduce facial hair growth when used often.',
  benefits: ['Brightens skin tone', 'Reduces facial hair growth', 'Removes dark spots and blemishes', 'Mix with milk, honey, or water before applying'],
  usage: 'Apply a thin layer to clean skin. For best results, use daily.',
  category: 'cream'
}, {
  id: 3,
  name: 'Moisturizing Treatment',
  price: 200,
  image: "/photo_2025-09-20_21-42-59.jpg",
  description: 'Brightens the skin and gives moisture. Reduces excess oil on the face.',
  benefits: ['Moisturizes dry skin', 'Balances oil production', 'Strengthens skin barrier', 'Reduces redness and dark spots', 'Helps reduce pimples and acne', 'Makes skin smooth and soft'],
  usage: 'Apply to clean skin morning and night. Gently massage until absorbed.',
  category: 'treatment'
}, {
  id: 4,
  name: 'Rose Water Spray',
  price: 200,
  image: "/photo_2025-09-20_21-43-01.jpg",
  description: 'Hydrates the skin and gives moisture. Balances excess oil on the face.',
  benefits: ['Hydrates and refreshes skin', 'Balances oil production', 'Soothes skin irritation after sun exposure', 'Protects skin from acne and blemishes'],
  usage: 'Spray directly on face, or mix with kesil, turmeric, or rice powder.',
  category: 'toner'
}, {
  id: 5,
  name: 'Natural Exfoliating Mask',
  price: 200,
  image: "/photo_2025-09-20_21-42-55.jpg",
  description: '100% Natural exfoliating mask for deep cleansing and skin renewal.',
  benefits: ['Removes dead skin cells', 'Brightens complexion', 'Unclogs pores', 'Improves skin texture'],
  usage: 'Apply to clean skin, leave for 15 minutes, then rinse with warm water.',
  category: 'mask'
}];
export const categories = [{
  id: 'all',
  name: 'All Products'
}, {
  id: 'cleanser',
  name: 'Cleansers'
}, {
  id: 'cream',
  name: 'Creams'
}, {
  id: 'treatment',
  name: 'Treatments'
}, {
  id: 'toner',
  name: 'Toners'
}, {
  id: 'mask',
  name: 'Masks'
}];
export const testimonials = [{
  id: 1,
  name: 'Sarah L.',
  text: 'These natural products transformed my skin! The rose water spray is now a permanent part of my routine.',
  rating: 5
}, {
  id: 2,
  name: 'Michael T.',
  text: "I've struggled with oily skin for years. The natural cleanser has helped balance my skin without drying it out.",
  rating: 5
}, {
  id: 3,
  name: 'Amina K.',
  text: 'The brightening cream really works! My dark spots have faded significantly after just a month of use.',
  rating: 4
}];