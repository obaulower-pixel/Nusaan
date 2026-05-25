import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════════════
   KONFIGURASI — Ubah nilai di sini sesuai kebutuhan kamu
══════════════════════════════════════════════════════════ */
const LOGO_URL = null;
// null = tampilkan teks "NusaStore"
// Ganti: const LOGO_URL = "https://yourdomain.com/logo.png";

const QRIS_URL = "https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=NusaStoreGaming2024&margin=10&color=1A56DB";
// Ganti dengan URL foto QRIS asli kamu:
// const QRIS_URL = "https://yourdomain.com/qris.jpg";

const STORE_NAME = "NusaStore";

/* ══════════ WARNA TEMA ══════════ */
const T = {
  primary:"#1A56DB", primaryD:"#0F3FAB", primaryL:"#EBF2FF",
  roblox:"#E22134", robloxD:"#8B0A14",
  ff:"#EA580C", ffD:"#7C2D12", ffL:"#FFF7ED",
  ml:"#7C3AED", mlD:"#3B0F8C", mlL:"#F5F3FF",
  bg:"#EBF2FF", card:"#FFFFFF",
  text:"#0D1B3E", muted:"#64748B",
  green:"#10B981", gold:"#F59E0B", red:"#EF4444",
};

/* ══════════ UTILITAS ══════════ */
const fmt = (n) => "Rp " + n.toLocaleString("id-ID");
const newId = () => "NST-" + Date.now().toString(36).toUpperCase().slice(-7);
const nowStr = () => new Date().toLocaleString("id-ID", { dateStyle:"medium", timeStyle:"short" });

/* ══════════ FOTO PRODUK ══════════ */
// [FOTO] Ganti setiap URL dengan foto produk asli kamu
const PHOTO = {
  "rb-080":"https://placehold.co/180x180/E22134/FFFFFF?text=80+Robux",
  "rb-200":"https://placehold.co/180x180/E22134/FFFFFF?text=200+Robux",
  "rb-400":"https://placehold.co/180x180/B00E1C/FFFFFF?text=400+Robux",
  "rb-800":"https://placehold.co/180x180/B00E1C/FFFFFF?text=800+Robux",
  "rb-1700":"https://placehold.co/180x180/7D0A14/FFFFFF?text=1700+Robux",
  "rb-4500":"https://placehold.co/180x180/7D0A14/FFFFFF?text=4500+Robux",
  "gag-100":"https://placehold.co/180x180/16A34A/FFFFFF?text=100+Coins",
  "gag-500":"https://placehold.co/180x180/15803D/FFFFFF?text=500+Coins",
  "gag-1000":"https://placehold.co/180x180/14532D/FFFFFF?text=1000+Coins",
  "gag-rare":"https://placehold.co/180x180/4D7C0F/FFFFFF?text=Rare+Seed",
  "gag-fert":"https://placehold.co/180x180/78350F/FFFFFF?text=Fertilizer",
  "gp-prem":"https://placehold.co/180x180/B45309/FFFFFF?text=Premium+Pass",
  "gp-vip":"https://placehold.co/180x180/92400E/FFFFFF?text=VIP+Server",
  "ff-050":"https://placehold.co/180x180/EA580C/FFFFFF?text=50+DM",
  "ff-100":"https://placehold.co/180x180/EA580C/FFFFFF?text=100+DM",
  "ff-210":"https://placehold.co/180x180/C2410C/FFFFFF?text=210+DM",
  "ff-355":"https://placehold.co/180x180/C2410C/FFFFFF?text=355+DM",
  "ff-720":"https://placehold.co/180x180/9A3412/FFFFFF?text=720+DM",
  "ff-1450":"https://placehold.co/180x180/9A3412/FFFFFF?text=1450+DM",
  "ff-3500":"https://placehold.co/180x180/7C2D12/FFFFFF?text=3500+DM",
  "ff-wdp":"https://placehold.co/180x180/D97706/FFFFFF?text=WDP",
  "ff-ep":"https://placehold.co/180x180/DC2626/FFFFFF?text=Elite+Pass",
  "ff-gold":"https://placehold.co/180x180/B45309/FFFFFF?text=Gold+Royale",
  "ml-012":"https://placehold.co/180x180/7C3AED/FFFFFF?text=12+DM",
  "ml-065":"https://placehold.co/180x180/7C3AED/FFFFFF?text=65+DM",
  "ml-172":"https://placehold.co/180x180/6D28D9/FFFFFF?text=172+DM",
  "ml-257":"https://placehold.co/180x180/6D28D9/FFFFFF?text=257+DM",
  "ml-706":"https://placehold.co/180x180/5B21B6/FFFFFF?text=706+DM",
  "ml-1412":"https://placehold.co/180x180/5B21B6/FFFFFF?text=1412+DM",
  "ml-3688":"https://placehold.co/180x180/4C1D95/FFFFFF?text=3688+DM",
  "ml-wdp":"https://placehold.co/180x180/9333EA/FFFFFF?text=WDP",
  "ml-star":"https://placehold.co/180x180/DB2777/FFFFFF?text=Starlight",
  "ml-twi":"https://placehold.co/180x180/2563EB/FFFFFF?text=Twilight",
};

/* ══════════ DATA PRODUK ══════════ */
const ROBLOX = [
  {id:"rb-080",cat:"robux",cn:"Robux",name:"80 Robux",price:14000,old:16000,hot:false,disc:12,desc:"80 Robux masuk langsung ke akun kamu. Proses instan, tanpa pending.",field:"Username Roblox"},
  {id:"rb-200",cat:"robux",cn:"Robux",name:"200 Robux",price:33000,old:null,hot:true,disc:0,desc:"200 Robux masuk langsung ke akun kamu. Proses instan, tanpa pending.",field:"Username Roblox"},
  {id:"rb-400",cat:"robux",cn:"Robux",name:"400 Robux",price:64000,old:72000,hot:false,disc:11,desc:"400 Robux masuk langsung ke akun kamu. Proses instan, tanpa pending.",field:"Username Roblox"},
  {id:"rb-800",cat:"robux",cn:"Robux",name:"800 Robux",price:126000,old:140000,hot:true,disc:10,desc:"800 Robux masuk langsung ke akun kamu. Proses instan, tanpa pending.",field:"Username Roblox"},
  {id:"rb-1700",cat:"robux",cn:"Robux",name:"1700 Robux",price:259000,old:null,hot:false,disc:0,desc:"1700 Robux masuk langsung ke akun kamu. Proses instan, tanpa pending.",field:"Username Roblox"},
  {id:"rb-4500",cat:"robux",cn:"Robux",name:"4500 Robux",price:649000,old:720000,hot:false,disc:10,desc:"4500 Robux masuk langsung ke akun kamu. Proses instan, tanpa pending.",field:"Username Roblox"},
  {id:"gag-100",cat:"grow",cn:"Grow a Garden",name:"100 Garden Coins",price:8000,old:null,hot:false,disc:0,desc:"100 koin Grow a Garden untuk beli bibit dan item premium!",field:"Username Roblox"},
  {id:"gag-500",cat:"grow",cn:"Grow a Garden",name:"500 Garden Coins",price:35000,old:40000,hot:true,disc:12,desc:"500 koin Grow a Garden. Cukup untuk upgrade kebun ke level berikutnya!",field:"Username Roblox"},
  {id:"gag-1000",cat:"grow",cn:"Grow a Garden",name:"1000 Garden Coins",price:65000,old:null,hot:false,disc:0,desc:"1000 koin Grow a Garden. Paket terbaik untuk pemain hardcore!",field:"Username Roblox"},
  {id:"gag-rare",cat:"grow",cn:"Grow a Garden",name:"Rare Seed Pack x5",price:25000,old:30000,hot:true,disc:17,desc:"5 bibit langka pilihan. Termasuk bibit musiman eksklusif!",field:"Username Roblox"},
  {id:"gag-fert",cat:"grow",cn:"Grow a Garden",name:"Premium Fertilizer",price:18000,old:null,hot:false,disc:0,desc:"Pupuk premium percepat tumbuh tanaman kamu 3x lebih cepat.",field:"Username Roblox"},
  {id:"gp-prem",cat:"gamepass",cn:"Game Pass",name:"Premium Pass 30D",price:45000,old:50000,hot:false,disc:10,desc:"Game Pass Premium untuk akses fitur dan area eksklusif selama 30 hari.",field:"Username Roblox"},
  {id:"gp-vip",cat:"gamepass",cn:"Game Pass",name:"VIP Server 30D",price:20000,old:null,hot:true,disc:0,desc:"VIP Server Roblox untuk main bareng teman tanpa gangguan pemain lain.",field:"Username Roblox"},
];

