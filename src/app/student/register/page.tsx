"use client"
import Link from "next/link"

export default function RegisterStudent() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: "pink" }}>Tambah Mahasiswa</h2>
      <input placeholder="Nama" style={inputStyle} />
      <br />
      <input placeholder="Umur" style={inputStyle} />
      <br />
      <input placeholder="Jurusan" style={inputStyle} />
      <br />
      <Link href="/student/list">
        <button style={buttonStyle}>Simpan</button>
      </Link>
    </div>
  )
}

const inputStyle = {margin: "5px",padding: "5px",border: "1px solid pink",borderRadius: "4px",outline: "none",
}

const buttonStyle = {background: "pink",  border: "1px solid pink",borderRadius: "4px", padding: "5px 10px",cursor: "pointer",
}
