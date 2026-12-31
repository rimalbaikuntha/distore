/* ==========================================================================
   DI BAG HOUSE — site data
   Products and photos taken from the store's own Instagram/Facebook pages.
   Edit this file to change products, prices, store info, reviews and FAQ.
   ========================================================================== */

const STORE = {
  name: 'DI Bag House',
  legalName: 'DI Bag & Baggage House',
  tagline: 'Ladies Premium Bag Store in Chitwan',
  // --- WhatsApp orders land here. Country code + number, digits only. ---
  whatsapp: '9779849009680',
  whatsappDisplay: '+977 9849009680',
  phone: '9849009680',
  address: 'Synergy Road, Bharatpur-10, Chitwan',
  addressShort: 'Synergy Chowk, Bharatpur-10',
  mapQuery: 'Synergy Chowk, Bharatpur, Chitwan, Nepal',
  delivery: 'All Nepal Delivery',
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
  currency: '\u0930\u0942', // रू
  // Announcement bar. Set show:false when the offer ends.
  offer: {
    show: true,
    text: 'Christmas &amp; New Year Offer \u2014 <b>Flat 15% OFF</b> \u00b7 Grab it before the offer ends',
    cta: 'Shop now'
  }
};

/* Hero slides -------------------------------------------------------------- */
const SLIDES = [
  {
    kicker: 'Ladies Premium Bags \u00b7 Bharatpur-10',
    title: 'YOUR STYLE, OUR PRIORITY',
    text: 'Handbags, carry bags, wallets and suitcases \u2014 picked for women who actually use their bags. Synergy Road, Chitwan.',
    img: 'assets/img/products/bag-structured-black.jpg',
    bg: 'assets/img/hero/bag-structured-black-bg.jpg',
    cta: { label: 'Shop all bags', href: '#shop' }
  },
  {
    kicker: 'Christmas & New Year Offer',
    title: 'FLAT 15% OFF',
    text: 'Our festive offer is running now across handbags, wallets and suitcases. Grab it before it ends.',
    img: 'assets/img/editorial/poster-offer.jpg',
    bg: 'assets/img/hero/poster-offer-bg.jpg',
    cta: { label: 'See the offer', href: '#shop' }
  },
  {
    kicker: 'Evening & Occasion',
    title: 'DRESSED FOR THE NIGHT',
    text: 'Clutches and small evening bags that finish an outfit instead of competing with it.',
    img: 'assets/img/products/bag-pearl-clutch.jpg',
    bg: 'assets/img/hero/bag-pearl-clutch-bg.jpg',
    cta: { label: 'Shop evening bags', href: '#shop' }
  },
  {
    kicker: 'Everyday Carry',
    title: 'BUILT FOR THE DAY',
    text: 'Roomy carry bags and totes that take a laptop, a tiffin and a change of plan.',
    img: 'assets/img/products/bag-monogram-tote.jpg',
    bg: 'assets/img/hero/bag-monogram-tote-bg.jpg',
    cta: { label: 'Shop carry bags', href: '#shop' }
  },
  {
    kicker: 'Visit The Store',
    title: 'FIND US AT SYNERGY CHOWK',
    text: 'Bharatpur-10, Chitwan \u2014 near Birendra Campus Chowk. Come try every bag in daylight.',
    img: 'assets/img/editorial/store-location.jpg',
    bg: 'assets/img/hero/store-location-bg.jpg',
    cta: { label: 'Store & directions', href: '#visit' }
  }
];

