# 🛒 Magazin Online Laptopuri - Next.js

Magazin online modern pentru vânzarea de laptopuri, construit cu Next.js 14, React, TypeScript și Tailwind CSS.

## 📋 Cuprins

- [Tehnologii](#tehnologii)
- [Pregătire](#pregătire)
- [Instalare](#instalare)
- [Configurare Database](#configurare-database)
- [Variabile de Mediu](#variabile-de-mediu)
- [Rulare Proiect](#rulare-proiect)
- [Structura Proiectului](#structura-proiectului)
- [Deploy](#deploy)
- [Costuri Estimate](#costuri-estimate)
- [Roadmap](#roadmap)

## 🚀 Tehnologii

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui
- **Database:** PostgreSQL (Supabase/PlanetScale/Neon)
- **ORM:** Prisma
- **Autentificare:** NextAuth.js
- **State Management:** Zustand
- **Plăți:** Stripe / Euplatesc
- **Upload Imagini:** Cloudinary
- **Validare:** Zod + React Hook Form

## 📝 Pregătire

### Cerințe

- Node.js 18.x sau mai nou
- npm sau yarn
- Git
- Cont Supabase (gratuit) sau PostgreSQL local

### Verifică versiunea Node.js

```bash
node --version
# Trebuie să fie >= 18.0.0
```

Dacă nu ai Node.js instalat: [Descarcă de aici](https://nodejs.org/)

## 🔧 Instalare

### 1. Creează proiectul Next.js

```bash
npx create-next-app@latest laptop-shop
```

**Răspunde la întrebări:**
- ✅ TypeScript? → **Yes**
- ✅ ESLint? → **Yes**
- ✅ Tailwind CSS? → **Yes**
- ✅ `src/` directory? → **Yes**
- ✅ App Router? → **Yes**
- ✅ Turbopack? → **No**
- ✅ Customize import alias? → **No**

### 2. Navighează în folder

```bash
cd laptop-shop
```

### 3. Instalează dependențele

```bash
# Database & ORM
npm install prisma @prisma/client

# Autentificare
npm install next-auth

# State Management
npm install zustand

# Validare & Formulare
npm install zod react-hook-form @hookform/resolvers

# UI Components
npx shadcn-ui@latest init

# Iconițe
npm install lucide-react

# Plăți
npm install stripe

# Email
npm install nodemailer
npm install -D @types/nodemailer

# Utils
npm install date-fns clsx tailwind-merge
```

### 4. Inițializează Prisma

```bash
npx prisma init
```

Acest command creează:
- `prisma/schema.prisma` - Schema database
- `.env` - Variabile de mediu

## 🗄️ Configurare Database

### Opțiunea 1: Supabase (Recomandat - GRATUIT)

1. Mergi pe [supabase.com](https://supabase.com)
2. Creează cont gratuit
3. Click "New Project"
4. Completează detaliile proiectului
5. Așteaptă ~2 minute până se creează
6. Mergi la **Settings** → **Database**
7. Copiază **Connection String** (URI format)
8. Lipește în `.env`

```env
DATABASE_URL="postgresql://postgres.xxxxxxxxxxxx:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.xxxxxxxxxxxx:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
```

### Opțiunea 2: PlanetScale (GRATUIT)

1. Mergi pe [planetscale.com](https://planetscale.com)
2. Creează cont
3. Creează database nou
4. Copiază connection string
5. Adaugă în `.env`

### Opțiunea 3: PostgreSQL Local

```bash
# Instalează PostgreSQL pe PC
# Windows: https://www.postgresql.org/download/windows/
# Mac: brew install postgresql

# Connection string local:
DATABASE_URL="postgresql://username:password@localhost:5432/laptop_shop"
```

## 🔐 Variabile de Mediu

Creează fișierul `.env.local` în root:

```env
# Database
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="genereaza-un-secret-random-aici"
# Generează cu: openssl rand -base64 32

# Stripe (Plăți)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Cloudinary (Imagini)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."

# Email (opțional)
EMAIL_SERVER="smtp://user@gmail.com:password@smtp.gmail.com:587"
EMAIL_FROM="noreply@magazinlaptopuri.md"

# Site
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

**⚠️ IMPORTANT:** Nu încărca niciodată `.env` sau `.env.local` pe Git!

## 🗃️ Setup Schema Database

### 1. Editează `prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  password      String
  role          Role      @default(USER)
  accounts      Account[]
  sessions      Session[]
  orders        Order[]
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String?
  access_token      String?
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String?
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model Product {
  id          String      @id @default(cuid())
  name        String
  slug        String      @unique
  description String?
  price       Float
  oldPrice    Float?
  brand       String
  processor   String
  ram         String
  storage     String
  gpu         String?
  display     String
  images      String[]
  stock       Int         @default(0)
  categoryId  String
  category    Category    @relation(fields: [categoryId], references: [id])
  orderItems  OrderItem[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

model Category {
  id       String    @id @default(cuid())
  name     String    @unique
  slug     String    @unique
  products Product[]
}

model Order {
  id            String      @id @default(cuid())
  userId        String
  user          User        @relation(fields: [userId], references: [id])
  items         OrderItem[]
  total         Float
  status        OrderStatus @default(PENDING)
  shippingName  String
  shippingEmail String
  shippingPhone String
  shippingAddress String
  city          String
  paymentMethod String
  paymentStatus PaymentStatus @default(PENDING)
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
}

model OrderItem {
  id        String  @id @default(cuid())
  orderId   String
  order     Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  productId String
  product   Product @relation(fields: [productId], references: [id])
  quantity  Int
  price     Float
}

enum Role {
  USER
  ADMIN
}

enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  REFUNDED
}
```

### 2. Rulează migrările

```bash
# Creează database-ul
npx prisma migrate dev --name init

# Generează Prisma Client
npx prisma generate
```

### 3. (Opțional) Seed database cu date test

Creează `prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Creează categorii
  const gaming = await prisma.category.create({
    data: { name: 'Gaming', slug: 'gaming' }
  })

  const business = await prisma.category.create({
    data: { name: 'Business', slug: 'business' }
  })

  // Creează produse
  await prisma.product.createMany({
    data: [
      {
        name: 'ASUS ROG Strix G15',
        slug: 'asus-rog-strix-g15',
        description: 'Laptop gaming performant',
        price: 5999,
        brand: 'ASUS',
        processor: 'AMD Ryzen 7 6800H',
        ram: '16GB DDR5',
        storage: '512GB SSD',
        gpu: 'NVIDIA RTX 3060',
        display: '15.6" FHD 144Hz',
        images: ['/images/placeholder.png'],
        stock: 10,
        categoryId: gaming.id
      }
    ]
  })
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())
```

Rulează seed:

```bash
npx prisma db seed
```

## 🏃 Rulare Proiect

### Development

```bash
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) în browser.

### Build pentru producție

```bash
npm run build
npm start
```

### Comenzi utile Prisma

```bash
# Vizualizează database-ul în browser
npx prisma studio

# Resetează database-ul
npx prisma migrate reset

# Sincronizează schema fără migrări
npx prisma db push
```

## 📁 Structura Proiectului

```
laptop-shop/
├── src/
│   ├── app/              # App Router (pagini)
│   ├── components/       # Componente React
│   ├── lib/             # Utilități & configurări
│   ├── types/           # TypeScript types
│   ├── hooks/           # Custom hooks
│   ├── store/           # State management
│   └── actions/         # Server Actions
├── prisma/
│   └── schema.prisma    # Schema database
├── public/              # Fișiere statice
└── .env.local          # Variabile de mediu
```

## 🚢 Deploy

### Vercel (Recomandat - GRATUIT)

1. Push codul pe GitHub
2. Mergi pe [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Selectează repository-ul
5. Adaugă variabilele de mediu din `.env.local`
6. Click "Deploy"

**✅ Gata! Site-ul e live în ~2 minute**

### Variabile de mediu pe Vercel

În Vercel Dashboard → Settings → Environment Variables, adaugă:
- `DATABASE_URL`
- `DIRECT_URL`
- `NEXTAUTH_SECRET`
- `STRIPE_SECRET_KEY`
- etc.

## 💰 Costuri Estimate

### Minimal (Start)
- Domeniu .md: **~$40/an** (~3.3$/lună)
- Vercel: **GRATUIT**
- Supabase: **GRATUIT** (până la 500MB)
- Cloudinary: **GRATUIT** (până la 25GB)
- **TOTAL: ~$3-5/lună**

### Mediu (Cu trafic)
- Domeniu: **$5/lună**
- Vercel Pro: **$20/lună**
- Database: **$25/lună**
- **TOTAL: ~$50/lună + comisioane plăți**

## 🗺️ Roadmap

### Faza 1: MVP (Minimum Viable Product) - 4-6 săptămâni ✅

**Săptămâna 1-2: Setup & Fundații**
- [x] Setup Next.js + TypeScript
- [x] Configurare Tailwind CSS
- [x] Setup Prisma + Database
- [x] Schema database completă
- [x] Structura de foldere
- [ ] Componente UI de bază (Button, Input, Card)
- [ ] Layout principal (Header, Footer, Navbar)

**Săptămâna 3-4: Features Core**
- [ ] Homepage cu hero section
- [ ] Listare produse cu filtre (brand, preț, procesor)
- [ ] Pagină detalii produs
- [ ] Căutare produse
- [ ] Sortare (preț, popularitate, nou)
- [ ] Paginare

**Săptămâna 5-6: Coș & Checkout**
- [ ] Funcționalitate coș (add, remove, update)
- [ ] Persistent cart (localStorage/database)
- [ ] Pagină checkout
- [ ] Formular date livrare
- [ ] Calcul cost transport
- [ ] Confirmare comandă

**🎯 Rezultat:** Magazin funcțional basic, fără plăți online

---

### Faza 2: Autentificare & Plăți - 2-3 săptămâni 🚧

**Săptămâna 7-8: User Management**
- [ ] NextAuth.js setup
- [ ] Login/Register
- [ ] Resetare parolă
- [ ] Pagină profil utilizator
- [ ] Istoric comenzi
- [ ] Wishlist/Favorite

**Săptămâna 9: Integrare Plăți**
- [ ] Stripe/Euplatesc setup
- [ ] Procesare plăți online
- [ ] Webhook-uri pentru confirmare
- [ ] Email confirmare comandă
- [ ] Facturi PDF (opțional)

**🎯 Rezultat:** Magazin complet funcțional cu plăți

---

### Faza 3: Admin Panel - 2 săptămâni 📊

**Săptămâna 10-11: Dashboard Admin**
- [ ] Protecție route-uri admin
- [ ] Dashboard cu statistici (vânzări, produse, comenzi)
- [ ] CRUD produse (Create, Read, Update, Delete)
- [ ] Upload imagini multiple
- [ ] Management categorii
- [ ] Gestionare comenzi (status, tracking)
- [ ] Gestionare utilizatori
- [ ] Setări magazin

**🎯 Rezultat:** Admin complet funcțional

---

### Faza 4: Optimizări & Features Advanced - 2-3 săptămâni ⚡

**Săptămâna 12-13: Performance & UX**
- [ ] Optimizare imagini (Next.js Image)
- [ ] Lazy loading
- [ ] SEO optimization (meta tags, sitemap)
- [ ] Page speed optimization
- [ ] Loading skeletons
- [ ] Error boundaries
- [ ] Toast notifications
- [ ] Animații & transtiții

**Săptămâna 14: Features Extra**
- [ ] Comparare produse (side-by-side)
- [ ] Review-uri & rating produse
- [ ] Filtre avansate (RAM, storage, GPU)
- [ ] Recently viewed products
- [ ] Related products
- [ ] Newsletter subscription
- [ ] Live chat support (optional)

**🎯 Rezultat:** Site polished & profesional

---

### Faza 5: Marketing & Analytics - 1-2 săptămâni 📈

**Săptămâna 15-16**
- [ ] Google Analytics 4
- [ ] Facebook Pixel
- [ ] Google Tag Manager
- [ ] Schema.org markup (Rich Snippets)
- [ ] Open Graph tags (social sharing)
- [ ] Blog pentru SEO (optional)
- [ ] Landing pages pentru campanii
- [ ] Cupoane & discount codes
- [ ] Email marketing integration (Mailchimp/SendGrid)

**🎯 Rezultat:** Site gata pentru marketing

---

### Faza 6: Testing & Launch - 1 săptămână 🚀

**Săptămâna 17**
- [ ] Testing cross-browser (Chrome, Firefox, Safari)
- [ ] Testing responsive (mobile, tablet, desktop)
- [ ] Security audit
- [ ] Performance audit (Lighthouse)
- [ ] Bug fixes
- [ ] Backup database
- [ ] Deploy pe Vercel/production
- [ ] SSL certificate
- [ ] Domain setup
- [ ] Launch! 🎉

**🎯 Rezultat:** Site LIVE în producție

---

### Faza 7: Post-Launch (Ongoing) 🔄

**Luna 2-3:**
- [ ] Monitorizare performanță
- [ ] Colectare feedback utilizatori
- [ ] Fix bug-uri raportate
- [ ] A/B testing (CTA buttons, layout)
- [ ] Optimizare conversie
- [ ] Content marketing (blog posts)
- [ ] Social media marketing

**Luna 4-6:**
- [ ] Mobile app (React Native - optional)
- [ ] Program de loialitate
- [ ] Wishlist sharing
- [ ] Gift cards
- [ ] Multiple limbi (RO/RU/EN)
- [ ] Multiple currencies (MDL/EUR/USD)
- [ ] Advanced analytics dashboard

**Luna 6+:**
- [ ] AI Chatbot pentru suport
- [ ] Recomandări personalizate (ML)
- [ ] Marketplace (vânzători multipli)
- [ ] Integration cu ERP/accounting
- [ ] Aplicație mobilă nativă

---

## 📊 Metrici de Success

### Faza MVP (După 6 săptămâni)
- ✅ 20+ produse în catalog
- ✅ Site funcțional pe toate device-urile
- ✅ Timpul de încărcare < 3 secunde
- ✅ 0 erori critice

### După Launch (Luna 1)
- 🎯 100+ vizitatori unici
- 🎯 5+ comenzi
- 🎯 2%+ conversion rate
- 🎯 50+ produse în catalog

### După 6 luni
- 🎯 1000+ vizitatori/lună
- 🎯 50+ comenzi/lună
- 🎯 $5000+ revenue/lună
- 🎯 4.5+ rating mediu

---

## 🔧 Tech Debt & Maintenance

**Săptămânal:**
- Update dependințe npm
- Backup database
- Verificare securitate

**Lunar:**
- Code review & refactoring
- Performance audit
- Security audit
- Analytics review

**Trimestrial:**
- Major updates (Next.js, React)
- Feature planning
- UX improvements
- Server upgrade (dacă e necesar)

---

## 🤝 Contribuție

1. Fork proiectul
2. Creează branch (`git checkout -b feature/NouaFunctionalitate`)
3. Commit (`git commit -m 'Adaugă funcționalitate'`)
4. Push (`git push origin feature/NouaFunctionalitate`)
5. Deschide Pull Request

## 📄 Licență

MIT License - Vezi fișierul [LICENSE](LICENSE)

## 📞 Contact

- Email: contact@magazinlaptopuri.md
- Website: https://magazinlaptopuri.md

---

**Dezvoltat cu ❤️ în Moldova** 🇲🇩
