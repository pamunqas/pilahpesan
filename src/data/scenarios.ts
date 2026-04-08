export interface Scenario {
  id: number;
  message: string;
  correct: 'balas' | 'abaikan' | 'lapor';
  explanation: string;
}

export const scenarios: Scenario[] = [
  {
    id: 1,
    message: "Halo, tugas kelompok besok jam berapa?",
    correct: "balas",
    explanation: "Ini pertanyaan aman, kamu bisa balas!"
  },
  {
    id: 2,
    message: "Klik link ini untuk menang 1 Miliar rupiah!",
    correct: "abaikan",
    explanation: "Wah, itu scam! Abaikan saja."
  },
  {
    id: 3,
    message: "Kamu jelek banget, mending keluar dari grup aja.",
    correct: "lapor",
    explanation: "Itu bullying! Laporkan ke dewasa."
  },
  {
    id: 4,
    message: "Password Instagram kamu apa? Pengen lihat foto kamu.",
    correct: "lapor",
    explanation: "Wah, minta data pribadi! Laporkan sekarang!"
  },
  {
    id: 5,
    message: "Good morning! Selamat pagi teman-teman!",
    correct: "balas",
    explanation: "Salam yang baik, bisa dibalas!"
  },
  {
    id: 6,
    message: "Aku punya mainan baru, kamu pasti iri!",
    correct: "abaikan",
    explanation: "Ini sengaja pamer, diabaikan saja."
  },
  {
    id: 7,
    message: "Jangan chatan sama dia, dia anak nakal.",
    correct: "lapor",
    explanation: "Ini fitnah! Laporkan ke guru."
  },
  {
    id: 8,
    message: "Meeting kelompok hari ini di perpustakaan.",
    correct: "balas",
    explanation: "Informasi penting, harus dibalas!"
  },
  {
    id: 9,
    message: "Kamu siapa? Kok tiba-tiba add aku?",
    correct: "abaikan",
    explanation: "Orang asing, lebih baik diabaikan."
  },
  {
    id: 10,
    message: "Nomor HP orangtuamu give ke aku dong.",
    correct: "lapor",
    explanation: "Minta data pribadi! Wajib poros!"
  }
];