/* Products ------------------------------------------------------------------
   price: put a number (e.g. 4500) to show a price.
          leave it as null to show "Price on WhatsApp" instead.
   --------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 'quilted-black', name: 'Quilted Chain Shoulder Bag', cat: 'Handbags',
    price: null, was: null, badge: 'Bestseller',
    img: 'assets/img/products/bag-quilted-black.jpg',
    alt: 'Black quilted ladies shoulder bag with gold chain strap',
    color: 'Black', material: 'Quilted soft-touch leather',
    size: 'Medium \u00b7 fits phone, wallet, keys', strap: 'Gold chain shoulder strap',
    blurb: 'A textured black evening-into-office bag with a gold chain. The one that works with everything.',
    features: ['Gold-tone chain strap', 'Embossed quilted panel', 'Front clasp closure', 'Lined interior'],
    stock: null
  },
  {
    id: 'chain-black', name: 'Classic Chain Handbag', cat: 'Handbags',
    price: null, was: null, badge: null,
    img: 'assets/img/products/bag-chain-black.jpg',
    alt: 'Black structured ladies handbag with chain strap',
    color: 'Black', material: 'Smooth leather finish',
    size: 'Medium', strap: 'Chain + short handle',
    blurb: 'A clean structured shape that holds its form. Carry it by the handle or drop the chain over a shoulder.',
    features: ['Holds its structure', 'Two carry options', 'Interior pocket', 'Everyday size'],
    stock: null
  },
  {
    id: 'structured-black', name: 'Structured Office Handbag', cat: 'Handbags',
    price: null, was: null, badge: 'Bestseller',
    img: 'assets/img/products/bag-structured-black.jpg',
    alt: 'Woman carrying a black structured office handbag in store',
    color: 'Black', material: 'Premium leather finish',
    size: 'Large \u00b7 fits files and a tablet', strap: 'Top handles + sling',
    blurb: 'Our most asked-for office bag. Roomy enough for files without looking like a work bag.',
    features: ['Fits A4 files', 'Top handles + long sling', 'Multiple inner pockets', 'Flat base, stands upright'],
    stock: null
  },
  {
    id: 'pleated-maroon', name: 'Pleated Shoulder Bag', cat: 'Handbags',
    price: null, was: null, badge: 'New',
    img: 'assets/img/products/bag-pleated-maroon.jpg',
    alt: 'Maroon pleated ladies shoulder bag',
    color: 'Maroon', material: 'Pleated leather finish',
    size: 'Small \u2013 medium', strap: 'Adjustable shoulder strap',
    blurb: 'Soft vertical pleating in a deep maroon \u2014 a colour that lifts black and cream outfits both.',
    features: ['Vertical pleated body', 'Adjustable strap', 'Magnetic flap', 'Light to carry'],
    stock: null
  },
  {
    id: 'ivory-tophandle', name: 'Ivory Top-Handle Bag', cat: 'Handbags',
    price: null, was: null, badge: null,
    img: 'assets/img/products/bag-ivory-tophandle.jpg',
    alt: 'Ivory cream top-handle ladies handbag in the store',
    color: 'Ivory / cream', material: 'Textured leather finish',
    size: 'Medium', strap: 'Top handle + detachable sling',
    blurb: 'A neutral cream shape for daytime and functions. Pairs with sari, kurta and western both.',
    features: ['Detachable sling', 'Structured top handle', 'Gold-tone fittings', 'Protective base'],
    stock: null
  },
  {
    id: 'pink-tophandle', name: 'Rose Top-Handle Handbag', cat: 'Handbags',
    price: null, was: null, badge: 'Offer',
    img: 'assets/img/products/bag-pink-tophandle.jpg',
    alt: 'Rose pink top-handle ladies handbag with gold hardware',
    color: 'Rose pink', material: 'Premium leather finish',
    size: 'Medium', strap: 'Twin top handles + sling',
    blurb: 'The rose handbag from our festive window. Gold hardware, structured sides, roomy middle.',
    features: ['Gold-tone hardware', 'Twin top handles', 'Detachable long sling', 'Zip-top closure'],
    stock: null
  },
  {
    id: 'pearl-clutch', name: 'Pearl Evening Clutch', cat: 'Clutch & Evening',
    price: null, was: null, badge: null,
    img: 'assets/img/products/bag-pearl-clutch.jpg',
    alt: 'Woman in a black gown holding a pearl beaded evening clutch',
    color: 'Pearl white', material: 'Beaded finish',
    size: 'Small \u00b7 phone and essentials', strap: 'Hand-held, short chain',
    blurb: 'Beaded clutch for weddings and receptions. Small, light, and finished properly at the seams.',
    features: ['Beaded exterior', 'Short chain included', 'Clasp closure', 'Soft lining'],
    stock: null
  },
  {
    id: 'monogram-tote', name: 'Monogram Carry Tote', cat: 'Carry Bags',
    price: null, was: null, badge: null,
    img: 'assets/img/products/bag-monogram-tote.jpg',
    alt: 'Woman carrying a patterned monogram tote carry bag',
    color: 'Tan / brown', material: 'Coated canvas with leather trim',
    size: 'Large \u00b7 everyday carry', strap: 'Shoulder handles',
    blurb: 'A roomy patterned carry bag for college, office and travel days. Wipes clean easily.',
    features: ['Large main compartment', 'Wipe-clean exterior', 'Leather-trim handles', 'Inner zip pocket'],
    stock: null
  },
  {
    id: 'monogram-crossbody', name: 'Patterned Crossbody Bag', cat: 'Sling & Crossbody',
    price: null, was: null, badge: null,
    img: 'assets/img/products/bag-monogram-crossbody.jpg',
    alt: 'Patterned brown crossbody camera bag with adjustable strap',
    color: 'Brown', material: 'Coated canvas with leather trim',
    size: 'Small \u00b7 hands-free', strap: 'Long adjustable crossbody strap',
    blurb: 'Compact hands-free sling for market days and travel. Zip top, adjustable strap.',
    features: ['Adjustable crossbody strap', 'Zip-top closure', 'Front slip pocket', 'Lightweight'],
    stock: null
  },
  {
    id: 'wallet-checkered', name: 'Checkered Ladies Wallet', cat: 'Wallets',
    price: null, was: null, badge: 'Restocked',
    img: 'assets/img/products/wallet-checkered.jpg',
    alt: 'Brown checkered ladies long wallet',
    color: 'Brown check', material: 'Coated canvas',
    size: 'Long wallet', strap: '\u2014',
    blurb: 'Long wallet with card slots and a note section. Just restocked after selling out.',
    features: ['Multiple card slots', 'Note compartment', 'Snap closure', 'Slim profile'],
    stock: null
  },
  {
    id: 'wallet-pink', name: 'Rose Envelope Wallet', cat: 'Wallets',
    price: null, was: null, badge: null,
    img: 'assets/img/products/wallet-pink-envelope.jpg',
    alt: 'Rose pink envelope style ladies wallet with gold stud',
    color: 'Rose pink', material: 'Leather finish',
    size: 'Long wallet / clutch', strap: '\u2014',
    blurb: 'Envelope wallet with a gold stud \u2014 slim enough to double as a small evening clutch.',
    features: ['Gold stud closure', 'Doubles as a clutch', 'Card and note slots', 'Matches the rose handbag'],
    stock: null
  },
  {
    id: 'suitcase-blue', name: 'Cabin Trolley Suitcase', cat: 'Suitcases',
    price: null, was: null, badge: null,
    img: 'assets/img/products/suitcase-blue-cabin.jpg',
    alt: 'Navy blue hardshell cabin trolley suitcase with spinner wheels',
    color: 'Navy blue', material: 'Hardshell ABS',
    size: 'Cabin size', strap: 'Telescopic handle, spinner wheels',
    blurb: 'Hardshell cabin trolley with four spinner wheels and a built-in lock. Ribbed shell hides scuffs.',
    features: ['Four spinner wheels', 'Telescopic handle', 'Built-in lock', 'Cabin-friendly size'],
    stock: null
  }
];

/* Lookbook gallery --------------------------------------------------------- */
const LOOKBOOK = [
  { img: 'assets/img/products/bag-structured-black.jpg',     cap: 'In store, Bharatpur-10' },
  { img: 'assets/img/products/bag-pearl-clutch.jpg',         cap: 'Evening, done simply' },
  { img: 'assets/img/products/bag-monogram-tote.jpg',        cap: 'The everyday carry' },
  { img: 'assets/img/products/bag-quilted-black.jpg',        cap: 'Quilted and gold' },
  { img: 'assets/img/editorial/poster-range.jpg',            cap: 'Bags, wallets, suitcases' },
  { img: 'assets/img/products/bag-ivory-tophandle.jpg',      cap: 'Inside the shop' },
  { img: 'assets/img/products/bag-pleated-maroon.jpg',       cap: 'Pleated maroon' },
  { img: 'assets/img/editorial/store-location.jpg',          cap: 'Near Birendra Campus Chowk' },
  { img: 'assets/img/products/bag-chain-black.jpg',          cap: 'On the shelf' }
];

