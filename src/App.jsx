import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const calonPeserta = [
{ nama: 'Tariq', nilaiUjian: 85 },
{ nama: 'Ziyad', nilaiUjian: 60 },
{ nama: 'Aisyah', nilaiUjian: 92 },
{ nama: 'Fulan', nilaiUjian: 70 },
{ nama: 'Khadijah', nilaiUjian: 88 }
];

  // tugas1
  const pesertaLolos = calonPeserta.filter((pessrta) => pessrta.nilaiUjian >= 80 );
  console.log(pesertaLolos);

  // tugas2
  const daftarNamaLolos = pesertaLolos.map((peserta) => peserta.nama);
  console.log(daftarNamaLolos);

  // tugas3
  console.log("`Daftar Peserta Lolos:", daftarNamaLolos); 


  return (
    <>
    </>
  )
}

export default App
