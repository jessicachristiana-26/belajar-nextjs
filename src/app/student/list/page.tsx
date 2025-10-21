import Link from "next/link"

const students = [
  { id: 1, name: "Jessica", age: 20, major: "IT" },
  { id: 2, name: "Helen", age: 22, major: "VCD" },
  { id: 3, name: "Lina", age: 21, major: "VCD" },
]

export default function StudentList() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: "pink" }}>Daftar Mahasiswa</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((s) => (
          <li key={s.id} style={{ margin: "10px" }}>
            <Link href={`/student/detail?id=${s.id}`} style={{ color: "hotpink" }}>
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/home">Kembali ke Home</Link>
    </div>
  )
}
