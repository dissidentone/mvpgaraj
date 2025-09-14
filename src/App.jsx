import { Wrench, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

// 📍 Koordinatlar
const COORDS = { lat: 40.774794, lon: 29.961576 };

/* ---------- UI Parçaları ---------- */
function Stat({ value, label }) {
  return (
    <div className="rounded-xl bg-white/70 backdrop-blur border border-zinc-200 p-4 shadow-sm">
      <div className="text-2xl font-extrabold">{value}</div>
      <div className="text-xs uppercase tracking-wide text-zinc-500">{label}</div>
    </div>
  );
}

function ServiceItem({ title, desc }) {
  return (
    <div className="rounded-xl bg-white p-5 border border-zinc-200 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-2 mb-2">
        <Wrench className="h-5 w-5" />
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-zinc-600">{desc}</p>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="h-10 w-10 grid place-items-center rounded-lg bg-rose-600 text-white">
        <Wrench className="h-5 w-5" />
      </div>
      <div className="leading-none">
        <div className="text-xl font-black tracking-tight">
          MVP <span className="text-rose-600">GARAJ</span>
        </div>
        <div className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">
         Kaliteli · Hızlı · Bakım · Onarım · Performans
        </div>
      </div>
    </div>
  );
}

function MapLinks({ lat, lon }) {
  const gmaps  = `https://www.google.com/maps?q=${lat},${lon}`;
  const apple  = `https://maps.apple.com/?ll=${lat},${lon}&q=MVP%20Garaj`;
  const yandex = `https://yandex.com.tr/harita/?ll=${lon},${lat}&z=17&pt=${lon},${lat},pm2rdm`;
  const osm    = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;
  const bing   = `https://www.bing.com/maps?cp=${lat}~${lon}&lvl=16`;
  const btn =
    "inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-zinc-50 transition";
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      <a className={btn} href={gmaps} target="_blank" rel="noreferrer">Google</a>
      <a className={btn} href={apple} target="_blank" rel="noreferrer">Apple</a>
      <a className={btn} href={yandex} target="_blank" rel="noreferrer">Yandex</a>
      <a className={btn} href={osm} target="_blank" rel="noreferrer">OSM</a>
      <a className={btn} href={bing} target="_blank" rel="noreferrer">Bing</a>
    </div>
  );
}

