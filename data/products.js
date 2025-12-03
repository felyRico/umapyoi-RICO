const products = [
  {
    id: 2,
    name: "Kaos Polos",
    description: "Kaos polos berbahan katun premium, nyaman digunakan sehari-hari.",
    price: 75000,
    stock: 100,
    category: "Fashion",
    image: "https://img.freepik.com/free-psd/blank-white-tshirt-wooden-hanger-mockup_191095-81044.jpg?t=st=1764643520~exp=1764647120~hmac=901745bb98a8706d59ee32aef9d56c232b5082f47af07272e6a00c1bd5f46983&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T02:46:06.026Z"
  },
  {
    id: 12,
    name: "Topi",
    description: "Topi yang nyaman digunakan sehari-hari.",
    price: 50000,
    stock: 10,
    category: "Fashion",
    image: "https://img.freepik.com/free-vector/vector-realistic-illustration-white-black-textile-baseball-cap-front-back-side-view_1441-558.jpg?t=st=1764643687~exp=1764647287~hmac=1aaaa7cca15543b4ba58834e300fbb87c2ea2d7c42ea85ec8a710111b4f2590d&w=1060",
    created_at: "2025-12-02T02:49:34.169Z",
    updated_at: "2025-12-02T02:49:34.169Z"
  },
  {
    id: 11,
    name: "Jam Dinding Minimalis",
    description: "Jam dinding desain minimalis modern cocok untuk ruang tamu atau kantor.",
    price: 89000,
    stock: 100,
    category: "Dekorasi Rumah",
    image: "https://img.freepik.com/free-photo/view-wall-clock-still-life_23-2150417263.jpg?t=st=1764643883~exp=1764647483~hmac=27655903df305055e9dd109a5cc89488c47b67f3ada7917cf7c62d6b1fd2541f&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T02:51:49.086Z"
  },
  {
    id: 8,
    name: "Powerbank Anker 10.000mAh",
    description: "Powerbank cepat isi ulang dengan kapasitas 10.000mAh dan dual output.",
    price: 349000,
    stock: 25,
    category: "Elektronik",
    image: "https://img.freepik.com/free-photo/black-power-bank-digital-device_53876-96820.jpg?t=st=1764644130~exp=1764647730~hmac=c787d2876d6349f5392b9202cbcb9d9885a250e06a3a35940203dbc1c2011006&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T02:56:18.920Z"
  },
  {
    id: 9,
    name: "Botol Minum Stainless 1L",
    description: "Botol minum stainless steel tahan panas dan dingin.",
    price: 99000,
    stock: 70,
    category: "Perlengkapan Rumah",
    image: "https://img.freepik.com/free-photo/thermos-adventure-trips_23-2148728774.jpg?t=st=1764644066~exp=1764647666~hmac=2c3c2d35513381ea823c8c3ff6f0d1499a9c0fed58ccb38b232043adca4827a6&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T02:57:18.332Z"
  },
  {
    id: 10,
    name: "Keyboard Mechanical RGB",
    description: "Keyboard mechanical dengan lampu RGB dan switch tactile.",
    price: 475000,
    stock: 40,
    category: "Elektronik",
    image: "https://img.freepik.com/free-photo/keyboard-with-neon-lights-high-angle_23-2149680226.jpg?t=st=1764644271~exp=1764647871~hmac=76e87f9fd0b83787db8c2d2f231a196f17d42c2f22c865f0972a39a062a4532b&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T02:58:29.802Z"
  },
  {
    id: 7,
    name: "Buku Belajar JavaScript Dasar",
    description: "Panduan lengkap untuk pemula belajar bahasa pemrograman JavaScript.",
    price: 120000,
    stock: 30,
    category: "Buku",
    image: "https://img.freepik.com/free-psd/e-learning-concept-flyer-design_23-2148600173.jpg?t=st=1764644423~exp=1764648023~hmac=0595416252ef04bcd70b3b40d0d7ae96a6f74081fb39e23f6d4aa6306e3241f8&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T03:01:44.172Z"
  },
  {
    id: 6,
    name: "Kopi Arabika Gayo 250g",
    description: "Kopi Arabika Gayo dengan cita rasa kuat dan aroma khas dari Aceh.",
    price: 89000,
    stock: 50,
    category: "Makanan & Minuman",
    image: "https://img.freepik.com/free-photo/wooden-bowl-full-aroma-roasted-coffee-beans-high-quality-photo_114579-61679.jpg?t=st=1764644568~exp=1764648168~hmac=2c3075b6ae3c0d4c1a9916a5a13d9c7ea7d347de74fe346ac875435a1ecb10e3&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T03:03:11.924Z"
  },
  {
    id: 5,
    name: "Mouse Wireless Logitech M170",
    description: "Mouse wireless dengan konektivitas stabil dan baterai tahan lama.",
    price: 145000,
    stock: 85,
    category: "Elektronik",
    image: "https://img.freepik.com/free-photo/wireless-computer-mouse-with-sphere_23-2151991669.jpg?t=st=1764644632~exp=1764648232~hmac=375dcfa9c0bf0e3aa6c20fec45d535a25a261d1efb8255445d0b713e803b0ffa&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T03:04:12.837Z"
  },
  {
    id: 4,
    name: "Sepatu Sneakers Wanita",
    description: "Sneakers kasual untuk wanita dengan desain modern dan ringan.",
    price: 259000,
    stock: 40,
    category: "Fashion",
    image: "https://img.freepik.com/free-photo/pink-canvas-sneakers-with-polka-dot-unisex-footwear-fashion_53876-106039.jpg?t=st=1764644698~exp=1764648298~hmac=a3083683b62c818bf4dc4eb4bd4a0c247a7f640874fa686e90159a1c8fff58ad&w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T03:05:52.528Z"
  }
  ,
  {
    id: 3,
    name: "Celana Jeans Pria",
    description: "Celana jeans slim fit dengan bahan stretch berkualitas.",
    price: 199000,
    stock: 60,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1060",
    created_at: "2025-10-22T06:47:24.822Z",
    updated_at: "2025-12-02T03:06:00.000Z"
  }
]

export default products;