/* Testimonials --------------------------------------------------------------
   PLACEHOLDER — replace with real customer reviews before going live.
   --------------------------------------------------------------------------- */
const REVIEWS = [
  { name: 'Sushmita G.', from: 'Bharatpur, Chitwan', stars: 5,
    text: 'Messaged on WhatsApp in the evening and picked the bag up next day from Synergy Road. Simple and no pressure.' },
  { name: 'Anjali T.', from: 'Narayangarh', stars: 5,
    text: 'They let me try every bag with my own things inside before deciding. That is why I keep going back.' },
  { name: 'Prakriti A.', from: 'Kathmandu', stars: 5,
    text: 'Ordered a wallet and had it couriered to Kathmandu. Packed well and they followed up after delivery.' },
  { name: 'Rita S.', from: 'Hetauda', stars: 4,
    text: 'Good range of ladies bags for the price, and the staff actually know what is in stock.' }
];

/* FAQ ---------------------------------------------------------------------- */
const FAQS = [
  { q: 'How do I place an order?',
    a: 'Add the bags you want to your cart, open the cart, fill in your name and address, then press <strong>Send order on WhatsApp</strong>. Your full order is written into a WhatsApp message for you \u2014 just hit send. We reply with the price, stock and delivery details.' },
  { q: 'Why are prices not shown on the website?',
    a: 'Stock and prices change often, and festive offers change them again. Rather than show a number that may be out of date by the time you read it, we confirm the exact price on WhatsApp the moment you ask.' },
  { q: 'Do you deliver outside Chitwan?',
    a: 'Yes \u2014 we do <strong>All Nepal Delivery</strong>. Message us on WhatsApp with your location and we will confirm the delivery time and charge before you pay anything.' },
  { q: 'How do I pay?',
    a: 'Payment options are confirmed on WhatsApp when you order. We will never ask you for card numbers, PINs or OTP codes over chat \u2014 if anyone does, it is not us.' },
  { q: 'What do you sell?',
    a: 'Ladies premium bags, carry bags, wallets and suitcases \u2014 handbags, shoulder bags, slings, clutches, office bags, travel trolleys and matching wallets.' },
  { q: 'Can I exchange a bag?',
    a: 'Bring it to the shop at Synergy Road, Bharatpur-10 with your receipt, or message us on WhatsApp first and we will tell you what we can do.' },
  { q: 'Can I reserve a bag before coming to the store?',
    a: 'Yes \u2014 message us on WhatsApp with the bag name from this page and we will put it aside for you.' },
  { q: 'Where exactly is the shop?',
    a: 'Synergy Road, Bharatpur-10, Chitwan \u2014 at Synergy Chowk, near Birendra Campus Chowk. There is a map in the Visit section above.' },
  { q: 'Is the festive offer still running?',
    a: 'The Christmas and New Year offer is <strong>Flat 15% OFF</strong>. Offers do end \u2014 message us on WhatsApp to check it is still on before you come.' }
];
