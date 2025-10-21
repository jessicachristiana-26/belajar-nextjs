"use client"
import Link from "next/link"

export default function UpdateStudent({ searchParams }: { searchParams: { id?: string } }) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: "pink" }}>Update Mahasiswa ID: {searchParams.id}</h2>
      <input placeholder="Nama Baru" style={inputStyle} />
      <br />
      <input placeholder="Umur Baru" style={inputStyle} />
      <br />
      <input placeholder="Jurusan Baru" style={inputStyle} />
      <br />
      <Link href="/student/list">
        <button style={buttonStyle}>Update</button>
      </Link>
    </div>
  )
}

const inputStyle = {margin: "5px",padding: "5px",border: "1px solid pink",borderRadius: "4px",outline: "none",
}

const buttonStyle = {background: "pink",border: "1px solid pink",borderRadius: "4px",padding: "5px 10px", cursor: "pointer",
}
