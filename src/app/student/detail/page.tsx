import Link from "next/link"

const data = [
  { id: 1, name: "Jessica", age: 20, major: "IT" },
  { id: 2, name: "Helen", age: 22, major: "VCD" },
  { id: 3, name: "Lina", age: 21, major: "VCD" },
]

export default function StudentDetail({ searchParams }: { searchParams: { id?: string } }) {
  const student = data.find((s) => s.id === Number(searchParams.id)) || data[0]

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: "pink" }}>Detail Mahasiswa</h2>
      <div
        style={{display: "inline-block", border: "2px solid pink",borderRadius: "10px",padding: "20px",
          marginTop: "10px",
          background: "#fff5f8",
          textAlign: "left",
        }}
      >
        <p>Nama: {student.name}</p>
        <p>Umur: {student.age}</p>
        <p>Jurusan: {student.major}</p>
      </div>
      <br />
      <Link href="/student/list" style={{ color: "gray", textDecoration: "none" }}>
        Kembali
      </Link>
    </div>
  )
}
