/* ==========================================================================
   DI STORE — site data  (ladies bags only)
   Edit this file to change products, prices, store info and testimonials.
   Nothing else needs touching for day-to-day updates.
   ========================================================================== */

const STORE = {
  name: 'DI Store',
  tagline: 'Ladies premium bag store in Chitwan',
  // --- WhatsApp orders land here. Country code + number, digits only. ---
  whatsapp: '9779849009680',
  whatsappDisplay: '+977 9849009680',
  phone: '+977 9849009680',
  address: 'Bharatpur, Chitwan, Nepal',
  addressShort: 'Bharatpur, Chitwan',
  mapQuery: 'Bharatpur, Chitwan, Nepal',
  hours: [
    { d: 'Sunday \u2013 Friday', t: '10:00 AM \u2013 8:00 PM' },
    { d: 'Saturday', t: '11:00 AM \u2013 6:00 PM' }
  ],
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/di.bag.house/' },
    { name: 'Facebook',  url: 'https://www.facebook.com/dibagandbaggage/' },
    { name: 'TikTok',    url: 'https://www.tiktok.com/@di.bag.house' },
    { name: 'Threads',   url: 'https://www.threads.com/@di.bag.house' }
  ],
  currency: '\u0930\u0942' // रू
};

/* Hero slides -------------------------------------------------------------- */
const SLIDES = [
  {
    kicker: 'Ladies Premium Bags \u00b7 Chitwan',
    title: 'CARRIED WITH INTENTION',
    text: 'Handbags, totes, slings and clutches \u2014 chosen piece by piece for women who actually use their bags.',
    img: 'assets/img/editorial/ed-corridor.jpg',
    cta: { label: 'Shop all bags', href: '#shop' }
  },
  {
    kicker: 'Signature Piece',
    title: 'THE CRIMSON AARA',
    text: 'A sculpted top-handle in full-grain leather. The one bag that lifts an everyday outfit.',
    img: 'assets/img/products/bag-01-crimson.jpg',
    cta: { label: 'View the Aara', href: '#shop' }
  },
  {
    kicker: 'Quality First',
    title: 'LEATHER THAT LASTS',
    text: 'Every bag is checked by hand before it reaches the shelf \u2014 stitching, lining, hardware, zips.',
    img: 'assets/img/editorial/craft-leather.jpg',
    cta: { label: 'How we choose', href: '#craft' }
  },
  {
    kicker: 'Everyday Carry',
    title: 'FROM DESK TO DUSK',
    text: 'Totes that hold a laptop, a tiffin and a late-evening plan without ever looking like they do.',
    img: 'assets/img/editorial/ed-street.jpg',
    cta: { label: 'Shop totes', href: '#shop' }
  },
  {
    kicker: 'Visit The Store',
    title: 'FIND US IN CHITWAN',
    text: 'Come try every bag in daylight, with your own things inside it, before you decide.',
    img: 'assets/img/products/bag-09-teal.jpg',
    cta: { label: 'Store & directions', href: '#visit' }
  }
];

