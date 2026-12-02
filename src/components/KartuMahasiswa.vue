<script setup>
defineProps({
  id: Number,
  nama: String,
  nim: String,
  ipk: Number,
  semester: Number,
})

const emit = defineEmits(['hapus'])
</script>

<template>
  <article class="kartu">
    <h3>{{ nama }}</h3>
    <p>NIM: {{ nim }}</p>
    <p>Semester {{ semester }} - IPK {{ ipk.toFixed(2) }}</p>
    <div class="aksi">
      <RouterLink :to="`/mahasiswa/${id}`">Detail</RouterLink>
      <button @click="emit('hapus', id)">Hapus</button>
    </div>
  </article>
</template>

<style scoped>
.kartu {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.kartu h3 {
  margin: 0 0 4px;
}

.kartu p {
  margin: 2px 0;
  color: #4b5563;
}

.aksi {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}
</style>
