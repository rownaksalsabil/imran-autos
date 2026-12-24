# Imran Autos — website
Live site: https://rs-imran-autos-shop.netlify.app
https://imran-autos-shop.onrender.com/

The website for **Imran Autos (ATV Quad Bike BD)**, Ittadir More, Jafrabad – Sankar Road, Dhaka 1207.

What it does:

- **Customers can browse without logging in.** They see products marked *In stock*, *Out of stock*, *New launch* or *Coming soon*. They can also read the news, blog, videos and FAQ, see the map and contact details, and send a message.
- **Customers log in to book a showroom visit, send an order request or write a review.** On their "My account" page they can see the shop's replies.
- **English / বাংলা switch** on every page.
- **Chat helper** in the corner. It answers from the FAQ and the product list, and otherwise offers Call / WhatsApp / Messenger.
- **Facebook, Instagram, TikTok and YouTube** links appear everywhere. The live Facebook page feed is on the Home and About pages. Videos from any of the four platforms play on the site.
- **Admin panel at `/admin`**, for the owner only. From there he manages:
  - Products and stock
  - Prices and photos
  - News and blog posts
  - Videos
  - FAQ
  - Reviews (approves them)
  - Orders, bookings and messages (replies and status)
  - Shop info: phone, address, map, hours, logo and social links

Built with TanStack Start (React) and Tailwind. **Supabase** (free plan) stores the data, logins and photos, and **Vercel** (free plan) hosts the site.

---

## One-time setup (about 30 minutes)

You need: a computer with **Node.js 20 or newer** (https://nodejs.org), **Git**, and a browser.

### 1. Put the code on GitHub

The repository `github.com/rownaksalsabil/imran-autos` is empty. Unzip this project. Open a terminal **inside the `imran-autos` folder**, the one that contains `package.json`, and run:

```bash
git init
git add .
git commit -m "Imran Autos website"
git branch -M main
git remote add origin https://github.com/rownaksalsabil/imran-autos.git
git push -u origin main
```

Check that `git status` doesn't list `.env` or `node_modules`. Both are in `.gitignore` and must never be uploaded.

### 2. Create the database (Supabase)

1. Go to https://supabase.com → **Start your project** and sign in with GitHub.
2. Click **New project**. Name it `imran-autos`, pick a strong database password (save it somewhere), choose the region **Singapore** (closest to Bangladesh), and click **Create**. Wait a minute or two.
3. In the left menu, open **SQL Editor** → **New query**. Open the file `supabase/schema.sql` from this project, copy **all** of it, paste it in and click **Run**. You should see "Success". This creates the tables, the security rules and the photo storage. It also adds the starter data: the shop details, 4 products taken from the Facebook posts, and 5 FAQs. Running it again later is safe.
4. In the left menu, open **Project Settings → API**. You need two values:
   - **Project URL** (looks like `https://abcd1234.supabase.co`)
   - **anon public** key (a long text starting with `eyJ…`)
5. In the project folder, copy `.env.example` to a new file named `.env` and fill in both values:
   ```
   VITE_SUPABASE_URL=https://abcd1234.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
   The anon key is meant to be public, because the database rules protect the data. **Never** put the `service_role` key anywhere in this project.
6. **Authentication → URL Configuration:** set **Site URL** to the website address. Use `http://localhost:3000` for now and change it after step 5. Under **Redirect URLs**, add `http://localhost:3000/**`, and later your real address followed by `/**`.

### 3. Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. You should see the site with the 4 starter products. Press `Ctrl + C` in the terminal to stop it.

### 4. Make the owner the admin

1. On the website, click **Log in → Create account** and sign up with the owner's email (`imranshupto@gmail.com`). Then click the confirmation link that Supabase emails him.
2. In Supabase **SQL Editor**, run:
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'imranshupto@gmail.com');
   ```
3. Log out and log in again. An **Admin** button appears at the top, and the admin panel is at `/admin`.

You can make more people admin the same way, using their emails. To remove someone's admin access, run the same command with `role = 'customer'`.

### 5. Put it online (Vercel)

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New → Project** and import `rownaksalsabil/imran-autos`.
3. Before deploying, open **Environment Variables** and add the same two values as in `.env`:
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Click **Deploy**. After about two minutes you get an address like `imran-autos.vercel.app`.
5. Back in Supabase (step 2.6), set **Site URL** to that address and add it to **Redirect URLs** (`https://imran-autos.vercel.app/**`).

From now on, every `git push` to `main` updates the live site automatically. The owner's changes in the admin panel (stock, prices, posts) go live instantly and **don't need any push**.

**Own domain (optional):** buy a domain such as `imranautos.com.bd` or `imranautos.com`. Then in Vercel open **Project → Settings → Domains**, add it and follow the DNS instructions. Update the Supabase URLs from step 2.6 to the new domain.

---

## Who does what

| Task | Who | How often |
|---|---|---|
| Steps 1–5 above | You (website manager) | Once |
| Stock, prices, new products, photos | Owner, in `/admin` | Any time |
| News, blog, videos, FAQ, reviews | Owner, in `/admin` | Any time |
| Replying to orders, bookings and messages | Owner, in `/admin` | Daily |
| Changing how the site looks or works | You (edit code, `git push`) | Rarely |

See **OWNER-GUIDE.md** for the owner's instructions in plain language.

---

## Good to know

- **Social media is linked, not auto-imported.** Facebook, Instagram, TikTok and YouTube don't let a small website copy posts automatically without app approval from each platform. So the site shows the live Facebook page feed, links to all four accounts, and plays any video whose link the owner pastes into **Admin → Videos**.
- **Orders are requests.** No online payment is taken. The owner calls the customer to confirm the price, payment (at the showroom or on delivery) and delivery. Online payment (bKash, SSLCommerz) can be added later.
- **Login emails:** Supabase's free plan sends only a few confirmation emails per hour. When the site gets busy, add your own email sender in **Supabase → Authentication → SMTP Settings** (e.g. Brevo or Resend, both free). Alternatively, turn off email confirmation under **Authentication → Providers → Email**.
- **Free plan limits:** Supabase gives 500 MB of database space and 1 GB of photo storage, which is plenty for a shop. A free Supabase project pauses after one week with no visits; the site's normal traffic keeps it awake.
- **Backups:** copy any table from **Supabase → Table Editor → Export to CSV**.

## Project layout

```
supabase/schema.sql       database tables, security rules, starter data
src/routes/               one file per page (file name = web address)
  index.tsx               home
  products/index.tsx      product list with stock filters
  products/$id.tsx        one product
  booking.tsx, order.tsx  need login
  blog/, videos.tsx, faq.tsx, reviews.tsx, about.tsx, contact.tsx
  login.tsx, account.tsx
  admin/                  admin panel (owner only)
src/components/           header/footer, chat helper, shared pieces, admin editors
src/lib/                  database connection, data loading, login, English/Bangla texts
```

All English and Bangla interface text is in `src/lib/i18n.tsx`. Product, post and FAQ text comes from the database, so the owner edits both languages in the admin panel.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Run locally at http://localhost:3000 |
| `npm run build` | Build for production; Vercel runs this itself |
| `npm run start` | Run the production build locally |
| `npm run lint` | Check the code |
