import { ref } from 'vue'
import { matakuliahAwal } from './data/matakuliah.js'

// Daftar mahasiswa sudah diambil dari API (lihat views/DaftarView.vue).
// Matakuliah masih data tiruan seperti di Materi 11.
export const matakuliah = ref([...matakuliahAwal])

export function tambahMatakuliah(data) {
  matakuliah.value.push({ id: Date.now(), ...data })
}
