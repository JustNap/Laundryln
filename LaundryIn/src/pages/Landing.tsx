import { useState } from "react";
import Button from "../components/Button";
import { Icon, Logo } from "../components/Brand";

interface LandingProps {
  onStart: () => void;
  onLogin: () => void;
  onPartnerRegister: () => void;
}

const features = [
  { icon: "truck", title: "Antar-Jemput Laundry", description: "Kurir menjemput pakaian langsung dari kos dan mengantarkannya kembali." },
  { icon: "pin", title: "Tracking Status Pesanan", description: "Pantau perkembangan cucian melalui informasi status yang lebih transparan." },
  { icon: "camera", title: "Dokumentasi Pakaian", description: "Jumlah dan kondisi pakaian dicatat dengan foto sebagai bukti penjemputan." },
  { icon: "wallet", title: "Pembayaran Digital", description: "Pilihan pembayaran digital melalui simulasi QRIS dan e-wallet pada prototype." },
  { icon: "chart", title: "Dashboard Mitra", description: "Mitra mengelola pesanan dan memperbarui status pengerjaan secara terorganisir." },
  { icon: "bolt", title: "Layanan Express", description: "Pilihan layanan express dengan estimasi penyelesaian sekitar 6 jam." },
];

const faqs = [
  ["Bagaimana cara memesan laundry?", "Masuk ke LaundryIn, pilih layanan, isi alamat dan jadwal penjemputan, lalu konfirmasi pesanan."],
  ["Apakah cucian dapat dipantau?", "Ya. Prototype menyediakan halaman pelacakan dengan tahapan status mulai dari pesanan diterima hingga selesai."],
  ["Bagaimana pencatatan pakaian dilakukan?", "Mitra dapat mencatat jumlah item dan menambahkan dokumentasi foto sebagai bukti kondisi pakaian."],
  ["Metode pembayaran apa yang tersedia?", "Prototype menampilkan simulasi transfer bank, QRIS/e-wallet, dan pembayaran di tempat. Tidak ada transaksi uang sungguhan."],
  ["Bagaimana cara menjadi mitra?", "Pilih tombol Daftar Menjadi Mitra dan pilih peran Mitra Laundry pada halaman pendaftaran."],
] as const;