/* Products ----------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 'aara-crimson', name: 'Aara Top-Handle Handbag', cat: 'Handbags',
    price: 6450, was: 7900, badge: 'Bestseller',
    img: 'assets/img/products/bag-01-crimson.jpg',
    alt: 'Crimson structured top-handle ladies handbag',
    color: 'Crimson', material: 'Full-grain leather',
    size: '27 \u00d7 20 \u00d7 11 cm', strap: 'Top handle + detachable sling',
    blurb: 'A sculpted day bag with a gold-tone push lock. Holds a 10-inch tablet, long wallet and a full make-up pouch.',
    features: ['Gold-tone push lock', 'Soft suede-feel lining', 'Detachable shoulder strap', 'Protective base studs'],
    stock: 4
  },
  {
    id: 'terai-woven', name: 'Terai Woven Handbag', cat: 'Handbags',
    price: 5200, was: null, badge: 'Handmade',
    img: 'assets/img/products/bag-02-woven.jpg',
    alt: 'Marigold hand-woven ladies handbag with top handle',
    color: 'Marigold', material: 'Hand-woven leather strips',
    size: '25 \u00d7 19 \u00d7 10 cm', strap: 'Top handle + long sling',
    blurb: 'Woven panel by panel, so no two pieces carry exactly the same pattern.',
    features: ['Hand-woven panels', 'Brass-tone hardware', 'Cotton canvas lining', 'Magnetic flap closure'],
    stock: 2
  },
  {
    id: 'meera-blush', name: 'Meera Chain Sling', cat: 'Sling & Crossbody',
    price: 4850, was: 5600, badge: null,
    img: 'assets/img/products/bag-03-blush.jpg',
    alt: 'Blush pink chevron sling bag with gold chain strap',
    color: 'Blush', material: 'Smooth vegan leather',
    size: '22 \u00d7 14 \u00d7 7 cm', strap: 'Gold chain, 120 cm drop',
    blurb: 'Light enough to forget you are wearing it. Chevron front panel, three card slots inside.',
    features: ['Removable chain strap', 'Three interior card slots', 'Wipe-clean finish', 'Fits a 6.7" phone'],
    stock: 7
  },
  {
    id: 'stone-stud', name: 'Stone Studded Sling', cat: 'Sling & Crossbody',
    price: 5900, was: null, badge: 'New',
    img: 'assets/img/products/bag-04-stone.jpg',
    alt: 'Grey studded ladies sling bag with chain strap',
    color: 'Stone grey', material: 'Pebbled leather',
    size: '24 \u00d7 16 \u00d7 8 cm', strap: 'Chain + leather shoulder',
    blurb: 'Pyramid studs on a clean grey body \u2014 the piece that sharpens an otherwise plain kurta or dress.',
    features: ['Hand-set pyramid studs', 'Structured body holds shape', 'Interior zip pocket', 'Dust bag included'],
    stock: 5
  },
  {
    id: 'office-satchel', name: 'Office Satchel', cat: 'Handbags',
    price: 7250, was: 8400, badge: null,
    img: 'assets/img/products/bag-05-satchel.jpg',
    alt: 'Ash grey ladies office satchel with buckle straps',
    color: 'Ash grey', material: 'Textured leather',
    size: '30 \u00d7 22 \u00d7 12 cm', strap: 'Top handle + adjustable sling',
    blurb: 'Twin buckles and a flat base that stands on its own. For women who carry files, not just a phone.',
    features: ['Fits A4 files', 'Padded 13" laptop sleeve', 'Twin buckle straps', 'Reinforced corner stitching'],
    stock: 3
  },
  {
    id: 'rapti-backpack', name: 'Rapti Ladies Backpack', cat: 'Backpacks',
    price: 8900, was: null, badge: 'Limited',
    img: 'assets/img/products/bag-06-backpack-tan.jpg',
    alt: 'Tan brown leather ladies backpack',
    color: 'Rapti tan', material: 'Vegetable-tanned leather',
    size: '38 \u00d7 28 \u00d7 14 cm', strap: 'Padded adjustable shoulders',
    blurb: 'Tanned without harsh chemicals, so the colour deepens with every season you carry it.',
    features: ['Vegetable-tanned hide', 'Fits a 15" laptop', 'Hidden anti-theft back pocket', 'Develops a natural patina'],
    stock: 2
  },
  {
    id: 'noir-quilted', name: 'Noir Quilted Evening Bag', cat: 'Clutch & Evening',
    price: 6100, was: null, badge: 'Bestseller',
    img: 'assets/img/products/bag-08-quilted.jpg',
    alt: 'Black quilted evening bag with gold chain and accessories',
    color: 'Noir', material: 'Quilted soft-touch leather',
    size: '23 \u00d7 15 \u00d7 7 cm', strap: 'Chain-and-leather, adjustable',
    blurb: 'The black bag that works at a wedding and a work call. Diamond quilting, gold chain.',
    features: ['Diamond quilted body', 'Adjustable chain strap', 'Back slip pocket', 'Gold-tone turn lock'],
    stock: 6
  },
  {
    id: 'emerald-shoulder', name: 'Emerald Shoulder Bag', cat: 'Clutch & Evening',
    price: 7600, was: null, badge: 'New',
    img: 'assets/img/products/bag-09-teal.jpg',
    alt: 'Emerald green leather shoulder bag with gold clasp',
    color: 'Emerald', material: 'Polished leather',
    size: '26 \u00d7 18 \u00d7 9 cm', strap: 'Short shoulder + long sling',
    blurb: 'Deep green with a sculpted gold clasp \u2014 a colour that starts to read as a neutral once you own it.',
    features: ['Sculpted gold clasp', 'Two strap drop lengths', 'Soft-touch lining', 'Holds phone, wallet and keys'],
    stock: 4
  },
  {
    id: 'chitwan-tote', name: 'Chitwan Everyday Tote', cat: 'Totes',
    price: 5750, was: 6500, badge: 'Bestseller',
    img: 'assets/img/products/bag-10-tote-teal.jpg',
    alt: 'Teal and tan ladies everyday tote carried on the arm',
    color: 'Teal / tan', material: 'Two-tone leather',
    size: '34 \u00d7 27 \u00d7 13 cm', strap: 'Double rolled handles',
    blurb: 'Our house tote. Laptop, tiffin, umbrella \u2014 and still room for whatever the day adds.',
    features: ['Fits a 14" laptop', 'Inner magnetic clasp', 'Two slip + one zip pocket', 'Rolled comfort handles'],
    stock: 9
  },
  {
    id: 'bloom-tote', name: 'Bloom Print Tote', cat: 'Totes',
    price: 4990, was: null, badge: null,
    img: 'assets/img/products/bag-11-floral.jpg',
    alt: 'Floral printed structured ladies tote bag',
    color: 'Bloom print', material: 'Coated canvas + leather trim',
    size: '32 \u00d7 25 \u00d7 14 cm', strap: 'Top handles + sling',
    blurb: 'A printed canvas body with leather corners \u2014 light for the heat, easy to wipe down after the dust.',
    features: ['Wipe-clean coated canvas', 'Leather corner trims', 'Detachable sling', 'Interior key leash'],
    stock: 8
  }
];

/* Lookbook gallery --------------------------------------------------------- */
const LOOKBOOK = [
  { img: 'assets/img/editorial/ed-street.jpg',        cap: 'On the road to Sauraha' },
  { img: 'assets/img/editorial/ed-milan.jpg',         cap: 'The sling, styled up' },
  { img: 'assets/img/products/bag-02-woven.jpg',      cap: 'Hand-woven, up close' },
  { img: 'assets/img/editorial/ed-beach.jpg',         cap: 'Summer, lightly packed' },
  { img: 'assets/img/editorial/ed-yellow.jpg',        cap: 'Colour as a neutral' },
  { img: 'assets/img/products/bag-10-tote-teal.jpg',  cap: 'The everyday tote' },
  { img: 'assets/img/editorial/ed-field.jpg',         cap: 'Festival season' },
  { img: 'assets/img/editorial/ed-shopping.jpg',      cap: 'Dashain haul day' },
  { img: 'assets/img/editorial/craft-leather.jpg',    cap: 'Checked by hand' }
];

