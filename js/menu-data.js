// Меню Tulu. Переписано с фото бумажного меню (fiyat güncelleme: 15.10.2026).
// Чтобы поменять цену или позицию — правь только этот файл.
// Позже этот массив можно заменить запросом к базе данных.

const MENU = [
  {
    id: "sicak",
    title: "Sıcak İçecekler",
    items: [
      { name: "Küçük Çay", price: 110 },
      { name: "Türk Kahvesi", price: 210 },
      { name: "Türk Kahvesi Double", price: 250 },
      { name: "Espresso Single", price: 210 },
      { name: "Espresso Double", price: 270 },
      { name: "Macchiato", price: 250 },
      { name: "Cappuccino", price: 350 },
      { name: "Americano", price: 320 },
      { name: "Filtre Kahve", price: 320 },
      { name: "Latte", price: 350 },
      { name: "Strawberry Matcha Latte", price: 480 },
    ],
  },
  {
    id: "mocktails",
    title: "Mocktails",
    items: [
      { name: "Virgin Something", desc: "Passion, yeşil çay, Arnavut biberi, citrus blend", price: 750 },
      { name: "Virgin Amour", desc: "Kırmızı orman meyvesi, Bodrum mandalinası, citrus blend", price: 750 },
      { name: "Virgin Tulu", desc: "Bodrum mandalinası, yeşil elma, citrus blend", price: 750 },
      { name: "Virgin Verde", desc: "Kuzu kulağı, lemongrass, lime, citrus blend", price: 750 },
    ],
  },
  {
    id: "bitki",
    title: "Bitki Çayları",
    items: [
      { name: "Dreamy Tulsi", desc: "Portakallı, fesleğenli çay", price: 450 },
      { name: "Radiant Rooibos", desc: "Mangolu rooibos çayı", price: 450 },
      { name: "Linden After Dark", desc: "Melisalı bitki çayı", price: 450 },
      { name: "Ravishing Raspberry", desc: "Böğürtlenli bitki çayı", price: 450 },
    ],
  },
  {
    id: "soft",
    title: "Soft İçecekler",
    items: [
      { name: "Küçük Cam Su", price: 120 },
      { name: "Büyük Cam Su", price: 220 },
      { name: "Soda", price: 150 },
      { name: "Churchill", price: 175 },
      { name: "San Pellegrino 330 ml", price: 230 },
      { name: "San Pellegrino 750 ml", price: 350 },
      { name: "Kola / Zero / Fanta / Sprite", price: 210 },
      { name: "Red Bull", price: 350 },
      { name: "Ayran", price: 210 },
      { name: "Thomas Henry Slim", price: 250 },
      { name: "Thomas Henry Spicy Ginger", price: 250 },
      { name: "Schweppes Tonic / Lime", price: 210 },
      { name: "Ice Tea Şeftali / Limon / Mango", price: 210 },
      { name: "Ev Yapımı Limonata", price: 310 },
      { name: "Taze Portakal Suyu", price: 325 },
      { name: "Taze Greyfurt Suyu", price: 325 },
      { name: "Meyve Suyu Vişne / Kayısı / Karışık", price: 210 },
    ],
  },
  {
    id: "bar",
    title: "Bar",
    groups: [
      {
        title: "Vodka",
        items: [
          { name: "Absolut Elyx", price: 850 },
          { name: "Ketel One", price: 875 },
          { name: "Grey Goose", price: 1050 },
          { name: "Belvedere", price: 1050 },
          { name: "Beluga Gold", price: 2650 },
        ],
      },
      {
        title: "Gin",
        items: [
          { name: "Gin Mare", price: 975 },
          { name: "Tanqueray Ten", price: 900 },
          { name: "Beefeater Pink", price: 750 },
          { name: "Roku Gin", price: 950 },
          { name: "Hendrick's", price: 1100 },
          { name: "Monkey 47", price: 1150 },
          { name: "Ford's Gin", price: 950 },
        ],
      },
      {
        title: "Tequila & Mezcal",
        items: [
          { name: "Casamigos Blanco", price: 950 },
          { name: "Casamigos Reposado", price: 980 },
          { name: "Casamigos Añejo", price: 1100 },
          { name: "Altos Reposado", price: 980 },
          { name: "Altos Blanco", price: 950 },
          { name: "Don Julio 1942", price: 3250 },
          { name: "Casamigos Mezcal", price: 950 },
        ],
      },
      {
        title: "Rom & Konyak",
        items: [
          { name: "Captain Morgan Spiced Gold", price: 950 },
          { name: "Captain Morgan White Rum", price: 875 },
          { name: "Zacapa 23", price: 1100 },
          { name: "Martell VS", price: 925 },
          { name: "Martell VSOP", price: 950 },
          { name: "Martell XO", price: 2950 },
        ],
      },
      {
        title: "Blended Scotch Whisky",
        items: [
          { name: "JW Black Label", price: 850 },
          { name: "JW Gold Label", price: 950 },
          { name: "JW Double Black", price: 875 },
          { name: "Chivas 13 Extra Sherry", price: 850 },
          { name: "Chivas 18", price: 1050 },
          { name: "Dimple Golden Reserve", price: 900 },
          { name: "JW Blue Label", price: 3500 },
          { name: "Chivas 25", price: 4900 },
          { name: "Royal Salute 21", price: 2650 },
        ],
      },
      {
        title: "American Whiskey",
        items: [
          { name: "Maker's Mark", price: 950 },
          { name: "Woodford Reserve Rye", price: 1050 },
          { name: "Woodford Reserve Bourbon", price: 1000 },
          { name: "Bulleit Bourbon", price: 1100 },
        ],
      },
    ],
  },
];
