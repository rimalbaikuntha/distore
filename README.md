# DI Bag House — website

Website for **DI Bag & Baggage House**, ladies premium bag store,
Synergy Road, Bharatpur-10, Chitwan. Static HTML/CSS/JS, no build step.

Open `index.html` in a browser, or preview locally:

```
python -m http.server 8777
```
then visit http://127.0.0.1:8777

---

## Where things live

```
index.html              the whole page
assets/css/style.css    layout, type, colour
assets/css/motion.css   the animation layer
assets/js/data.js       >>> products, store info, offer, FAQ, reviews  <<<
assets/js/motion.js     pinned hero chapters, 3D tilt, dock, magnetic buttons
assets/js/app.js        cart, filters, scroll reveals, WhatsApp order
assets/img/brand/       the official logo, in several forms
assets/img/products/    product photos
assets/img/editorial/   posters and store photos
```

**For everyday changes you only edit `assets/js/data.js`.**

---

## Where the content came from

- **Logo** — the official logo from the Facebook page, at 720px.
  `logo-full.png` (on white), `logo-full-alpha.png` (transparent),
  `logo-mark-alpha.png` (just the DI monogram, used in the header).
- **Product photos** — taken from the store's own Instagram feed
  (`@di.bag.house`) and from the festive poster.
- **Store details** — address, WhatsApp number, categories and the 15% offer
  are all taken from the store's own posters and Instagram bio.

Instagram only serves **640px** images to the public, so the product photos
are lower resolution than ideal. Replacing them with the original photos from
your phone will sharpen the whole site — see below.

---

## The animations

The hero is a **scroll-pinned chapter sequence**: one tall section that stays
fixed while you scroll through it, swapping headline, photo and colour palette
at each step. Scroll depth is set by the number of entries in `SLIDES`.

Each chapter shows **one** photo, in a frame beside the text, on a solid brand
colour with a soft glow behind it. There is deliberately no photo behind the
photo — the images from Instagram are only 640px, and the earlier attempt to
hide that with a blurred copy of the same image just looked like a duplicate.

- **Palette per chapter** — `TONES` at the top of `motion.js`. Each chapter gets
  a background, text colour and accent, cross-fading over 0.9s.
- **3D tilt** — product photos tilt toward the cursor, with a soft-light glow
  that follows it.
- **Dock** — the floating bar at the bottom appears once you are past the hero.
  Tapping a category filters the shop; the green button opens WhatsApp.
- **Magnetic buttons** — buttons lean toward the cursor as it approaches.
- **Circular menu** — the mobile menu opens as a circle growing from the button.

To make the hero shorter, remove entries from `SLIDES` in `data.js`.
Everything turns itself off for visitors with "reduce motion" enabled, and the
hero becomes a plain stacked section.

---

## Changing things

### Prices
Every product currently shows **"Price on WhatsApp"**, because no prices are
published on your Instagram or Facebook. To show a real price, put a number in:

```js
price: 4500,     // shows रू 4,500
price: null,     // shows "Price on WhatsApp"
was: 5200,       // optional old price, shown struck through
```

Mixed is fine — some products priced, some not. Totals in the cart and the
WhatsApp message adjust themselves.

### The festive offer bar
Top of `data.js`:

```js
offer: {
  show: true,          // set to false when the offer ends
  text: 'Christmas & New Year Offer — <b>Flat 15% OFF</b> ...',
  cta: 'Shop now'
}
```
Also remove the matching green strip in the Shop section of `index.html`
(search for `offerline`) when the offer finishes.

### WhatsApp number
```js
whatsapp: '9779849009680',          // country code + number, digits only
whatsappDisplay: '+977 9849009680',
```

### Products
Copy a `{ ... }` block in `PRODUCTS` and change the values. The `cat` field
creates filter buttons automatically, with the right counts.

### Better photos
Drop your own photo into `assets/img/products/` and point the product's `img:`
line at it. Keep the same filename and you do not have to edit anything.
Portrait, around 1000px wide, works best.

---

## How the WhatsApp order works

1. Customer adds bags to the cart (saved in their browser between visits).
2. They fill in name, phone, delivery area and address.
3. **Send order on WhatsApp** opens WhatsApp with the order already written:

```
*NEW ORDER — DI Bag House*

1. *Quilted Chain Shoulder Bag*
   Black · Handbags
   Qty 1 — please confirm the price

------------------------------
*Please confirm the total.*
(1 item)
------------------------------

*Name:* Sushmita Gurung
*Phone:* 98XXXXXXXX
*Delivery area:* Bharatpur, Chitwan
*Address:* Ward 10, near Synergy Chowk
```

4. The customer presses send. Nothing is charged on the website and no card
   details are ever collected.

---

## Check these before going live

- [ ] **Product names and descriptions** — I wrote these from the photos.
      Correct anything that is wrong about a bag.
- [ ] **Customer reviews** in `data.js` are placeholders. Replace with real ones
      or delete the section.
- [ ] **Opening hours** — currently Sun–Fri 10–8, Sat 11–6. Confirm.
- [ ] **Map pin** — centred on Synergy Chowk. Drop an exact pin if you want.
- [ ] **Monogram-patterned items** — three products show patterns associated
      with other brands. If those are replicas, putting them on a public
      website invites a trademark complaint. Say the word and I will swap them.
- [ ] Prices, if you want them shown.

---

## Browser support

Current Chrome, Edge, Firefox and Safari, desktop and mobile. Animation turns
itself off for visitors who have "reduce motion" enabled on their device.