export function Landing({ onStart, onLogin, onPartnerRegister }: LandingProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="landing">
      <nav className="public-nav">
        <a className="brand-link" href="#beranda" aria-label="LaundryIn beranda"><Logo /></a>
        <div className="nav-links">
          <a href="#beranda">Beranda</a>
          <a href="#fitur">Fitur</a>
          <a href="#cara">Cara Kerja</a>
          <a href="#mitra">Mitra Laundry</a>
          <a href="#tentang">Tentang Kami</a>
        </div>
        <div className="nav-actions"><Button variant="ghost" onClick={onLogin}>Masuk</Button><Button onClick={onStart}>Mulai Pesan</Button></div>
      </nav>

      <section className="hero" id="beranda">
        <div className="hero-copy">
          <div className="eyebrow"><span />SOLUSI LAUNDRY UNTUK MAHASISWA</div>
          <h1>Cucian Dijemput, Dipantau, Diantar <span>Tanpa Keluar Kos!</span></h1>
          <p>Pesan laundry dari kos, pantau setiap prosesnya, dan terima pakaian kembali tanpa harus membuang waktu keluar rumah.</p>
          <div className="hero-actions"><Button onClick={onStart}>Pesan Sekarang <Icon name="arrow" size={18} /></Button><button className="play-btn" onClick={() => scrollTo("cara")}><span>▶</span> Pelajari cara kerja</button></div>
          <div className="hero-proof"><div className="avatars"><i>RP</i><i>DS</i><i>NP</i><i>+</i></div><div><div className="stars">★★★★★</div><small>Praktis untuk mahasiswa dan penghuni kos</small></div></div>
        </div>
        <div className="hero-visual hero-browser-visual">
          <div className="bubble bubble-one" /><div className="bubble bubble-two" />
          <div className="hero-browser">
            <div className="browser-bar"><span /><span /><span /><b>app.laundryin.id</b></div>
            <div className="browser-content">
              <div className="browser-sidebar"><i /><i /><i /><i /><i /></div>
              <div className="browser-main"><small>RINGKASAN PESANAN</small><h3>Halo, Agus Lapar Bu!</h3><p>Laundry kamu sedang diproses.</p>
                <div className="browser-order"><div><b>LI-240801</b><span>Cuci Kering Lipat • 4 kg</span></div><em>SEDANG DICUCI</em></div>
                <div className="browser-progress"><i /><i /><i /><i /></div>
                <div className="browser-stats"><div><small>Estimasi selesai</small><b>Hari ini</b></div><div><small>Mitra laundry</small><b>Laundry Bersih</b></div></div>
              </div>
            </div>
          </div>
          <div className="float-card card-pickup"><span className="float-icon"><Icon name="truck" /></span><div><b>Kurir menjemput</b><small>Langsung dari area kos</small></div></div>
          <div className="float-card card-done"><span className="success-icon"><Icon name="check" /></span><div><b>Status transparan</b><small>Pesanan dapat dipantau</small></div></div>
        </div>
      </section>

      <section className="trust-bar"><span>Dirancang untuk kebutuhan mahasiswa dan penghuni kos</span><i>KAMPUS</i><i>KOS</i><i>LAUNDRY</i><i>DELIVERY</i></section>

      <section className="problem-section" id="tentang">
        <div className="section-heading"><span>KENALI MASALAHNYA</span><h2>Waktu kuliah berharga. Urusan laundry jangan menyita semuanya.</h2><p>LaundryIn membantu mengurangi kerepotan pelanggan sekaligus merapikan operasional mitra laundry.</p></div>
        <div className="problem-grid">
          {[ ["calendar", "Jadwal mahasiswa padat", "Kuliah, organisasi, dan aktivitas kampus membuat waktu luang semakin terbatas."], ["truck", "Antar-jemput tidak praktis", "Mengantar dan mengambil cucian sendiri membutuhkan waktu dan tenaga."], ["pin", "Status cucian tidak jelas", "Pelanggan harus bertanya berulang kali untuk mengetahui perkembangan pesanan."], ["order", "Pencatatan masih manual", "Mitra laundry berisiko mengalami kesalahan pencatatan dan keterlambatan." ] ].map(([icon, title, description]) => <article className="problem-card" key={title}><span><Icon name={icon} /></span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>

      <section className="feature-section" id="fitur">
        <div className="section-heading"><span>FITUR LAUNDRYIN</span><h2>Semua kebutuhan laundry dalam satu platform.</h2><p>Proses yang praktis bagi pelanggan dan pengelolaan yang lebih teratur bagi mitra.</p></div>
        <div className="feature-grid">{features.map((feature) => <article className="feature-card" key={feature.title}><span><Icon name={feature.icon} size={23} /></span><h3>{feature.title}</h3><p>{feature.description}</p></article>)}</div>
      </section>

      <section className="how" id="cara">
        <div className="section-heading"><span>MUDAH & PRAKTIS</span><h2>Laundry selesai dalam lima langkah.</h2><p>Ikuti proses sederhana dari pemesanan sampai pakaian kembali ke kos.</p></div>
        <div className="steps">{[["01", "Pilih layanan", "Tentukan jenis layanan laundry yang sesuai kebutuhan."], ["02", "Atur penjemputan", "Masukkan alamat kos dan pilih jadwal yang tersedia."], ["03", "Kurir menjemput", "Pakaian dijemput serta didokumentasikan jumlah dan kondisinya."], ["04", "Proses laundry", "Mitra memproses cucian dan memperbarui status pesanan."], ["05", "Diantar kembali", "Pakaian bersih diantarkan kembali ke alamat pelanggan."]].map(([number, title, description], index) => <article className="step-card" key={number}><span className="step-number">{number}</span><div className="step-icon"><Icon name={index === 0 ? "order" : index === 1 ? "pin" : index === 2 ? "truck" : index === 3 ? "shirt" : "check"} size={28} /></div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="uvp-section"><div className="uvp-copy"><span>KEUNGGULAN LAUNDRYIN</span><h2>Cucian dijemput, dipantau, diantar — tanpa ribet keluar kos.</h2><p>LaundryIn menggabungkan layanan antar-jemput, tracking status pesanan, dokumentasi pakaian, dan dashboard mitra dalam satu platform digital.</p><div className="uvp-points"><span><Icon name="check" /> Praktis tanpa datang ke laundry</span><span><Icon name="check" /> Status pesanan lebih transparan</span><span><Icon name="check" /> Jumlah dan foto pakaian tercatat</span><span><Icon name="check" /> Operasional mitra lebih terorganisir</span></div></div><div className="uvp-visual"><div className="uvp-card"><span className="success-icon"><Icon name="check" /></span><div><b>Dokumentasi tersimpan</b><small>12 item pakaian tercatat</small></div><strong>✓</strong></div><div className="uvp-card"><span className="float-icon"><Icon name="pin" /></span><div><b>Status diperbarui</b><small>Pesanan sedang dicuci</small></div><strong>✓</strong></div><div className="uvp-illustration"><Icon name="shirt" size={92} /></div></div></section>

      <section className="audience-section"><div className="section-heading"><span>MANFAAT UNTUK SEMUA</span><h2>Satu platform, dua sisi yang saling terhubung.</h2></div><div className="audience-grid"><article className="audience-card student"><span><Icon name="user" size={26} /></span><h3>Untuk Mahasiswa</h3><p>Lebih banyak waktu untuk fokus pada kuliah dan aktivitas harian.</p><ul><li>Tidak perlu mengantar cucian sendiri</li><li>Pilih jadwal penjemputan</li><li>Pantau status pesanan</li></ul><Button onClick={onStart}>Mulai Pesan</Button></article><article className="audience-card partner-audience" id="mitra"><span><Icon name="shirt" size={26} /></span><h3>Untuk Mitra Laundry</h3><p>Kelola pesanan dengan lebih terstruktur dan jangkau pelanggan di sekitar kampus.</p><ul><li>Pencatatan pesanan digital</li><li>Pembaruan status pengerjaan</li><li>Dokumentasi pakaian</li></ul><Button onClick={onPartnerRegister}>Daftar Menjadi Mitra</Button></article></div></section>

      <section className="product-preview-section"><div className="section-heading"><span>LIHAT PLATFORMNYA</span><h2>Pengalaman digital yang mudah dipahami.</h2><p>Dirancang untuk pelanggan dan mitra melalui dashboard web yang terorganisir.</p></div><div className="product-preview"><div className="preview-top"><span /><span /><span /><b>app.laundryin.id</b></div><div className="preview-layout"><aside><Logo /><i /><i /><i /><i /></aside><div className="preview-main"><small>DASHBOARD PELANGGAN</small><h3>Pesanan aktif kamu</h3><div className="preview-ticket"><div><b>LI-240801</b><span>Cuci Kering Lipat · 4 kg</span></div><StatusPreview /><div className="preview-line"><i /><i /><i /><i /></div></div><div className="preview-columns"><div /><div /></div></div></div></div></section>

      <section className="cta-section"><span>LAUNDRY LEBIH PRAKTIS</span><h2>Waktunya laundry jadi lebih praktis!</h2><p>Fokus pada kuliah dan aktivitasmu. Serahkan urusan laundry kepada LaundryIn.</p><Button onClick={onStart}>Mulai Gunakan LaundryIn <Icon name="arrow" /></Button></section>

      <section className="download-section"><div><span>AKSES PROTOTYPE</span><h2>Jelajahi LaundryIn melalui website.</h2><p>Badge berikut merupakan mockup visual untuk keperluan prototype akademik dan akan mengarah ke halaman masuk aplikasi web.</p></div><div className="store-badges"><button onClick={onStart}><b>▶ Google Play</b><small>Mockup akses prototype web</small></button><button onClick={onStart}><b> App Store</b><small>Mockup akses prototype web</small></button></div></section>

      <section className="faq-section" id="faq"><div className="section-heading"><span>BANTUAN</span><h2>Pertanyaan yang sering diajukan.</h2></div><div className="faq-list">{faqs.map(([question, answer], index) => <article className={`faq-item ${openFaq === index ? "open" : ""}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><b>{question}</b><span>{openFaq === index ? "−" : "+"}</span></button>{openFaq === index && <p>{answer}</p>}</article>)}</div></section>

      <footer className="landing-footer"><div className="footer-main"><div><Logo light /><p>Platform laundry antar-jemput untuk membantu mahasiswa dan mitra laundry menjalankan proses yang lebih praktis dan terorganisir.</p></div><div><b>Navigasi</b><a href="#beranda">Beranda</a><a href="#fitur">Fitur</a><a href="#cara">Cara Kerja</a></div><div><b>Informasi</b><a href="#tentang">Tentang Kami</a><a href="#mitra">Mitra Laundry</a><a href="#faq">FAQ</a></div><div><b>Akses</b><button onClick={onLogin}>Masuk</button><button onClick={onStart}>Mulai Pesan</button><button onClick={onPartnerRegister}>Daftar Mitra</button></div></div><div className="footer-bottom"><span>© 2026 LaundryIn. Prototype akademik Technopreneurship.</span><span>Dirancang untuk mahasiswa dan mitra laundry.</span></div></footer>
    </main>
  );
}

function StatusPreview() {
  return <em className="preview-status">SEDANG DICUCI</em>;
}

export function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const data = [
    ["Penjemputan tanpa ribet", "Atur jadwal penjemputan langsung dari kos. Kurir akan datang sesuai jadwal yang dipilih.", "truck"],
    ["Pantau setiap proses", "Dapatkan pembaruan status sejak pakaian dijemput hingga selesai dicuci.", "order"],
    ["Setiap pakaian tercatat", "Jumlah dan dokumentasi foto membantu menjaga kejelasan pesanan.", "camera"],
    ["Bersih, aman, terpercaya", "Mitra laundry mengelola pesanan melalui proses yang lebih terorganisir.", "sparkle"],
  ];
  const [title, description, icon] = data[step];
  return (
    <div className="onboarding">
      <div className="onboard-brand"><Logo light /></div>
      <div className="onboard-art"><div className="onboard-circle"><Icon name={icon} size={100} /></div><div className="orbit o1" /><div className="orbit o2" /></div>
      <div className="onboard-copy"><span className="onboard-count">0{step + 1} / 04</span><h1>{title}</h1><p>{description}</p><div className="dots">{data.map((_, index) => <i className={index === step ? "active" : ""} key={index} />)}</div><Button onClick={() => step < data.length - 1 ? setStep(step + 1) : onDone()}>{step < data.length - 1 ? "Selanjutnya" : "Mulai Laundry"} <Icon name="arrow" size={18} /></Button>{step < data.length - 1 && <button className="skip" onClick={onDone}>Lewati</button>}</div>
    </div>
  );
}
