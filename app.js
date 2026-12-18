// app.js: ilanları veri.js modülünden alır, süzer ve localStorage listesini yönetir.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const LISTE_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem"
};

let ilanlar = [];
let basvuracaklarim = listeOku();

function listeOku() {
  try {
    const ham = localStorage.getItem(LISTE_ANAHTARI);
    if (!ham) return [];
    const veri = JSON.parse(ham);
    return Array.isArray(veri) ? veri.map(Number).filter(Number.isFinite) : [];
  } catch (hata) {
    console.warn("Kayıtlı liste okunamadı, sıfırlandı:", hata.message);
    return [];
  }
}

function listeKaydet() {
  localStorage.setItem(LISTE_ANAHTARI, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent =
    `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const listede = basvuracaklarim.includes(ilan.id);
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", String(listede));

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function filtreleVeCiz() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr-TR");

  const suzulmus = ilanlar.filter((ilan) => {
    const alanUyuyor = seciliAlan === "" || ilan.alan === seciliAlan;
    const pozisyon = ilan.pozisyon.toLocaleLowerCase("tr-TR");
    const firma = ilan.firma.toLocaleLowerCase("tr-TR");
    const aramaUyuyor =
      aranan === "" || pozisyon.includes(aranan) || firma.includes(aranan);
    return alanUyuyor && aramaUyuyor;
  });

  ciz(suzulmus);
}

$("#alan").addEventListener("change", filtreleVeCiz);
$("#arama").addEventListener("input", filtreleVeCiz);

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const kartEl = dugme.closest(".kart");
  if (!kartEl) return;

  const id = Number(kartEl.dataset.id);
  const sira = basvuracaklarim.indexOf(id);

  if (sira === -1) {
    basvuracaklarim.push(id);
    dugme.textContent = "Listemden çıkar";
    dugme.setAttribute("aria-pressed", "true");
  } else {
    basvuracaklarim.splice(sira, 1);
    dugme.textContent = "Listeme ekle";
    dugme.setAttribute("aria-pressed", "false");
  }

  listeKaydet();
  sayaciGuncelle();
});

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    filtreleVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();