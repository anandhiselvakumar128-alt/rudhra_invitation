// Everything you need to change lives here. The invitation reads this file.
window.INVITE = {
  name: 'Rudhra',
  date: '2027-01-12',
  time: '18:00',   // 24-hour time, shown as 6:00 PM onwards
  venue: 'Nila Choru Restaurant',
  address: '',
  map: 'https://maps.app.goo.gl/tFFUwZmxTNQfUqg96',
  from: 'Amma and Appa',
  // Put the photos in the photos folder, then list them here in month order:
  // photos: ['photos/1.jpg', {photo: 'photos/2.jpg', zoom: 1.4, x: 60, y: 40}, ... 'photos/11.jpg']
  photos: [
    {photo: 'photos/1.jpg', zoom: 1, x: 67.42, y: 50},
    {photo: 'photos/2.jpg', zoom: 1, x: 50, y: 98.6},
    {photo: 'photos/3.jpg', zoom: 1, x: 55.35, y: 50},
    {photo: 'photos/4.jpg', zoom: 1, x: 78.41, y: 50},
    {photo: 'photos/5.jpg', zoom: 1, x: 22.65, y: 50},
    {photo: 'photos/6.jpg', zoom: 1.15, x: 70.99, y: 35.56},
    {photo: 'photos/7.jpg', zoom: 1.11, x: 97.94, y: 50},
    {photo: 'photos/8.jpg', zoom: 1, x: 1.37, y: 50},
    {photo: 'photos/9.jpg', zoom: 1, x: 50, y: 50},
    {photo: 'photos/10.jpg', zoom: 1, x: 50, y: 50},
    {photo: 'photos/11.jpg', zoom: 1, x: 50, y: 50}
  ],
  // the photo on the book cover and the round photo on the first page.
  // photo: 'photos/cover.jpg'. Left empty, the cover uses month 11 and the first page uses month 1.
  // zoom 1 to 3; x and y move the picture, 0 to 100
  cover:     {photo: 'photos/cover.jpg', zoom: 1, x: 50, y: 50},
  firstPage: {photo: 'photos/first.jpg', zoom: 1, x: 50, y: 100},
  // the wide photo above the parents' names, shown 3:2
  familyPhoto: {photo: 'photos/family.jpg', zoom: 1.07, x: 50, y: 50},
  // what Pacha the parrot says at each photo, matching its theme
  captions: [
    'A tiny flower opened, and our whole world changed!',      // 1 flower
    'Of all the sweet fruits, he is the sweetest!',            // 2 fruits
    'Hide the biscuits! The little cookie king is here!',      // 3 biscuits
    'Make way! The greatest little chef is cooking!',          // 4 cooking
    'All the money in the world? We choose him!',              // 5 money
    'Up in the sky he goes, and Onam comes alive!',            // 6 flight and Onam
    'Seven wonders in the world? No, now there are eight!',    // 7 seven wonders
    'The sun, the moon, the stars. They all shine for him!',   // 8 solar system
    'Start the engine! Nothing can stop him now!',             // 9 vehicle
    'Beware! The little lion has teeth!',                      // 10 teeth
    'Fresh vegetables! Come and meet the tiniest shopkeeper!'  // 11 vegetable shop
  ],
  // your own song, for example 'music/song.mp3'. Left empty, the original tune in music/jungle.mp3 plays
  music: ''
};