/* Testimonials ------------------------------------------------------------- */
const REVIEWS = [
  { name: 'Sushmita Gurung', from: 'Bharatpur, Chitwan', stars: 5,
    text: 'I ordered the Chitwan Tote on WhatsApp at night and it arrived the next afternoon. The leather is far better than I expected for the price.' },
  { name: 'Anjali Thapa', from: 'Narayangarh', stars: 5,
    text: 'Went to the store just to look. Came out with the Aara. They let me try every bag with my own things inside \u2014 nobody rushed me.' },
  { name: 'Prakriti Adhikari', from: 'Kathmandu', stars: 5,
    text: 'Had a bag couriered to Kathmandu as a gift. Packed properly, real leather, and they followed up after delivery to check it arrived safely.' },
  { name: 'Rita Shrestha', from: 'Hetauda', stars: 4,
    text: 'Two years on my Noir evening bag and the chain has not tarnished once. They re-stitched the strap for me free of charge.' }
];

/* FAQ ---------------------------------------------------------------------- */
const FAQS = [
  { q: 'How do I place an order?',
    a: 'Add the bags you want to your cart, open the cart, fill in your name and address, then press <strong>Send order on WhatsApp</strong>. Your full order is written into a WhatsApp message for you \u2014 just hit send. We confirm stock and delivery during working hours.' },
  { q: 'Do you deliver outside Chitwan?',
    a: 'Yes. Inside Bharatpur and Narayangarh we deliver within 24 hours. The rest of Nepal goes by courier and usually takes 2\u20134 working days. Delivery charges are confirmed on WhatsApp before you pay anything.' },
  { q: 'How do I pay?',
    a: 'Cash on delivery inside Chitwan. For courier orders we accept eSewa, Khalti, Fonepay or bank transfer. We never ask for card or OTP details over chat.' },
  { q: 'Is the leather genuine?',
    a: 'Where a bag says full-grain or vegetable-tanned leather, it is genuine leather. Where it says vegan leather or coated canvas, it is not \u2014 every product card states the real material instead of calling everything "leather".' },
  { q: 'Can I exchange or return a bag?',
    a: 'Unused bags in original packaging can be exchanged within 7 days with the receipt. We do not refund cash, but you can swap for any bag of equal value or pay the difference.' },
  { q: 'Do you repair bags you have sold?',
    a: 'Yes. Stitching, strap and hardware repairs on any bag bought from us are free for the first year and charged at cost after that. Just bring it to the store.' },
  { q: 'Can I reserve a bag before coming to the store?',
    a: 'Message us on WhatsApp with the bag name. We hold any piece for 48 hours, no deposit needed.' },
  { q: 'Do you do bulk or corporate gifting?',
    a: 'We do \u2014 totes, clutches and office bags in quantity, with optional gift wrapping. Message us with the quantity and your timeline for a quote.' }
];