const FF = [
  {id:"ff-050",cat:"diamond",cn:"Diamond",name:"50 Diamond",price:8000,old:null,hot:false,disc:0,desc:"50 Diamond Free Fire. Masuk ke akun dalam 1-5 menit setelah pembayaran.",field:"ID Free Fire"},
  {id:"ff-100",cat:"diamond",cn:"Diamond",name:"100 Diamond",price:15000,old:17000,hot:false,disc:11,desc:"100 Diamond Free Fire. Masuk ke akun dalam 1-5 menit setelah pembayaran.",field:"ID Free Fire"},
  {id:"ff-210",cat:"diamond",cn:"Diamond",name:"210 Diamond",price:30000,old:null,hot:false,disc:0,desc:"210 Diamond Free Fire. Masuk ke akun dalam 1-5 menit setelah pembayaran.",field:"ID Free Fire"},
  {id:"ff-355",cat:"diamond",cn:"Diamond",name:"355 Diamond",price:49000,old:55000,hot:true,disc:11,desc:"355 Diamond Free Fire. Masuk ke akun dalam 1-5 menit setelah pembayaran.",field:"ID Free Fire"},
  {id:"ff-720",cat:"diamond",cn:"Diamond",name:"720 Diamond",price:95000,old:null,hot:false,disc:0,desc:"720 Diamond Free Fire. Masuk ke akun dalam 1-5 menit setelah pembayaran.",field:"ID Free Fire"},
  {id:"ff-1450",cat:"diamond",cn:"Diamond",name:"1450 Diamond",price:185000,old:210000,hot:true,disc:12,desc:"1450 Diamond Free Fire. Masuk ke akun dalam 1-5 menit setelah pembayaran.",field:"ID Free Fire"},
  {id:"ff-3500",cat:"diamond",cn:"Diamond",name:"3500 Diamond",price:435000,old:null,hot:false,disc:0,desc:"3500 Diamond Free Fire. Masuk ke akun dalam 1-5 menit setelah pembayaran.",field:"ID Free Fire"},
  {id:"ff-wdp",cat:"special",cn:"Spesial",name:"Weekly Diamond Pass",price:22000,old:25000,hot:true,disc:12,desc:"WDP Free Fire – Bonus diamond harian selama 7 hari berturut-turut. Value terbaik!",field:"ID Free Fire"},
  {id:"ff-ep",cat:"special",cn:"Spesial",name:"Elite Pass Season Ini",price:65000,old:75000,hot:false,disc:13,desc:"Elite Pass Free Fire musim ini. Skin eksklusif + reward misi harian!",field:"ID Free Fire"},
  {id:"ff-gold",cat:"special",cn:"Spesial",name:"Gold Royale x10",price:30000,old:null,hot:false,disc:0,desc:"10x spin Gold Royale Free Fire. Kesempatan dapat skin senjata limited!",field:"ID Free Fire"},
];

const ML = [
  {id:"ml-012",cat:"diamond",cn:"Diamond",name:"12 Diamond",price:3000,old:null,hot:false,disc:0,desc:"12 Diamond Mobile Legends. Masuk ke akun langsung setelah konfirmasi pembayaran.",field:"ID + Zone ID"},
  {id:"ml-065",cat:"diamond",cn:"Diamond",name:"65 Diamond",price:15000,old:17000,hot:false,disc:12,desc:"65 Diamond Mobile Legends. Masuk ke akun langsung setelah konfirmasi pembayaran.",field:"ID + Zone ID"},
  {id:"ml-172",cat:"diamond",cn:"Diamond",name:"172 Diamond",price:38000,old:null,hot:false,disc:0,desc:"172 Diamond Mobile Legends. Masuk ke akun langsung setelah konfirmasi pembayaran.",field:"ID + Zone ID"},
  {id:"ml-257",cat:"diamond",cn:"Diamond",name:"257 Diamond",price:55000,old:62000,hot:true,disc:11,desc:"257 Diamond Mobile Legends. Masuk ke akun langsung setelah konfirmasi pembayaran.",field:"ID + Zone ID"},
  {id:"ml-706",cat:"diamond",cn:"Diamond",name:"706 Diamond",price:149000,old:null,hot:false,disc:0,desc:"706 Diamond Mobile Legends. Masuk ke akun langsung setelah konfirmasi pembayaran.",field:"ID + Zone ID"},
  {id:"ml-1412",cat:"diamond",cn:"Diamond",name:"1412 Diamond",price:295000,old:330000,hot:true,disc:11,desc:"1412 Diamond Mobile Legends. Masuk ke akun langsung setelah konfirmasi pembayaran.",field:"ID + Zone ID"},
  {id:"ml-3688",cat:"diamond",cn:"Diamond",name:"3688 Diamond",price:749000,old:null,hot:false,disc:0,desc:"3688 Diamond Mobile Legends. Masuk ke akun langsung setelah konfirmasi pembayaran.",field:"ID + Zone ID"},
  {id:"ml-wdp",cat:"special",cn:"Spesial",name:"Weekly Diamond Pass",price:22000,old:25000,hot:true,disc:12,desc:"WDP Mobile Legends – Bonus diamond harian selama 7 hari. Value terbaik!",field:"ID + Zone ID"},
  {id:"ml-star",cat:"special",cn:"Spesial",name:"Starlight Member",price:75000,old:85000,hot:true,disc:12,desc:"Starlight Member ML bulan ini. Skin eksklusif + double BP + frame khusus!",field:"ID + Zone ID"},
  {id:"ml-twi",cat:"special",cn:"Spesial",name:"Twilight Pass",price:55000,old:null,hot:false,disc:0,desc:"Twilight Pass Mobile Legends – Item langka + skin eksklusif event bulan ini.",field:"ID + Zone ID"},
];

