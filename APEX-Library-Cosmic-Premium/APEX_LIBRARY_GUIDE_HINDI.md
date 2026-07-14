# APEX Library Website — Complete Use, Update & Publish Guide

Yeh guide APEX Library ke Cosmic Premium React website ko **test**, **update**, **admin se manage** aur **live publish** karne ke liye hai.

---

## 1. Aapko kaunsi ZIP file kab use karni hai?

| File | Kab use karein | Isme kya hai |
|---|---|---|
| `apex-library-cosmic-premium-source.zip` | Website edit/change karne ke liye | Complete editable source code, package files, README aur yeh guide |
| `apex-library-cosmic-premium-deploy.zip` | Hosting par turant upload karne ke liye | Ready production `dist` folder |

> **Fastest live method:** Deploy ZIP ko extract karke uske `dist` folder ke **andar wali files** hosting par upload karein.
>
> **Important:** `node_modules` hosting par upload karne ki zarurat nahi hoti.

---

## 2. Website ko computer par test kaise karein?

### Pehle Node.js install karein
1. Browser mein `nodejs.org` open karein.
2. **LTS version** download/install karein.
3. Computer restart nahi karna hota; installation ke baad Command Prompt/Terminal open kar sakte hain.

### Source project run karne ke commands
1. `apex-library-cosmic-premium-source.zip` extract karein.
2. Extracted folder `APEX-Library-Cosmic-Premium` open karein.
3. Us folder mein Terminal / Command Prompt open karein.
4. Yeh commands one by one run karein:

```bash
npm install
npm run dev
```

5. Terminal mein ek local link dikhega, normally:

```text
http://localhost:5173/
```

6. Is link ko Chrome mein open karein.

### Production build banane ke liye

```bash
npm run build
```

Iske baad `dist` folder banega. Yehi final static website folder hota hai.

### Code quality verify karne ke liye

```bash
npm run lint
npm run build
```

Current project mein lint aur production build successful hain.

---

## 3. Mobile par kya test karna hai?

Chrome mein website open karke `F12` → **Toggle Device Toolbar** choose karein. In screen sizes ko check karein:

- 360 × 800 (small Android)
- 390 × 844 (modern phone)
- 412 × 915 (large Android)
- 768 × 1024 (tablet)
- Desktop width

### Mobile checklist

- Hamburger menu open/close ho raha hai.
- Home ke bottom buttons: **Book Seat**, **Call**, WhatsApp work kar rahe hain.
- All pages par content sideways scroll nahi ho raha.
- Shifts page par mobile cards show ho rahe hain, wide table nahi.
- Forms mein phone number 10 digits tak accept ho raha hai.
- Gallery lightbox close aur left/right navigation work kar rahi hai.
- Footer links, map, call aur WhatsApp buttons check karein.
- Slow internet test ke liye DevTools Network mein “Fast 3G” select karke dekh sakte hain.

---

## 4. Admin panel ka use kaise karein?

Live website par admin URL:

```text
https://aapka-domain.com/#/admin
```

Local testing par:

```text
http://localhost:5173/#/admin
```

### Admin password

```text
apex2025
```

### Admin panel se kya control hoga?

1. **Overview**
   - Total seats
   - Occupied seats
   - Available seats
   - Occupancy percentage
   - Pending aur confirmed enquiry count

2. **Seat control**
   - Boys/Girls occupied seat count `+`, `–` ya number field se change karein.
   - **Save availability** click karna zaruri hai.
   - Public home page ki live seat availability update ho jayegi.
   - Reset button unsaved changes hata deta hai.

3. **Enquiries**
   - Website form se aayi enquiries list mein dikhengi.
   - WhatsApp button se student ko message kar sakte hain.
   - Enquiry ko **Confirm** ya **Cancel** mark kar sakte hain.

### Bahut important limitation

Current version mein admin data **browser local storage** mein save hota hai:

- Seat update aur enquiry list sirf usi browser/device par dikhegi jahan admin use kiya gaya ho.
- Different phone/laptop par same data automatically sync nahi hoga.
- Browser data clear karne par local enquiry/seat data reset ho sakta hai.
- Password source code mein present hai; isliye ye static-demo/basic management solution hai, bank-level secure system nahi.

**Real multi-device admin system** ke liye backend/database banana next upgrade hona chahiye.

---

## 5. Website ko live kaise karein? (3 easy methods)

Website **Vite static site** hai. Isliye Netlify, Cloudflare Pages, Vercel, Hostinger/cPanel — sab par host ho sakti hai.

### Method A — Netlify Drop (sabse easy)

1. `apex-library-cosmic-premium-deploy.zip` extract karein.
2. Usme `dist` folder milega.
3. `app.netlify.com/drop` open karein.
4. Netlify account sign in karein.
5. `dist` folder ko page par drag-and-drop karein.
6. Netlify aapko temporary live link dega.
7. Is link ko mobile par test karein.

**Note:** Folder ke andar `index.html` hona chahiye. `dist` ke andar files upload honi chahiye.

### Method B — Hostinger / cPanel hosting

1. Hosting account ka **File Manager** open karein.
2. `public_html` folder open karein.
3. Purani website files ka backup lein.
4. Deploy ZIP extract karein.
5. `dist` folder ke **andar ki saari files aur assets folder** select karein.
6. Unko `public_html` ke root mein upload karein.
7. Confirm karein ki path exactly yeh ho:

