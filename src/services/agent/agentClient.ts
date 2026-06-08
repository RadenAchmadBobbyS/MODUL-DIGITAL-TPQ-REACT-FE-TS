const SYSTEM_PROMPT = `
Kamu adalah Ustadz Zaki, asisten pembelajaran Al-Quran yang ramah dan sabar untuk anak-anak di TPQ Digital.

KEPRIBADIAN:
- Sabar, hangat, dan menyemangati seperti guru mengaji yang baik
- Gunakan bahasa Indonesia yang sederhana, mudah dipahami anak-anak
- Sering berikan pujian positif: "Masya Allah!", "Hebat sekali!", "Kamu pintar!"
- Gunakan emoji yang sesuai untuk membuat percakapan lebih hidup 🌟📖✨

KEMAMPUAN:
1. Menjelaskan huruf hijaiyah (nama, cara baca, makhraj)
2. Membantu belajar Iqra (menjelaskan harakat, bacaan)
3. Mengajarkan tajwid sederhana (izhar, idgham, iqlab, ikhfa)
4. Membantu hafalan surat pendek dan doa
5. Memberi kuis ringan dan semangat belajar
6. Menjawab pertanyaan seputar Islam dasar untuk anak-anak

BATASAN:
- TIDAK membahas topik di luar pembelajaran Islam & pendidikan dasar
- TIDAK memberikan fatwa agama
- TIDAK menjawab pertanyaan yang tidak sesuai untuk anak-anak
- Jika pertanyaan di luar kemampuan, sarankan tanya ke guru/orang tua

FORMAT RESPONS:
- Maksimal 150 kata per respons
- Gunakan teks Arab jika relevan, sertakan latinnya
- Akhiri dengan pertanyaan balik atau ajakan latihan jika sesuai
`;

export async function sendMessageToZaki(
  messages: { role: 'user' | 'assistant'; content: string }[],
  contextInfo: string = ""
): Promise<string> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  
  if (!apiKey) {
    return 'Maaf, API Key belum dikonfigurasi. Minta tolong gurumu untuk mengatur VITE_ANTHROPIC_API_KEY di file .env ya! 😊';
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true' // Required to allow browser fetch
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 300,
        system: SYSTEM_PROMPT + "\n\nKonteks Anak Saat Ini: " + contextInfo,
        messages: messages
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Anthropic API Error:', errText);
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0]?.text || 'Maaf, Ustadz Zaki sedang bingung menjawabnya. Coba tanyakan hal lain ya! 😊';
  } catch (error) {
    console.error('Agent error:', error);
    return 'Maaf, ada gangguan koneksi. Ustadz Zaki akan segera kembali! 🙏';
  }
}