// 🧑‍🔧 Kişi kartı (rol + isim + tel + WhatsApp + e-posta)
function PersonCard({ role, name, tel, wa, email }) {
  const telHref = `tel:${tel.replaceAll(" ", "")}`;
  const waHref  = `https://wa.me/${wa}?text=Merhaba%20MVP%20Garaj`;
  const mailHref= `mailto:${email}`;
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="text-sm text-zinc-500">{role}</div>
      <div className="text-lg font-bold">{name}</div>

      <div className="mt-3 space-y-2 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-zinc-600">Telefon</span>
          <a className="font-semibold text-rose-600 whitespace-nowrap" href={telHref}>{tel}</a>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-zinc-600">WhatsApp</span>
          <a className="underline underline-offset-2 text-zinc-700 whitespace-nowrap" href={waHref} target="_blank" rel="noreferrer">
            Mesaj Gönder
          </a>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-zinc-600">E-posta</span>
          <a className="text-rose-600 font-semibold whitespace-nowrap" href={mailHref}>{email}</a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Sayfa ---------- */
export default function App() {
  // 📞 + ✉️ kişiler
  const people = [
    {
      role: "Teknik Danışman",
      name: "Mustafa",
      tel: "+90 535 072 77 89",
      wa:  "905350727789",
      email: "mustafa@mvpgaraj.com",
    },
    {
      role: "Teknik Servis",
      name: "Ali Umut",
      tel: "+90 546 824 80 40",
      wa:  "905468248040",
      email: "aliumut@mvpgaraj.com",
    },
  ];
  const primary = people[0]; // Header CTA

  const hoursText = "Hafta içi 10:00–18:00 • Cumartesi-Pazar 11:00–18:00 ";
  const whatsappLink = `https://wa.me/${primary.wa}?text=Merhaba%20MVP%20Garaj,%20randevu%20almak%20istiyorum.`;

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#servisler" className="hover:text-rose-600">Servisler</a>
            <a href="#randevu" className="hover:text-rose-600">Randevu</a>
            <a href="#iletisim" className="hover:text-rose-600">İletişim</a>
          </nav>
          <a
            href={whatsappLink}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 text-white px-4 py-2 text-sm font-semibold hover:bg-rose-600 transition"
          >
            <Phone className="h-4 w-4" />
            Hemen Ara/WhatsApp
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-black leading-tight">
            MVP Garaj: <span className="text-rose-600">Kuryeler ve Scooterlar</span> İçin Hızlı, Kaliteli Bakım & Onarım & Çözüm
          </h1>
        </div>

        <div className="rounded-3xl overflow-hidden border border-zinc-200 bg-white shadow-sm p-4">
          <div className="aspect-video w-full rounded-2xl bg-gradient-to-br from-zinc-100 to-white grid place-items-center">
            <Wrench className="h-16 w-16" />
          </div>
        </div>
      </section>

      {/* SERVİSLER */}
      <section id="servisler" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Servisler</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <ServiceItem title="Periyodik Bakım" desc="Üretici tavsiyelerine uygun, kayıt altına alınan bakım." />
          <ServiceItem title="Hızlı Onarım" desc="Sahada kalmamak için aynı gün çözüm odaklı işçilik." />
          <ServiceItem title="Performans & Ayar" desc="Variatör, kayış, rulman ayarları ve test." />
          <ServiceItem title="Elektrik & Aydınlatma" desc="Akü, şarj, LED dönüşümü ve arıza tespiti." />
          <ServiceItem title="Fren & Süspansiyon" desc="Balata, disk, amortisör kontrol ve değişim." />
          <ServiceItem title="Lastik & Jant" desc="Dengeli montaj, balans ve basınç takibi." />
        </div>
      </section>

      {/* RANDEVU */}
      <section id="randevu" className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-extrabold">Randevu</h2>
          <p className="text-zinc-600 mt-1">
            Hızlı formu doldurun, sizi arayalım. İsterseniz WhatsApp ile de yazabilirsiniz.
          </p>
          <form className="mt-4 grid md:grid-cols-3 gap-3" onSubmit={(e) => e.preventDefault()}>
            <input className="rounded-xl border border-zinc-300 px-4 py-2" placeholder="Ad Soyad" />
            <input className="rounded-xl border border-zinc-300 px-4 py-2" placeholder="Telefon" />
            <input className="rounded-xl border border-zinc-300 px-4 py-2" placeholder="Plaka / Model" />
            <textarea className="md:col-span-3 rounded-xl border border-zinc-300 px-4 py-2" rows={3} placeholder="İhtiyaç / Arıza Notu" />
            <button className="md:col-span-3 rounded-xl bg-zinc-900 text-white px-4 py-2 font-semibold hover:bg-rose-600 transition">
              Kaydet / Bizi Ara
            </button>
          </form>

          <div className="mt-3 flex gap-2">
            <a href={`tel:${primary.tel.replaceAll(" ", "")}`} className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-zinc-50">Ara</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="rounded-xl bg-rose-600 text-white px-4 py-2 text-sm font-semibold hover:opacity-90">WhatsApp</a>
          </div>
        </div>
      </section>

      {/* İLETİŞİM — 2 kişi kartı + Konum + Saatler */}
      <section id="iletisim" className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {people.map((p) => (
            <PersonCard key={p.name} {...p} />
          ))}

          {/* Konum */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 font-bold mb-2">
              <MapPin className="h-4 w-4" /> Konum
            </div>
            <div className="text-sm text-zinc-700">Koordinat: {COORDS.lat}, {COORDS.lon}</div>
            <MapLinks lat={COORDS.lat} lon={COORDS.lon} />
          </div>

          {/* Çalışma Saatleri */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 font-bold mb-2">
              <Clock className="h-4 w-4" /> Çalışma Saatleri
            </div>
            <div className="text-sm text-zinc-700">{hoursText}</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200 mt-8 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo />
          <div className="text-xs text-zinc-500">
            © {new Date().getFullYear()} MVP Garaj. Tüm hakları saklıdır. Mustafa Pıçak tarafından yapılmıştır. mustafapicak.com
          </div>
        </div>
      </footer>
    </div>
  );
}