```text
public_html/index.html
public_html/assets/...
```

Yeh galat setup hai:

```text
public_html/dist/index.html
```

8. Domain open karke hard refresh karein: `Ctrl + F5`.

### Method C — Vercel / GitHub (developer-friendly)

1. Source ZIP extract karke GitHub repo mein upload/push karein.
2. `vercel.com` par project import karein.
3. Framework: **Vite** select karein.
4. Build command:

```text
npm run build
```

5. Output directory:

```text
dist
```

6. Deploy click karein.

---

## 6. Custom domain connect karna

Example: `apexlibrary.in` ya `apexlibrarybansdih.in`

1. Domain Namecheap, GoDaddy, Hostinger, BigRock etc. se buy karein.
2. Hosting provider dashboard mein **Add custom domain** click karein.
3. Provider ke diye hue DNS records copy karein:
   - Usually `A` record ya `CNAME` record.
4. Domain provider ke DNS panel mein records paste/save karein.
5. SSL/HTTPS activate hone dein. Netlify/Vercel/Cloudflare free SSL dete hain.
6. DNS propagation 5 minutes se 24 hours le sakta hai.

Hash-based routes (`#/admin`, `#/contact`) use hui hain, isliye static hosting par extra redirect rule ki zarurat nahi hoti.

---

## 7. Website ke important details kaise change karein?

### Phone, WhatsApp, address, Maps link

Project mein currently yeh details hain:

- Phone / WhatsApp: `6393361125`
- Address: `Bansdih Maniyar Road, Near Rudra Bharat Gas Office, Bansdih, Ballia, Uttar Pradesh`
- Maps link: `https://maps.app.goo.gl/xodnSFtjkzM1ykuu9`

Agar change karna ho, VS Code mein global search (`Ctrl + Shift + F`) se old number ya address search karein aur replace karein.

### Admin password

File:

```text
src/pages/admin/AdminDashboard.tsx
```

Line ke paas yeh value milegi:

```ts
const adminPassword = 'apex2025';
```

Isme naya password set kar sakte hain. Change ke baad:

```bash
npm run build
```

> Static frontend mein password fully secure nahi hota. Real protected password ke liye backend authentication zaruri hai.

### Seat counts / initial values

File:

```text
src/context/AppContexts.tsx
```

`defaultSeats` mein initial Boys/Girls total aur occupied seats update kar sakte hain.

### Shift timing aur fees

File:

```text
src/data/libraryData.ts
```

`shifts` array mein timing, duration, fixed seat status aur prices change karein.

### Notices / events / FAQs

Files:

```text
src/components/features/NoticeBoard.tsx
src/components/features/EventCalendar.tsx
src/data/libraryData.ts
```

Publish se pehle outdated notices/events ko current information se replace karein.

### Gallery mein real library photos lagana

Current gallery premium visual feature cards use karti hai. Real photos lagane ke liye:

1. AC hall, entrance, seating, girls section, washroom/lunch space ki clean horizontal photos lein.
2. Photos ko `src/assets/gallery/` folder mein rakhein.
3. `src/pages/Gallery.tsx` mein gallery cards ke icon/gradient ki jagah `<img>` use karein.
4. Photo upload se pehle students ki face/privacy permission check karein.

Real images add karna trust aur conversion ke liye sabse valuable next improvement hoga.

---

## 8. Go-live se pehle recommended upgrades

### Must do before serious promotion

- [ ] Real library photographs add karein.
- [ ] Google Business Profile create/update karein.
- [ ] Actual current notices/events set karein.
- [ ] Har shift ki real available seat count verify karein.
- [ ] Mobile Call/WhatsApp buttons physically test karein.
- [ ] Domain aur HTTPS activate karein.
- [ ] WhatsApp Business profile par Library name, photo, timing, greeting set karein.
- [ ] Google Maps listing ko exact pin/location ke saath verify karein.

### Next technical upgrade: backend + real admin

Agar website par enquiries regularly aayengi, then ye upgrade karna chahiye:

1. Secure login (email/OTP/password hash)
2. Cloud database (Supabase / Firebase / Node + MySQL)
3. Same seat data on every device
4. Real-time enquiry dashboard
5. Admin ke liye multiple users/roles
6. Automated WhatsApp/Email notification
7. Booking confirmation receipt
8. Analytics: traffic, source, conversion tracking

**Recommended simple stack:** Supabase (database + auth) + Vercel/Netlify hosting. Isse admin changes phone aur laptop dono par same dikhenge.

---

## 9. Daily operating process (recommended)

1. Morning: admin panel mein actual occupied seat count update karein.
2. Form/WhatsApp enquiry aate hi student ko reply karein.
3. Student confirm kare to admin panel se **Confirm** mark karein.
4. Shift full ho jaye to seat count update karein.
5. Weekly: notices aur events update karein.
6. Monthly: fee/shift timing change hai to source file update → build → deploy karein.

---

## 10. Important security and data note

Current static website is best for brochure + WhatsApp enquiry + one-device basic admin management.

Agar aap student Aadhaar, payments, sensitive personal data, multiple staff admins, ya live online booking accept karenge, to production backend and privacy/security setup mandatory hai. Sensitive documents ko browser local storage mein kabhi store na karein.

---

## 11. Quick command summary

```bash
# First setup
npm install

# Run locally
npm run dev

# Quality check
npm run lint

# Final production build
npm run build
```

After `npm run build`, upload the **contents of `dist`** to your host.
