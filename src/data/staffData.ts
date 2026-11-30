// Bölim xodimlari (manba: "Bolim Xodimlari malumotlari.xlsx")
// Rasmlar: public/xodimlar/

export interface StaffMember {
  name: string;
  position: string;
  phone: string;
  tel: string;
  photo: string;
}

export const STAFF_WORK_HOURS = "Duşanba–Juma, 9:00 – 18:00";

export const RAHBARIYAT: StaffMember[] = [
  { name: "Jumaniyozov Shokir Rozmetovich", position: "Tuman ta'lim bo'limi boshlig'i", phone: "+998 97 792-22-33", tel: "+998977922233", photo: "1796041107157_photo_2026-11-30_17-17-51.jpg" },
  { name: "Bekbaltayev Şuhrat Karimberganovich", position: "Maktablar faoliyatini muvofiqlaştiriş şöba rahbari — boshliq oʻrinbosari", phone: "+998 93 749-56-00", tel: "+998937495600", photo: "r02.jpg" },
  { name: "Allakuliyev Mahmudjon Olimboyevich", position: "Ta’lim taşkilotlarida tarbiyaviy işlarni muvofiqlaştiriş şöba rahbari", phone: "+998 97 459-09-90", tel: "+998974590990", photo: "r03.jpg" },
  { name: "Yaqubov Farrux Egamberganovich", position: "Inson resurslari bilan işlaş böyiça boş mutaxassis", phone: "+998 93 469-69-60", tel: "+998934696960", photo: "r04.jpg" },
  { name: "Karimova Soxiba Narimboyevna", position: "Ijro intizomi va murojaatlar bilan işlaş böyiça boş mutaxassis", phone: "+998 99 452-88-84", tel: "+998994528884", photo: "r05.jpg" },
  { name: "Sherova Saboxat Polvannazarovna", position: "Maktabgaça ta’lim taşkilotlari faoliyatini muvofiqlaştiriş şöba rahbari", phone: "+998 99 527-89-18", tel: "+998995278918", photo: "r06.jpg" },
  { name: "Avezov Jasurbek Ravshanbekovich", position: "Raqamli ta’lim va sun’iy intellektni rivojlantiriş şöba rahbari", phone: "+998 97 791-23-45", tel: "+998977912345", photo: "r07.jpg" },
  { name: "Mamatov Umrbek Olikuliyevich", position: "Öquvçi, pedagog va ta’lim muassasasi faoliyatini baholaşni taşkil etiş şöba rahbari", phone: "+998 99 660-14-15", tel: "+998996601415", photo: "r08.jpg" },
  { name: "Gapparov Yashin Ulug‘bekovich", position: "Maxsus ta’mirlaş-ekspluatatsiya xizmati bosh mutaxasissi", phone: "+998 97 526-43-40", tel: "+998975264340", photo: "r09.jpg" },
  { name: "Otaniyozov Bekzodbek Otaboy O‘g‘li", position: "Bosh xisobchi", phone: "+998 99 193-19-00", tel: "+998991931900", photo: "r10.jpg" },
];

export const MUTAXASSISLAR: StaffMember[] = [
  { name: "Matyoqubova Muqaddas Farhadovna", position: "Maktablar faoliyatini muvofiqlaştiriş şöbasi Bosh mutaxassisi", phone: "+998 87 293-52-27", tel: "+998872935227", photo: "m01.jpg" },
  { name: "Raximov Diyorbek Ixtiyor O‘g‘li", position: "Oʻquvchilar bilimini baholash, tahlil qilish va pedagoglarni kasbiy rivojlantirishni muvofiqlashtirish shoʻbasi Yetakchi mutaxassis", phone: "88-49-01-21", tel: "", photo: "m02.jpg" },
  { name: "Matyaqubova Raviya Baltayevna", position: "Darsliklar böyiça boş mutaxassis", phone: "+998 99 564-02-23", tel: "+998995640223", photo: "m03.jpg" },
  { name: "Bobojonov Sarvarbek Bekbergan O‘g‘li", position: "Bolalarni ijtimoiy-psixologik qöllab-quvvatlaş va inklyuziv ta’lim böyiça boş mutaxassis (psixolog)", phone: "+998 93 741-96-66", tel: "+998937419666", photo: "m04.jpg" },
  { name: "Rustamov Adhambek Bahrom O‘g‘li", position: "Ta’lim muassasalarida soğlom ovqatlanişni taşkil etiş va tibbiy xizmat körsatişni muvofiqlaştiriş böyiça boş mutaxassis", phone: "+998 95 701-78-77", tel: "+998957017877", photo: "m05.jpg" },
  { name: "Jumanazarov Azizbek Qadamboy O‘g‘li", position: "Maktabgaça ta’lim taşkilotlari faoliyatini muvofiqlaştiriş şöbasi Yetakchi mutaxassis", phone: "+998 99 108-44-23", tel: "+998991084423", photo: "m06.jpg" },
  { name: "Babajanov Anvar Sultanbayevich", position: "Davlat-xususiy şeriklik asosidagi ta’lim taşkilotlari faoliyatini muvofiqlaştiriş böyiça boş mutaxassis", phone: "+998 93 746-88-70", tel: "+998937468870", photo: "m07.jpg" },
  { name: "Raximov Valijon Qadamboyevich", position: "Ta’lim taşkilotlarida tarbiyaviy işlarni muvofiqlaştiriş şöbasi Yetakchi mutaxassis", phone: "+998 99 350-85-85", tel: "+998993508585", photo: "m08.jpg" },
  { name: "Masharipov Bekzod Ozodbayevich", position: "Öquvçi, pedagog va ta’lim muassasasi faoliyatini baholaşni taşkil etiş şöba Yetakchi mutaxassis", phone: "7-456-3-92", tel: "", photo: "m09.jpg" },
  { name: "Bekbaltayeva Firuza Karimberganovna", position: "Öquvçi, pedagog va ta’lim muassasasi faoliyatini baholaşni taşkil etiş şöba Yetakchi mutaxassis", phone: "+998 88 009-85-00", tel: "+998880098500", photo: "m10.jpg" },
  { name: "Sattarov Nodirbek Sobirjon O‘g‘li", position: "Raqamli ta’lim va sun’iy intellektni rivojlantiriş şöba Yetakchi mutaxassis", phone: "994-237-24-23", tel: "", photo: "m11.jpg" },
  { name: "Erjanov Jamoliddin Egamberganovich", position: "Maxsus ta’mirlaş-ekspluatatsiya xizmati mutaxasissi", phone: "+998 97 123-45-67", tel: "+998971234567", photo: "m12.jpg" },
];