/* ══════════ SVG ICON COMPONENTS ══════════ */
const IcoHome = ({s=22,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 22V12h6v10"/>
  </svg>
);
const IcoHistory = ({s=22,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>
  </svg>
);
const IcoBack = ({s=22,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 5l-7 7 7 7"/>
  </svg>
);
const IcoDownload = ({s=20,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
  </svg>
);
const IcoX = ({s=20,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IcoCheck = ({s=40,c="#10B981"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5"/>
  </svg>
);
const IcoStar = ({s=14,c="#F59E0B",filled=true}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={filled?c:"none"} stroke={c} strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const IcoShield = ({s=16,c="#10B981"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IcoZap = ({s=16,c="#F59E0B"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const IcoCopy = ({s=16,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
  </svg>
);
const IcoChevR = ({s=16,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round">
    <path d="M9 18l6-6-6-6"/>
  </svg>
);
const IcoQR = ({s=22,c="currentColor"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    <path d="M14 14h3v3M20 14v.01M14 20h6M20 17v3"/>
  </svg>
);
const IcoGopay = ({s=28}) => (
  <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="10" fill="#00AFA0"/>
    <circle cx="18" cy="18" r="8" stroke="white" strokeWidth="3" fill="none"/>
    <circle cx="18" cy="18" r="3" fill="white"/>
  </svg>
);
const IcoDana = ({s=28}) => (
  <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="10" fill="#118EEA"/>
    <text x="18" y="23" textAnchor="middle" fontSize="13" fontWeight="bold" fill="white" fontFamily="Arial">D</text>
  </svg>
);
const IcoBRI = ({s=28}) => (
  <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="10" fill="#003F88"/>
    <rect x="8" y="14" width="20" height="3" rx="1.5" fill="white"/>
    <rect x="8" y="20" width="14" height="3" rx="1.5" fill="white"/>
  </svg>
);
const IcoOVO = ({s=28}) => (
  <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="10" fill="#4C2A86"/>
    <ellipse cx="13" cy="18" rx="5" ry="5" stroke="white" strokeWidth="2.5" fill="none"/>
    <ellipse cx="23" cy="18" rx="5" ry="5" stroke="white" strokeWidth="2.5" fill="none"/>
  </svg>
);

// Game Logos
const IcoRoblox = ({s=28,c="#fff"}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
    <rect x="5" y="5" width="30" height="30" rx="4" fill={c} fillOpacity="0.2"/>
    <rect x="9" y="9" width="22" height="22" rx="2" fill={c}/>
    <rect x="14" y="14" width="12" height="12" rx="1" fill={c} fillOpacity="0.2"/>
    <rect x="16" y="16" width="8" height="8" rx="1" fill={c === "#fff" ? "#E22134" : "#fff"}/>
  </svg>
);
const IcoFF = ({s=28,c="#fff"}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
    <path d="M20 5 C20 5 26 12 26 18 C26 18 29 15 29 12 C29 12 34 18 33 25 C32 32 26 36 20 36 C14 36 8 32 7 25 C6 18 11 12 11 12 C11 12 14 16 14 19 C14 14 20 5 20 5Z" fill={c}/>
    <ellipse cx="20" cy="28" rx="5" ry="4" fill={c} fillOpacity="0.4"/>
  </svg>
);
const IcoML = ({s=28,c="#fff"}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
    <path d="M9 33 L28 14 L31 17 L18 30 L21 33 L13 37 Z" fill={c}/>
    <path d="M31 9 L34 12 L30 16 L27 13 Z" fill={c} fillOpacity="0.8"/>
    <path d="M9 30 L12 33 L8 37 L5 34 Z" fill={c} fillOpacity="0.6"/>
    <circle cx="30" cy="10" r="4" fill={c} fillOpacity="0.5"/>
  </svg>
);
const IcoGem = ({s=16,c="#60A5FA"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={c} fillOpacity="0.8" stroke={c} strokeWidth="1.5">
    <path d="M12 2L2 9l10 13L22 9z"/><path d="M2 9h20M12 2L7 9l5 13 5-13z" strokeOpacity="0.4" fill="none"/>
  </svg>
);
const IcoCoin = ({s=16,c="#FBBF24"}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1.5">
    <circle cx="12" cy="12" r="9" fillOpacity="0.3"/>
    <path d="M12 7v10M9 9.5c0-1.38 1.34-2.5 3-2.5s3 1.12 3 2.5c0 1.38-1.34 2.5-3 2.5s-3 1.12-3 2.5 1.34 2.5 3 2.5 3-1.12 3-2.5" strokeWidth="1.5" fill="none"/>
  </svg>
);

/* ══════════ SHARED COMPONENTS ══════════ */
function NusaLogo() {
  if (LOGO_URL) {
    return <img src={LOGO_URL} alt={STORE_NAME} style={{height:36,objectFit:"contain"}} />;
  }
  return (
    <div style={{display:"flex",alignItems:"center",gap:8}}>
      <div style={{width:32,height:32,background:"linear-gradient(135deg,#1A56DB,#38BDF8)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(26,86,219,0.4)"}}>
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span style={{fontWeight:800,fontSize:20,background:"linear-gradient(135deg,#fff,#BAD7FF)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:-0.5}}>{STORE_NAME}</span>
    </div>
  );
}

function TanpaPending() {
  return (
    <div style={{background:"linear-gradient(90deg,#10B981,#059669)",padding:"7px 0",overflow:"hidden",position:"relative",flexShrink:0}}>
      <div style={{display:"flex",alignItems:"center",animation:"marquee 18s linear infinite",whiteSpace:"nowrap",width:"max-content"}}>
        {[...Array(4)].map((_,i) => (
          <span key={i} style={{color:"white",fontSize:12,fontWeight:600,letterSpacing:0.5,padding:"0 24px",display:"flex",alignItems:"center",gap:8}}>
            <IcoZap s={13} c="white"/>
            TANPA PENDING — Proses Instan
            <span style={{opacity:0.6,margin:"0 4px"}}>•</span>
            Top-Up 24 Jam
            <span style={{opacity:0.6,margin:"0 4px"}}>•</span>
            Terpercaya
            <span style={{opacity:0.6,margin:"0 4px"}}>•</span>
            Aman &amp; Resmi
            <IcoZap s={13} c="white"/>
          </span>
        ))}
      </div>
    </div>
  );
}

function AnimatedBanner({ slides }) {
  const [cur, setCur] = useState(0);
  const [fading, setFading] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setFading(true);
      setTimeout(() => { setCur(c => (c+1)%slides.length); setFading(false); }, 400);
    }, 3500);
    return () => clearInterval(t);
  }, [slides.length]);
  const s = slides[cur];
  return (
    <div style={{position:"relative",height:180,overflow:"hidden",flexShrink:0}}>
      <div style={{position:"absolute",inset:0,background:s.grad,transition:"opacity 0.4s",opacity:fading?0:1}}>
        {/* Animated circles */}
        <div style={{position:"absolute",width:200,height:200,borderRadius:"50%",background:"rgba(255,255,255,0.06)",top:-60,right:-40,animation:"pulse 3s infinite"}}/>
        <div style={{position:"absolute",width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.05)",bottom:-30,left:20,animation:"pulse 3s 1.5s infinite"}}/>
        <div style={{position:"absolute",width:80,height:80,borderRadius:"50%",background:"rgba(255,255,255,0.08)",top:20,left:"40%",animation:"pulse 3s 0.8s infinite"}}/>
        <div style={{position:"relative",zIndex:1,padding:"24px 20px",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.75)",fontWeight:600,letterSpacing:1,textTransform:"uppercase",marginBottom:8}}>{s.label}</div>
            <div style={{fontSize:24,fontWeight:800,color:"white",lineHeight:1.2,marginBottom:4}}>{s.title}</div>
            <div style={{fontSize:13,color:"rgba(255,255,255,0.8)",fontWeight:500}}>{s.sub}</div>
          </div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div style={{background:"rgba(255,255,255,0.25)",backdropFilter:"blur(8px)",borderRadius:20,padding:"6px 16px",fontSize:12,color:"white",fontWeight:700,border:"1px solid rgba(255,255,255,0.3)"}}>{s.btn}</div>
            <div style={{display:"flex",gap:6}}>
              {slides.map((_,i) => (
                <div key={i} onClick={() => setCur(i)} style={{width:i===cur?20:6,height:6,borderRadius:3,background:i===cur?"white":"rgba(255,255,255,0.4)",transition:"all 0.3s",cursor:"pointer"}}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ p, onClick }) {
  return (
    <div onClick={() => onClick(p)} className="hover-scale" style={{background:"white",borderRadius:16,overflow:"hidden",boxShadow:"0 2px 12px rgba(0,0,0,0.08)",cursor:"pointer",border:"1px solid rgba(0,0,0,0.04)"}}>
      <div style={{position:"relative"}}>
        <img src={PHOTO[p.id]} alt={p.name} style={{width:"100%",height:120,objectFit:"cover",display:"block"}} onError={e => { e.target.style.display="none"; }}/>
        {p.hot && (
          <div style={{position:"absolute",top:8,left:8,background:"linear-gradient(135deg,#F59E0B,#EF4444)",borderRadius:20,padding:"2px 8px",fontSize:10,color:"white",fontWeight:700,display:"flex",alignItems:"center",gap:3}}>
            <IcoZap s={10} c="white"/> TERLARIS
          </div>
        )}
        {p.disc > 0 && (
          <div style={{position:"absolute",top:8,right:8,background:"#EF4444",borderRadius:20,padding:"2px 7px",fontSize:10,color:"white",fontWeight:700}}>-{p.disc}%</div>
        )}
      </div>
      <div style={{padding:"10px 12px 12px"}}>
        <div style={{fontSize:11,color:T.muted,fontWeight:500,marginBottom:2}}>{p.cn}</div>
        <div style={{fontSize:13,fontWeight:700,color:T.text,marginBottom:6,lineHeight:1.3}}>{p.name}</div>
        {p.old && <div style={{fontSize:11,color:T.muted,textDecoration:"line-through",marginBottom:2}}>{fmt(p.old)}</div>}
        <div style={{fontSize:15,fontWeight:800,color:T.primary}}>{fmt(p.price)}</div>
      </div>
    </div>
  );
}

function BottomNav({ page, navigate }) {
  const tabs = [
    { key:"home", icon:<IcoHome s={22}/>, label:"Beranda" },
    { key:"roblox", icon:<IcoRoblox s={22} c="currentColor"/>, label:"Roblox" },
    { key:"ff", icon:<IcoFF s={22} c="currentColor"/>, label:"Free Fire" },
    { key:"ml", icon:<IcoML s={22} c="currentColor"/>, label:"ML" },
    { key:"history", icon:<IcoHistory s={22}/>, label:"Riwayat" },
  ];
  return (
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"white",borderTop:"1px solid rgba(0,0,0,0.08)",display:"flex",zIndex:100,boxShadow:"0 -4px 20px rgba(0,0,0,0.08)"}}>
      {tabs.map(t => {
        const active = page === t.key;
        return (
          <div key={t.key} onClick={() => navigate(t.key)} style={{flex:1,padding:"10px 0 12px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,cursor:"pointer",color:active ? T.primary : T.muted,transition:"color 0.2s"}}>
            <div style={{transform:active?"scale(1.15)":"scale(1)",transition:"transform 0.2s"}}>{t.icon}</div>
            <span style={{fontSize:10,fontWeight:active?700:500}}>{t.label}</span>
            {active && <div style={{width:4,height:4,borderRadius:2,background:T.primary,position:"absolute",bottom:4}}/>}
          </div>
        );
      })}
    </div>
  );
}

function PageHeader({ title, subtitle, color, gradient, onBack, logo }) {
  return (
    <div style={{background:gradient||color,padding:"16px 20px 20px",flexShrink:0}}>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:subtitle?12:0}}>
        {onBack && (
          <button onClick={onBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"white",flexShrink:0}}>
            <IcoBack s={18} c="white"/>
          </button>
        )}
        {logo && <div style={{marginRight:4}}>{logo}</div>}
        <div>
          <div style={{fontSize:18,fontWeight:800,color:"white"}}>{title}</div>
          {subtitle && <div style={{fontSize:12,color:"rgba(255,255,255,0.75)",fontWeight:500,marginTop:1}}>{subtitle}</div>}
        </div>
      </div>
    </div>
  );
}

function CategoryTabs({ cats, active, onSelect, color }) {
  return (
    <div className="scroll-x" style={{display:"flex",gap:8,padding:"12px 16px",flexShrink:0}}>
      {cats.map(c => (
        <button key={c.key} onClick={() => onSelect(c.key)} style={{flexShrink:0,padding:"6px 16px",borderRadius:20,border:"none",fontFamily:"Poppins,sans-serif",fontSize:12,fontWeight:600,cursor:"pointer",background:active===c.key?color:"white",color:active===c.key?"white":T.muted,boxShadow:active===c.key?"0 2px 8px rgba(0,0,0,0.2)":"0 1px 4px rgba(0,0,0,0.08)",transition:"all 0.2s"}}>
          {c.label}
        </button>
      ))}
    </div>
  );
}

function TrustBadges() {
  return (
    <div style={{display:"flex",gap:8,padding:"0 16px 12px",flexShrink:0}}>
      {[
        {icon:<IcoShield s={14} c="#10B981"/>, text:"100% Aman"},
        {icon:<IcoZap s={14} c="#F59E0B"/>, text:"Instan"},
        {icon:<IcoStar s={14} c="#1A56DB" filled/>, text:"Terpercaya"},
      ].map((b,i) => (
        <div key={i} style={{display:"flex",alignItems:"center",gap:5,background:"white",borderRadius:20,padding:"4px 10px",fontSize:11,color:T.muted,fontWeight:600,border:"1px solid rgba(0,0,0,0.06)",boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
          {b.icon} {b.text}
        </div>
      ))}
    </div>
  );
}

/* ══════════ PAGE: HOME ══════════ */
function HomePage({ navigate }) {
  const bannerSlides = [
    { grad:"linear-gradient(135deg,#0A2472,#1A56DB,#0097FB)", label:"🎮 Top-Up Gaming", title:"Promo Spesial Hari Ini!", sub:"Diskon hingga 17% semua item", btn:"Lihat Promo" },
    { grad:"linear-gradient(135deg,#7D0A14,#E22134,#FF6B6B)", label:"Roblox Store", title:"Robux & Grow a Garden", sub:"Stok melimpah, proses instan", btn:"Beli Sekarang" },
    { grad:"linear-gradient(135deg,#7C2D12,#EA580C,#FBBF24)", label:"Free Fire Store", title:"Diamond & WDP Murah", sub:"Harga terbaik se-Indonesia", btn:"Cek Harga" },
    { grad:"linear-gradient(135deg,#3B0F8C,#7C3AED,#A855F7)", label:"Mobile Legends", title:"Top-Up Diamond ML", sub:"Starlight, WDP, Twilight Pass", btn:"Top-Up Sekarang" },
  ];
  const games = [
    { key:"roblox", label:"Roblox", sub:"Robux & More", icon:<IcoRoblox s={34} c="#E22134"/>, grad:"linear-gradient(135deg,#FFF0F0,#FFE0E0)", border:"#FFB3B3" },
    { key:"ff", label:"Free Fire", sub:"Diamond & WDP", icon:<IcoFF s={34} c="#EA580C"/>, grad:"linear-gradient(135deg,#FFF7ED,#FFE8CC)", border:"#FFCC99" },
    { key:"ml", label:"Mobile Legends", sub:"Diamond & Starlight", icon:<IcoML s={34} c="#7C3AED"/>, grad:"linear-gradient(135deg,#F5F3FF,#EDE9FE)", border:"#C4B5FD" },
  ];
  const hotProducts = [
    ...ROBLOX.filter(p=>p.hot).slice(0,2).map(p=>({...p,game:"roblox"})),
    ...FF.filter(p=>p.hot).slice(0,2).map(p=>({...p,game:"ff"})),
    ...ML.filter(p=>p.hot).slice(0,2).map(p=>({...p,game:"ml"})),
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:T.bg,paddingBottom:72}}>
      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#003A9A,#1A56DB,#0097FB)",padding:"16px 20px 0",flexShrink:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <NusaLogo/>
          <button onClick={() => navigate("history")} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <IcoHistory s={18} c="white"/>
          </button>
        </div>
      </div>
      <TanpaPending/>
      <AnimatedBanner slides={bannerSlides}/>
      <div style={{flex:1,overflowY:"auto"}}>
        {/* Games Section */}
        <div style={{padding:"20px 16px 8px"}}>
          <div style={{fontSize:16,fontWeight:800,color:T.text,marginBottom:12}}>Pilih Game Favoritmu</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {games.map(g => (
              <div key={g.key} onClick={() => navigate(g.key)} className="hover-scale" style={{background:g.grad,borderRadius:16,padding:"14px 18px",display:"flex",alignItems:"center",gap:14,border:`1.5px solid ${g.border}`,cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>
                <div style={{width:56,height:56,background:"white",borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.1)",flexShrink:0}}>{g.icon}</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,fontSize:16,color:T.text}}>{g.label}</div>
                  <div style={{fontSize:12,color:T.muted,fontWeight:500,marginTop:2}}>{g.sub}</div>
                </div>
                <IcoChevR s={18} c={T.muted}/>
              </div>
            ))}
          </div>
        </div>
        {/* Hot Products */}
        <div style={{padding:"16px 16px 8px"}}>
          <div style={{fontSize:16,fontWeight:800,color:T.text,marginBottom:12,display:"flex",alignItems:"center",gap:8}}>
            <IcoZap s={18} c="#EF4444"/> Produk Terlaris
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {hotProducts.map(p => (
              <ProductCard key={p.id} p={p} onClick={() => navigate("product",{product:p,game:p.game})}/>
            ))}
          </div>
        </div>
        {/* Info Section */}
        <div style={{margin:"8px 16px 0",background:"white",borderRadius:16,padding:"16px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>
          <div style={{fontSize:14,fontWeight:700,color:T.text,marginBottom:12}}>Kenapa NusaStore?</div>
          {[
            {icon:<IcoZap s={16} c="#F59E0B"/>, t:"Proses Instan", s:"Top-up langsung masuk tanpa pending"},
            {icon:<IcoShield s={16} c="#10B981"/>, t:"Aman & Terpercaya", s:"Ribuan transaksi sukses tiap hari"},
            {icon:<IcoStar s={16} c="#1A56DB"/>, t:"Harga Terjangkau", s:"Harga kompetitif, kualitas premium"},
          ].map((item,i) => (
            <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:i<2?12:0}}>
              <div style={{width:32,height:32,background:T.bg,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{item.icon}</div>
              <div><div style={{fontSize:13,fontWeight:600,color:T.text}}>{item.t}</div><div style={{fontSize:11,color:T.muted,marginTop:1}}>{item.s}</div></div>
            </div>
          ))}
        </div>
        <div style={{height:16}}/>
      </div>
    </div>
  );
}

/* ══════════ PAGE: ROBLOX ══════════ */
function RobloxPage({ navigate, goBack }) {
  const [cat, setCat] = useState("robux");
  const cats = [{key:"robux",label:"Robux"},{key:"grow",label:"Grow a Garden"},{key:"gamepass",label:"Game Pass"}];
  const filtered = ROBLOX.filter(p => p.cat === cat);
  const bannerSlides = [
    {grad:"linear-gradient(135deg,#7D0A14,#E22134,#FF6B6B)",label:"Roblox Store",title:"Top-Up Robux Murah",sub:"Proses instan, langsung masuk akun",btn:"Beli Sekarang"},
    {grad:"linear-gradient(135deg,#14532D,#16A34A,#4ADE80)",label:"Grow a Garden",title:"Coins & Rare Seeds",sub:"Lengkapi koleksi kebun kamu",btn:"Lihat Produk"},
    {grad:"linear-gradient(135deg,#78350F,#B45309,#F59E0B)",label:"Game Pass",title:"VIP & Premium Pass",sub:"Akses fitur eksklusif di game",btn:"Beli Pass"},
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:"#FFF5F5",paddingBottom:72}}>
      <div style={{background:"linear-gradient(135deg,#7D0A14,#E22134)",padding:"16px 20px 0",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
          <button onClick={goBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <IcoBack s={18} c="white"/>
          </button>
          <IcoRoblox s={28} c="white"/>
          <div>
            <div style={{fontSize:18,fontWeight:800,color:"white"}}>Roblox Store</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.75)",fontWeight:500}}>Robux • Grow a Garden • Game Pass</div>
          </div>
        </div>
      </div>
      <TanpaPending/>
      <AnimatedBanner slides={bannerSlides}/>
      <TrustBadges/>
      <CategoryTabs cats={cats} active={cat} onSelect={setCat} color={T.roblox}/>
      <div style={{flex:1,overflowY:"auto",padding:"0 16px 8px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {filtered.map(p => <ProductCard key={p.id} p={p} onClick={() => navigate("product",{product:p,game:"roblox"})}/>)}
        </div>
        <div style={{height:8}}/>
      </div>
    </div>
  );
}

/* ══════════ PAGE: FREE FIRE ══════════ */
function FFPage({ navigate, goBack }) {
  const [cat, setCat] = useState("diamond");
  const cats = [{key:"diamond",label:"Diamond"},{key:"special",label:"Paket Spesial"}];
  const filtered = FF.filter(p => p.cat === cat);
  const bannerSlides = [
    {grad:"linear-gradient(135deg,#7C2D12,#EA580C,#FBBF24)",label:"Free Fire Store",title:"Top-Up Diamond FF",sub:"Harga termurah, proses tercepat",btn:"Beli Sekarang"},
    {grad:"linear-gradient(135deg,#78350F,#D97706,#FCD34D)",label:"Paket Spesial",title:"WDP & Elite Pass",sub:"Bonus diamond harian untuk kamu",btn:"Cek Produk"},
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:T.ffL,paddingBottom:72}}>
      <div style={{background:"linear-gradient(135deg,#7C2D12,#EA580C)",padding:"16px 20px 0",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
          <button onClick={goBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <IcoBack s={18} c="white"/>
          </button>
          <IcoFF s={28} c="white"/>
          <div>
            <div style={{fontSize:18,fontWeight:800,color:"white"}}>Free Fire Store</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.75)",fontWeight:500}}>Diamond • WDP • Elite Pass • Gold Royale</div>
          </div>
        </div>
      </div>
      <TanpaPending/>
      <AnimatedBanner slides={bannerSlides}/>
      <TrustBadges/>
      <CategoryTabs cats={cats} active={cat} onSelect={setCat} color={T.ff}/>
      <div style={{flex:1,overflowY:"auto",padding:"0 16px 8px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {filtered.map(p => <ProductCard key={p.id} p={p} onClick={() => navigate("product",{product:p,game:"ff"})}/>)}
        </div>
        <div style={{height:8}}/>
      </div>
    </div>
  );
}

/* ══════════ PAGE: MOBILE LEGENDS ══════════ */
function MLPage({ navigate, goBack }) {
  const [cat, setCat] = useState("diamond");
  const cats = [{key:"diamond",label:"Diamond"},{key:"special",label:"Paket Spesial"}];
  const filtered = ML.filter(p => p.cat === cat);
  const bannerSlides = [
    {grad:"linear-gradient(135deg,#3B0F8C,#7C3AED,#A855F7)",label:"Mobile Legends",title:"Top-Up Diamond ML",sub:"Langsung masuk, tanpa nunggu",btn:"Beli Sekarang"},
    {grad:"linear-gradient(135deg,#701A75,#DB2777,#F472B6)",label:"Paket Spesial",title:"Starlight & Twilight",sub:"Skin + benefit eksklusif kamu",btn:"Cek Produk"},
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:T.mlL,paddingBottom:72}}>
      <div style={{background:"linear-gradient(135deg,#3B0F8C,#7C3AED)",padding:"16px 20px 0",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
          <button onClick={goBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <IcoBack s={18} c="white"/>
          </button>
          <IcoML s={28} c="white"/>
          <div>
            <div style={{fontSize:18,fontWeight:800,color:"white"}}>Mobile Legends</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.75)",fontWeight:500}}>Diamond • WDP • Starlight • Twilight Pass</div>
          </div>
        </div>
      </div>
      <TanpaPending/>
      <AnimatedBanner slides={bannerSlides}/>
      <TrustBadges/>
      <CategoryTabs cats={cats} active={cat} onSelect={setCat} color={T.ml}/>
      <div style={{flex:1,overflowY:"auto",padding:"0 16px 8px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {filtered.map(p => <ProductCard key={p.id} p={p} onClick={() => navigate("product",{product:p,game:"ml"})}/>)}
        </div>
        <div style={{height:8}}/>
      </div>
    </div>
  );
}

/* ══════════ PAGE: PRODUCT DETAIL ══════════ */
function ProductPage({ product: p, game, navigate, goBack, gameId, setGameId, gameId2, setGameId2 }) {
  if (!p) return null;
  const gameColor = game==="roblox"?T.roblox:game==="ff"?T.ff:T.ml;
  const gameGrad = game==="roblox"?"linear-gradient(135deg,#7D0A14,#E22134)":game==="ff"?"linear-gradient(135deg,#7C2D12,#EA580C)":"linear-gradient(135deg,#3B0F8C,#7C3AED)";
  const GameIcon = game==="roblox"?IcoRoblox:game==="ff"?IcoFF:IcoML;
  const isML = game === "ml";
  const canBuy = gameId.trim().length > 0 && (!isML || gameId2.trim().length > 0);
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:T.bg,paddingBottom:80}}>
      <div style={{background:gameGrad,padding:"16px 20px 0",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
          <button onClick={goBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <IcoBack s={18} c="white"/>
          </button>
          <GameIcon s={24} c="white"/>
          <div style={{fontSize:16,fontWeight:800,color:"white"}}>Detail Produk</div>
        </div>
      </div>
      <TanpaPending/>
      <div style={{flex:1,overflowY:"auto"}}>
        {/* Product Card */}
        <div style={{background:"white",margin:"16px 16px 0",borderRadius:20,overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,0.1)"}}>
          <div style={{position:"relative",background:gameGrad,height:160,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{position:"absolute",width:180,height:180,borderRadius:"50%",background:"rgba(255,255,255,0.06)",top:-40,right:-40}}/>
            <img src={PHOTO[p.id]} alt={p.name} style={{width:130,height:130,objectFit:"cover",borderRadius:20,border:"3px solid rgba(255,255,255,0.3)",boxShadow:"0 8px 24px rgba(0,0,0,0.3)",position:"relative",zIndex:1}} onError={e=>{ e.target.style.background=gameColor; e.target.style.display="flex"; }}/>
            {p.disc > 0 && (
              <div style={{position:"absolute",top:12,right:12,background:"#EF4444",borderRadius:20,padding:"4px 10px",fontSize:12,color:"white",fontWeight:700}}>-{p.disc}%</div>
            )}
          </div>
          <div style={{padding:"16px 20px 20px"}}>
            <div style={{fontSize:11,color:gameColor,fontWeight:700,marginBottom:4,textTransform:"uppercase",letterSpacing:0.5}}>{p.cn}</div>
            <div style={{fontSize:22,fontWeight:800,color:T.text,marginBottom:4}}>{p.name}</div>
            <div style={{display:"flex",alignItems:"baseline",gap:10,marginBottom:8}}>
              <div style={{fontSize:24,fontWeight:800,color:gameColor}}>{fmt(p.price)}</div>
              {p.old && <div style={{fontSize:14,color:T.muted,textDecoration:"line-through"}}>{fmt(p.old)}</div>}
            </div>
            <div style={{fontSize:13,color:T.muted,lineHeight:1.6,marginBottom:16}}>{p.desc}</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {[{i:<IcoZap s={13} c="#F59E0B"/>,t:"Proses Instan"},{i:<IcoShield s={13} c="#10B981"/>,t:"100% Aman"},{i:<IcoStar s={13} c={gameColor}/>,t:"Terjamin"}].map((b,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:5,background:T.bg,borderRadius:20,padding:"4px 10px",fontSize:11,color:T.muted,fontWeight:600}}>{b.i}{b.t}</div>
              ))}
            </div>
          </div>
        </div>
        {/* ID Input */}
        <div style={{background:"white",margin:"12px 16px 0",borderRadius:20,padding:"20px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
          <div style={{fontSize:14,fontWeight:700,color:T.text,marginBottom:14}}>Masukkan Data Akun</div>
          <div style={{marginBottom:isML?12:0}}>
            <label style={{fontSize:12,fontWeight:600,color:T.muted,display:"block",marginBottom:6}}>{p.field}</label>
            <input value={gameId} onChange={e=>setGameId(e.target.value)} placeholder={isML?"Masukkan User ID ML":"Masukkan "+p.field} style={{width:"100%",padding:"12px 14px",borderRadius:12,border:"1.5px solid",borderColor:gameId?"rgba(0,0,0,0.12)":"rgba(0,0,0,0.08)",fontSize:14,fontFamily:"Poppins,sans-serif",color:T.text,background:T.bg,transition:"border-color 0.2s"}} onFocus={e=>e.target.style.borderColor=gameColor} onBlur={e=>e.target.style.borderColor="rgba(0,0,0,0.08)"}/>
          </div>
          {isML && (
            <div>
              <label style={{fontSize:12,fontWeight:600,color:T.muted,display:"block",marginBottom:6}}>Zone ID</label>
              <input value={gameId2} onChange={e=>setGameId2(e.target.value)} placeholder="Masukkan Zone ID" style={{width:"100%",padding:"12px 14px",borderRadius:12,border:"1.5px solid rgba(0,0,0,0.08)",fontSize:14,fontFamily:"Poppins,sans-serif",color:T.text,background:T.bg}} onFocus={e=>e.target.style.borderColor=gameColor} onBlur={e=>e.target.style.borderColor="rgba(0,0,0,0.08)"}/>
              <div style={{fontSize:11,color:T.muted,marginTop:6,fontStyle:"italic"}}>Contoh: User ID: 123456789 | Zone ID: 1234</div>
            </div>
          )}
        </div>
        <div style={{height:16}}/>
      </div>
      {/* Buy Button */}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"white",padding:"12px 16px",borderTop:"1px solid rgba(0,0,0,0.06)",boxShadow:"0 -4px 16px rgba(0,0,0,0.08)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontSize:13,color:T.muted}}>Total Bayar</div>
          <div style={{fontSize:20,fontWeight:800,color:gameColor}}>{fmt(p.price)}</div>
        </div>
        <button onClick={()=>canBuy&&navigate("payment",{product:p,game})} style={{width:"100%",padding:"14px",borderRadius:14,border:"none",background:canBuy?`linear-gradient(135deg,${gameColor},${gameColor}CC)`:"#E2E8F0",color:canBuy?"white":T.muted,fontSize:15,fontWeight:700,fontFamily:"Poppins,sans-serif",cursor:canBuy?"pointer":"not-allowed",boxShadow:canBuy?`0 4px 16px ${gameColor}50`:"none",transition:"all 0.3s"}}>
          {canBuy?"Lanjut ke Pembayaran":"Isi Data Akun Dulu"}
        </button>
      </div>
    </div>
  );
}

/* ══════════ PAGE: PAYMENT ══════════ */
function PaymentPage({ product: p, navigate, goBack, gameId, gameId2 }) {
  if (!p) return null;
  const methods = [
    { key:"qris", icon:<IcoQR s={28} c="#1A56DB"/>, name:"QRIS", sub:"Semua e-wallet & bank", tag:"Rekomendasi", tagColor:"#10B981" },
    { key:"gopay", icon:<IcoGopay s={28}/>, name:"GoPay", sub:"Saldo GoPay kamu", tag:null },
    { key:"dana", icon:<IcoDana s={28}/>, name:"Dana", sub:"Saldo Dana kamu", tag:null },
    { key:"ovo", icon:<IcoOVO s={28}/>, name:"OVO", sub:"Saldo OVO kamu", tag:null },
    { key:"bri", icon:<IcoBRI s={28}/>, name:"Bank BRI", sub:"Transfer ATM / M-Banking", tag:null },
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:T.bg,paddingBottom:20}}>
      <PageHeader title="Pilih Pembayaran" subtitle="Semua metode langsung ke QRIS" gradient={`linear-gradient(135deg,${T.primaryD},${T.primary})`} onBack={goBack}/>
      <TanpaPending/>
      <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
        {/* Order Summary */}
        <div style={{background:"white",borderRadius:20,padding:"16px",marginBottom:14,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
          <div style={{fontSize:13,fontWeight:700,color:T.text,marginBottom:12}}>Ringkasan Pesanan</div>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <img src={PHOTO[p.id]} alt={p.name} style={{width:60,height:60,borderRadius:12,objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>
            <div style={{flex:1}}>
              <div style={{fontSize:15,fontWeight:700,color:T.text}}>{p.name}</div>
              <div style={{fontSize:12,color:T.muted,marginTop:2}}>{p.cn}</div>
              {gameId && <div style={{fontSize:11,color:T.muted,marginTop:4,background:T.bg,borderRadius:8,padding:"3px 8px",display:"inline-block"}}>ID: {gameId}{gameId2?" | "+gameId2:""}</div>}
            </div>
          </div>
          <div style={{borderTop:"1.5px dashed rgba(0,0,0,0.08)",paddingTop:12,display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:14,color:T.muted}}>Total Pembayaran</span>
            <span style={{fontSize:18,fontWeight:800,color:T.primary}}>{fmt(p.price)}</span>
          </div>
        </div>
        {/* Payment Methods */}
        <div style={{fontSize:13,fontWeight:700,color:T.text,marginBottom:10}}>Metode Pembayaran</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {methods.map(m => (
            <div key={m.key} onClick={()=>navigate("qris",{product:p})} className="hover-scale" style={{background:"white",borderRadius:16,padding:"14px 16px",display:"flex",alignItems:"center",gap:12,cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",border:"1.5px solid rgba(0,0,0,0.04)"}}>
              <div style={{width:48,height:48,background:T.bg,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{m.icon}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:14,fontWeight:700,color:T.text}}>{m.name}</span>
                  {m.tag && <span style={{fontSize:10,background:m.tagColor+"20",color:m.tagColor,padding:"2px 8px",borderRadius:10,fontWeight:600}}>{m.tag}</span>}
                </div>
                <div style={{fontSize:12,color:T.muted,marginTop:2}}>{m.sub}</div>
              </div>
              <IcoChevR s={16} c={T.muted}/>
            </div>
          ))}
        </div>
        <div style={{marginTop:16,background:"#FEF3C7",borderRadius:12,padding:"10px 14px",display:"flex",gap:10,alignItems:"flex-start"}}>
          <IcoZap s={15} c="#D97706"/>
          <div style={{fontSize:11,color:"#92400E",fontWeight:500,lineHeight:1.5}}>Semua metode pembayaran akan diarahkan ke halaman QRIS. Scan QR dengan aplikasi perbankan atau e-wallet kamu.</div>
        </div>
      </div>
    </div>
  );
}

/* ══════════ PAGE: QRIS ══════════ */
function QRISPage({ product: p, goBack, onPay }) {
  const [paid, setPaid] = useState(false);
  if (!p) return null;
  const handlePay = () => { setPaid(true); setTimeout(onPay, 800); };
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:T.bg}}>
      <PageHeader title="Scan & Bayar" subtitle="Gunakan kamera HP untuk scan QR" gradient={`linear-gradient(135deg,${T.primaryD},${T.primary})`} onBack={goBack}/>
      <TanpaPending/>
      <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
        {/* QRIS Card */}
        <div style={{background:"white",borderRadius:24,padding:"24px",boxShadow:"0 8px 32px rgba(26,86,219,0.12)",textAlign:"center",marginBottom:14,border:"1.5px solid rgba(26,86,219,0.1)"}}>
          <div style={{fontSize:12,color:T.muted,marginBottom:4,fontWeight:600}}>Total Pembayaran</div>
          <div style={{fontSize:28,fontWeight:800,color:T.primary,marginBottom:20}}>{fmt(p.price)}</div>
          {/* QRIS Image */}
          <div style={{background:"linear-gradient(135deg,#EBF2FF,#F0F5FF)",borderRadius:20,padding:16,marginBottom:16,display:"inline-block",border:"1.5px solid rgba(26,86,219,0.15)",boxShadow:"0 4px 16px rgba(0,0,0,0.06)"}}>
            <img src={QRIS_URL} alt="QRIS NusaStore" style={{width:230,height:230,display:"block",borderRadius:12}} onError={e=>{ e.target.alt=""; e.target.style.background="#EBF2FF"; e.target.style.height="50px"; }}/>
          </div>
          <div style={{fontSize:13,color:T.muted,marginBottom:8,fontWeight:500}}>Scan QR ini dengan aplikasi perbankan<br/>atau e-wallet kamu</div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:16}}>
            <IcoGopay s={24}/><IcoDana s={24}/><IcoOVO s={24}/><IcoBRI s={24}/>
          </div>
          {/* Product Info */}
          <div style={{background:T.bg,borderRadius:14,padding:"12px 16px",textAlign:"left"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:12,color:T.muted}}>Produk</span>
              <span style={{fontSize:12,fontWeight:600,color:T.text}}>{p.name}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:12,color:T.muted}}>Merchant</span>
              <span style={{fontSize:12,fontWeight:600,color:T.text}}>{STORE_NAME}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <span style={{fontSize:12,color:T.muted}}>No. Referensi</span>
              <span style={{fontSize:12,fontWeight:600,color:T.text}}>{newId()}</span>
            </div>
          </div>
        </div>
        {/* Timer & Info */}
        <div style={{background:"white",borderRadius:16,padding:"14px 16px",marginBottom:14,boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>
          {[
            {icon:<IcoZap s={14} c="#F59E0B"/>, text:"Bayar sekarang, produk langsung masuk ke akun dalam 1-5 menit"},
            {icon:<IcoShield s={14} c="#10B981"/>, text:"Transaksi dijamin aman & terenkripsi"},
          ].map((item,i) => (
            <div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:i<1?10:0}}>
              {item.icon}
              <span style={{fontSize:12,color:T.muted,lineHeight:1.5}}>{item.text}</span>
            </div>
          ))}
        </div>
        {/* Pay Button */}
        <button onClick={handlePay} disabled={paid} style={{width:"100%",padding:"16px",borderRadius:16,border:"none",background:paid?"#10B981":T.primary,color:"white",fontSize:16,fontWeight:800,fontFamily:"Poppins,sans-serif",cursor:paid?"not-allowed":"pointer",boxShadow:paid?"none":`0 6px 20px ${T.primary}50`,transition:"all 0.3s",display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
          {paid ? (<><IcoCheck s={20} c="white"/> Memproses...</>) : (<>Konfirmasi Sudah Bayar</>)}
        </button>
        <div style={{fontSize:11,color:T.muted,textAlign:"center",marginTop:10}}>Klik tombol di atas setelah berhasil melakukan pembayaran</div>
      </div>
    </div>
  );
}

/* ══════════ PAGE: HISTORY ══════════ */
function HistoryPage({ history, goBack, onDownload, navigate }) {
  const gameColor = (g) => g==="Roblox"?T.roblox:g==="Free Fire"?T.ff:T.ml;
  const GameIcon = (g) => g==="Roblox"?<IcoRoblox s={20} c={T.roblox}/>:g==="Free Fire"?<IcoFF s={20} c={T.ff}/>:<IcoML s={20} c={T.ml}/>;
  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:T.bg,paddingBottom:72}}>
      <div style={{background:`linear-gradient(135deg,${T.primaryD},${T.primary})`,padding:"16px 20px",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button onClick={goBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
              <IcoBack s={18} c="white"/>
            </button>
            <div>
              <div style={{fontSize:18,fontWeight:800,color:"white"}}>Riwayat Transaksi</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.75)"}}>Total {history.length} transaksi</div>
            </div>
          </div>
          <button onClick={onDownload} style={{background:"rgba(255,255,255,0.2)",border:"1px solid rgba(255,255,255,0.3)",borderRadius:10,padding:"8px 12px",color:"white",fontSize:12,fontWeight:600,fontFamily:"Poppins,sans-serif",cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
            <IcoDownload s={14} c="white"/> Unduh
          </button>
        </div>
      </div>
      <TanpaPending/>
      <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
        {history.length === 0 ? (
          <div style={{textAlign:"center",padding:"60px 20px",color:T.muted}}>
            <IcoHistory s={48} c={T.muted}/>
            <div style={{fontSize:16,fontWeight:600,marginTop:16,marginBottom:8}}>Belum Ada Transaksi</div>
            <div style={{fontSize:13,lineHeight:1.6}}>Mulai top-up game favoritmu!</div>
          </div>
        ) : (
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {history.map((h, idx) => (
              <div key={h.id} style={{background:"white",borderRadius:20,overflow:"hidden",boxShadow:"0 2px 16px rgba(0,0,0,0.07)",animation:`slideUp 0.4s ease ${idx*0.06}s both`}}>
                {/* Card Header */}
                <div style={{background:`linear-gradient(135deg,${gameColor(h.game)}22,${gameColor(h.game)}11)`,padding:"12px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`2px solid ${gameColor(h.game)}20`}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:36,height:36,background:"white",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.08)"}}>{GameIcon(h.game)}</div>
                    <div>
                      <div style={{fontSize:13,fontWeight:700,color:T.text}}>{h.game}</div>
                      <div style={{fontSize:10,color:T.muted,fontWeight:500}}>{h.id}</div>
                    </div>
                  </div>
                  <div style={{background:"#DCFCE7",borderRadius:20,padding:"3px 10px",fontSize:11,color:"#16A34A",fontWeight:700,display:"flex",alignItems:"center",gap:4}}>
                    <IcoCheck s={10} c="#16A34A"/> Berhasil
                  </div>
                </div>
                {/* Card Body */}
                <div style={{padding:"14px 16px"}}>
                  <div style={{fontSize:16,fontWeight:800,color:T.text,marginBottom:10}}>{h.name}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
                    <div style={{background:T.bg,borderRadius:10,padding:"8px 10px"}}>
                      <div style={{fontSize:10,color:T.muted,marginBottom:2}}>ID Akun</div>
                      <div style={{fontSize:12,fontWeight:600,color:T.text,wordBreak:"break-all"}}>{h.gameId}</div>
                    </div>
                    <div style={{background:T.bg,borderRadius:10,padding:"8px 10px"}}>
                      <div style={{fontSize:10,color:T.muted,marginBottom:2}}>Tanggal</div>
                      <div style={{fontSize:12,fontWeight:600,color:T.text}}>{h.date}</div>
                    </div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:"1.5px dashed rgba(0,0,0,0.08)",paddingTop:12}}>
                    <div>
                      <div style={{fontSize:10,color:T.muted}}>Total Dibayar</div>
                      <div style={{fontSize:20,fontWeight:800,color:gameColor(h.game)}}>{fmt(h.price)}</div>
                    </div>
                    <button onClick={()=>{navigator.clipboard?.writeText(h.id);}} style={{background:T.bg,border:"none",borderRadius:10,padding:"8px 12px",fontSize:11,fontWeight:600,color:T.muted,cursor:"pointer",fontFamily:"Poppins,sans-serif",display:"flex",alignItems:"center",gap:6}}>
                      <IcoCopy s={13} c={T.muted}/> Salin ID
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════ MODAL: SUCCESS ══════════ */
function SuccessModal({ trx, onClose }) {
  if (!trx) return null;
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(13,27,62,0.7)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:1000,backdropFilter:"blur(4px)"}}>
      <div style={{width:"100%",maxWidth:430,background:"white",borderRadius:"28px 28px 0 0",padding:"28px 24px 40px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}>
        {/* Success Icon */}
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{width:80,height:80,background:"linear-gradient(135deg,#10B981,#059669)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",boxShadow:"0 8px 24px rgba(16,185,129,0.4)",position:"relative"}}>
            <div style={{position:"absolute",inset:-8,borderRadius:"50%",border:"3px solid rgba(16,185,129,0.3)",animation:"successRing 1.5s ease-out infinite"}}/>
            <IcoCheck s={36} c="white"/>
          </div>
          <div style={{fontSize:22,fontWeight:800,color:T.text,marginBottom:4}}>Pembayaran Berhasil!</div>
          <div style={{fontSize:13,color:T.muted}}>Top-up sedang diproses, segera masuk ke akun</div>
        </div>
        {/* Receipt */}
        <div style={{background:T.bg,borderRadius:20,padding:"16px",marginBottom:20,border:"1.5px solid rgba(26,86,219,0.1)"}}>
          <div style={{textAlign:"center",marginBottom:14}}>
            <div style={{fontSize:11,color:T.muted,fontWeight:600,marginBottom:4}}>Total Pembayaran</div>
            <div style={{fontSize:28,fontWeight:800,color:T.primary}}>{fmt(trx.price)}</div>
          </div>
          {[
            {k:"Produk",v:trx.name},{k:"Game",v:trx.game},{k:"ID Akun",v:trx.gameId},{k:"No. Transaksi",v:trx.id},{k:"Waktu",v:trx.date}
          ].map((item,i,arr) => (
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",paddingBottom:i<arr.length-1?8:0,marginBottom:i<arr.length-1?8:0,borderBottom:i<arr.length-1?"1px solid rgba(0,0,0,0.06)":"none"}}>
              <span style={{fontSize:12,color:T.muted,flexShrink:0}}>{item.k}</span>
              <span style={{fontSize:12,fontWeight:600,color:T.text,textAlign:"right",wordBreak:"break-all",maxWidth:"60%"}}>{item.v}</span>
            </div>
          ))}
        </div>
        <button onClick={onClose} style={{width:"100%",padding:"16px",borderRadius:16,border:"none",background:`linear-gradient(135deg,${T.primaryD},${T.primary})`,color:"white",fontSize:16,fontWeight:800,fontFamily:"Poppins,sans-serif",cursor:"pointer",boxShadow:`0 6px 20px ${T.primary}40`}}>
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}

/* ══════════ MAIN APP ══════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [navStack, setNavStack] = useState([]);
  const [product, setProduct] = useState(null);
  const [game, setGame] = useState("roblox");
  const [gameId, setGameId] = useState("");
  const [gameId2, setGameId2] = useState("");
  const [history, setHistory] = useState([
    {id:"NST-SMPL01",name:"200 Robux",game:"Roblox",gameId:"PlayerOne123",price:33000,date:"25 Mei 2026, 10:30",status:"success"},
    {id:"NST-SMPL02",name:"355 Diamond",game:"Free Fire",gameId:"8847263892",price:49000,date:"24 Mei 2026, 15:22",status:"success"},
    {id:"NST-SMPL03",name:"Weekly Diamond Pass",game:"Mobile Legends",gameId:"123456789|1234",price:22000,date:"23 Mei 2026, 09:15",status:"success"},
  ]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [pendingTrx, setPendingTrx] = useState(null);

  useEffect(() => {
    // Inject font
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
    // Inject global styles
    const style = document.createElement("style");
    style.textContent = `
      * { font-family: 'Poppins', sans-serif !important; box-sizing: border-box; }
      ::-webkit-scrollbar { display: none; }
      @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
      @keyframes slideUp { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }
      @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
      @keyframes successRing { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(1.8);opacity:0} }
      @keyframes fadeIn { from{opacity:0} to{opacity:1} }
      .hover-scale { transition: transform 0.15s, box-shadow 0.15s; }
      .hover-scale:active { transform: scale(0.96) !important; }
      .scroll-x { overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none; }
      input::placeholder { color: #94A3B8 !important; }
    `;
    document.head.appendChild(style);
  }, []);

  const navigate = (pg, opts = {}) => {
    setNavStack(s => [...s, page]);
    if (opts.product !== undefined) setProduct(opts.product);
    if (opts.game !== undefined) setGame(opts.game);
    setPage(pg);
  };

  const goBack = () => {
    const stack = [...navStack];
    const last = stack.pop() || "home";
    setNavStack(stack);
    setPage(last);
  };

  const completePurchase = () => {
    const trx = {
      id: newId(),
      name: product?.name || "",
      game: game === "roblox" ? "Roblox" : game === "ff" ? "Free Fire" : "Mobile Legends",
      gameId: gameId + (gameId2 ? "|" + gameId2 : ""),
      price: product?.price || 0,
      date: nowStr(),
      status: "success",
    };
    setHistory(h => [trx, ...h]);
    setPendingTrx(trx);
    setShowSuccess(true);
    setGameId(""); setGameId2("");
  };

  const downloadHistory = () => {
    const gameColor = g => g==="Roblox"?"#E22134":g==="Free Fire"?"#EA580C":"#7C3AED";
    const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Riwayat Transaksi – ${STORE_NAME}</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Segoe UI',sans-serif; background:#EBF2FF; padding:20px; color:#0D1B3E; }
  .page { max-width:600px; margin:0 auto; }
  .header { background:linear-gradient(135deg,#003A9A,#1A56DB,#0097FB); color:white; padding:24px 28px; border-radius:20px; margin-bottom:20px; display:flex; align-items:center; gap:16px; }
  .logo-box { width:48px; height:48px; background:rgba(255,255,255,0.2); border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:22px; font-weight:900; }
  .header h1 { font-size:24px; font-weight:900; margin-bottom:2px; }
  .header p { font-size:12px; opacity:0.75; }
  .stats { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-bottom:20px; }
  .stat { background:white; border-radius:14px; padding:14px; text-align:center; box-shadow:0 2px 8px rgba(0,0,0,0.06); }
  .stat-v { font-size:20px; font-weight:800; color:#1A56DB; }
  .stat-l { font-size:11px; color:#64748B; margin-top:2px; }
  .card { background:white; border-radius:16px; margin-bottom:12px; overflow:hidden; box-shadow:0 2px 12px rgba(0,0,0,0.07); }
  .card-top { padding:12px 16px; display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid; }
  .game-name { font-size:13px; font-weight:700; }
  .trx-id { font-size:10px; color:#94A3B8; }
  .badge { background:#DCFCE7; color:#16A34A; font-size:10px; font-weight:700; padding:3px 10px; border-radius:20px; }
  .card-body { padding:14px 16px; }
  .product-name { font-size:16px; font-weight:800; color:#0D1B3E; margin-bottom:10px; }
  .info-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px; }
  .info-item { background:#EBF2FF; border-radius:10px; padding:8px 10px; }
  .info-label { font-size:10px; color:#64748B; margin-bottom:2px; }
  .info-value { font-size:12px; font-weight:600; color:#0D1B3E; }
  .card-footer { display:flex; justify-content:space-between; align-items:center; border-top:1.5px dashed rgba(0,0,0,0.08); padding-top:12px; }
  .total-label { font-size:11px; color:#64748B; }
  .total-value { font-size:22px; font-weight:900; }
  .watermark { text-align:center; margin-top:24px; padding:16px; font-size:12px; color:#94A3B8; background:white; border-radius:14px; }
  .watermark strong { color:#1A56DB; }
  @media print { body { background:white; } .page { max-width:100%; } }
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <div class="logo-box">N</div>
    <div>
      <h1>${STORE_NAME}</h1>
      <p>Riwayat Transaksi — Diunduh ${nowStr()}</p>
    </div>
  </div>
  <div class="stats">
    <div class="stat"><div class="stat-v">${history.length}</div><div class="stat-l">Total Transaksi</div></div>
    <div class="stat"><div class="stat-v">Rp ${history.reduce((a,h)=>a+h.price,0).toLocaleString("id-ID")}</div><div class="stat-l">Total Pengeluaran</div></div>
    <div class="stat"><div class="stat-v">100%</div><div class="stat-l">Berhasil</div></div>
  </div>
  ${history.map(h=>`
  <div class="card">
    <div class="card-top" style="background:${gameColor(h.game)}15;border-color:${gameColor(h.game)}30">
      <div>
        <div class="game-name" style="color:${gameColor(h.game)}">${h.game}</div>
        <div class="trx-id">${h.id}</div>
      </div>
      <span class="badge">Berhasil</span>
    </div>
    <div class="card-body">
      <div class="product-name">${h.name}</div>
      <div class="info-grid">
        <div class="info-item"><div class="info-label">ID Akun</div><div class="info-value">${h.gameId}</div></div>
        <div class="info-item"><div class="info-label">Tanggal & Waktu</div><div class="info-value">${h.date}</div></div>
      </div>
      <div class="card-footer">
        <div><div class="total-label">Total Dibayar</div><div class="total-value" style="color:${gameColor(h.game)}">Rp ${h.price.toLocaleString("id-ID")}</div></div>
      </div>
    </div>
  </div>`).join("")}
  <div class="watermark">
    <strong>${STORE_NAME}</strong> — Top-Up Gaming Terpercaya<br>
    Tanpa Pending • 24 Jam • Aman & Resmi
  </div>
</div>
</body>
</html>`;
    const blob = new Blob([html], { type:"text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `riwayat-${STORE_NAME.toLowerCase()}.html`;
    a.click(); URL.revokeObjectURL(url);
  };

  const commonProps = { navigate, goBack };

  const renderPage = () => {
    switch(page) {
      case "home": return <HomePage {...commonProps} history={history}/>;
      case "roblox": return <RobloxPage {...commonProps}/>;
      case "ff": return <FFPage {...commonProps}/>;
      case "ml": return <MLPage {...commonProps}/>;
      case "product": return <ProductPage {...commonProps} product={product} game={game} gameId={gameId} setGameId={setGameId} gameId2={gameId2} setGameId2={setGameId2}/>;
      case "payment": return <PaymentPage {...commonProps} product={product} gameId={gameId} gameId2={gameId2}/>;
      case "qris": return <QRISPage {...commonProps} product={product} onPay={completePurchase}/>;
      case "history": return <HistoryPage {...commonProps} history={history} onDownload={downloadHistory}/>;
      default: return <HomePage {...commonProps} history={history}/>;
    }
  };

  const showNav = ["home","roblox","ff","ml","history"].includes(page);

  return (
    <div style={{minHeight:"100vh",background:"#CBD8F0",display:"flex",justifyContent:"center",alignItems:"flex-start",padding:"0"}}>
      <div style={{width:"100%",maxWidth:430,minHeight:"100vh",background:T.bg,position:"relative",overflow:"hidden",boxShadow:"0 0 60px rgba(0,0,0,0.2)"}}>
        {renderPage()}
        {showNav && <BottomNav page={page} navigate={(pg)=>{ setNavStack([]); setPage(pg); }}/>}
        {showSuccess && <SuccessModal trx={pendingTrx} onClose={()=>{ setShowSuccess(false); setNavStack([]); setPage("home"); }}/>}
      </div>
    </div>
  );
}
