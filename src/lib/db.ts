import Database from "better-sqlite3";
import path from "path";
import bcrypt from "bcryptjs";

const dbPath = path.join(process.cwd(), "data", "diyetisyen.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    const fs = require("fs");
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
    initDb(db);
  }
  return db;
}

function initDb(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT,
      content TEXT NOT NULL,
      category TEXT NOT NULL,
      image TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT,
      content TEXT NOT NULL,
      avatar TEXT,
      approved INTEGER DEFAULT 0,
      hidden INTEGER DEFAULT 0,
      edit_token TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS newsletter (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admin (
      id INTEGER PRIMARY KEY,
      password_hash TEXT NOT NULL
    );
  `);

  const admin = database.prepare("SELECT id FROM admin LIMIT 1").get();
  if (!admin) {
    const hash = bcrypt.hashSync(
      process.env.ADMIN_PASSWORD || "admin123",
      10
    );
    database.prepare("INSERT INTO admin (id, password_hash) VALUES (1, ?)").run(hash);
  }

  const postCount = database
    .prepare("SELECT COUNT(*) as count FROM blog_posts")
    .get() as { count: number };

  if (postCount.count === 0) {
    seedBlogPosts(database);
    seedReviews(database);
  }
}

function seedBlogPosts(database: Database.Database) {
  const posts = [
    {
      title: "Sağlıklı Kilo Vermenin 10 Altın Kuralı",
      slug: "saglikli-kilo-vermenin-10-altin-kurali",
      excerpt:
        "Kalıcı kilo kaybı için bilimsel temelli, sürdürülebilir beslenme stratejileri.",
      content: `<p>Sağlıklı kilo verme, sadece kalori saymak değil; yaşam tarzınızı kalıcı olarak dönüştürmekle ilgilidir. İşte kanıta dayalı 10 altın kural:</p>
<h2>1. Gerçekçi Hedefler Belirleyin</h2>
<p>Haftada 0.5-1 kg kayıp sağlıklı ve sürdürülebilir bir hızdır. Aşırı kısıtlayıcı diyetler kısa vadede sonuç verse de metabolizmanızı yavaşlatır.</p>
<h2>2. Protein Alımını Artırın</h2>
<p>Protein, tokluk hissini artırır ve kas kaybını önler. Her öğünde kaliteli protein kaynakları tüketmeye özen gösterin.</p>
<h2>3. Lif Zengini Besinler Tüketin</h2>
<p>Sebze, meyve ve tam tahıllar sindirim sağlığını destekler ve kan şekerini dengeler.</p>
<p>Bu kuralları uygularken kişisel ihtiyaçlarınızı göz önünde bulundurmanız önemlidir. Profesyonel destek almak sürecinizi hızlandırır.</p>`,
      category: "Kilo Kontrolü",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    },
    {
      title: "Sporcu Beslenmesinde Protein Zamanlaması",
      slug: "sporcu-beslenmesinde-protein-zamanlamasi",
      excerpt:
        "Antrenman öncesi ve sonrası beslenme ile performansınızı maksimize edin.",
      content: `<p>Sporcu beslenmesinde protein zamanlaması, kas onarımı ve performans açısından kritik öneme sahiptir.</p>
<h2>Antrenman Öncesi</h2>
<p>Antrenmandan 2-3 saat önce karbonhidrat ve protein içeren dengeli bir öğün tüketin. Bu, enerji seviyenizi korur.</p>
<h2>Antrenman Sonrası</h2>
<p>Antrenmandan sonraki 30-60 dakika içinde protein ve karbonhidrat alımı kas onarımını hızlandırır.</p>
<h2>Günlük Protein İhtiyacı</h2>
<p>Dayanıklılık sporcuları için kg başına 1.2-1.4g, direnç sporcuları için 1.6-2.2g protein önerilir.</p>`,
      category: "Sporcu Beslenmesi",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    },
    {
      title: "Gebelikte Beslenme Rehberi",
      slug: "gebelikte-beslenme-rehberi",
      excerpt:
        "Anne ve bebek sağlığı için gebelik döneminde dikkat edilmesi gerekenler.",
      content: `<p>Gebelik döneminde beslenme, hem anne hem de bebeğin sağlığı için hayati önem taşır.</p>
<h2>Folik Asit</h2>
<p>Gebeliğin planlandığı dönemden itibaren folik asit takviyesi önerilir. Yeşil yapraklı sebzeler doğal folik asit kaynağıdır.</p>
<h2>Demir ve Kalsiyum</h2>
<p>Demir eksikliği anemi riskini artırır. Kalsiyum ise bebeğin kemik gelişimi için gereklidir.</p>
<h2>Kaçınılması Gerekenler</h2>
<p>Çiğ et, pastörize edilmemiş süt ürünleri ve yüksek cıvalı balıklardan kaçının.</p>`,
      category: "Gebelik Beslenmesi",
      image:
        "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80",
    },
  ];

  const insert = database.prepare(`
    INSERT INTO blog_posts (title, slug, excerpt, content, category, image)
    VALUES (@title, @slug, @excerpt, @content, @category, @image)
  `);

  for (const post of posts) {
    insert.run(post);
  }
}

function seedReviews(database: Database.Database) {
  const reviews = [
    {
      name: "Ayşe Yılmaz",
      email: "ayse@email.com",
      content:
        "3 ayda 12 kilo verdim ve en önemlisi yaşam tarzımı tamamen değiştirdim. Profesyonel yaklaşımı ve desteği için çok teşekkür ederim!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
      approved: 1,
      edit_token: crypto.randomUUID(),
    },
    {
      name: "Mehmet Kaya",
      email: "mehmet@email.com",
      content:
        "Sporcu beslenmesi programı sayesinde performansım gözle görülür şekilde arttı. Bilimsel ve kişiye özel yaklaşım harika.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
      approved: 1,
      edit_token: crypto.randomUUID(),
    },
    {
      name: "Zeynep Demir",
      email: "zeynep@email.com",
      content:
        "Gebelik sürecimde hem kendim hem bebeğim için en doğru beslenme planını oluşturdu. Her aşamada yanımda oldu.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
      approved: 1,
      edit_token: crypto.randomUUID(),
    },
  ];

  const insert = database.prepare(`
    INSERT INTO reviews (name, email, content, avatar, approved, edit_token)
    VALUES (@name, @email, @content, @avatar, @approved, @edit_token)
  `);

  for (const review of reviews) {
    insert.run(review);
  }
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: number;
  name: string;
  email: string;
  content: string;
  avatar: string;
  approved: number;
  hidden: number;
  edit_token: string;
  created_at: string;
}

export interface Appointment {
  id: number;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  status: string;
  notes: string;
  created_at: string;
}
