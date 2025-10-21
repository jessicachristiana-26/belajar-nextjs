import Link from "next/link"

export default function HomePage() {
  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1 style={{ color: "pink" }}>Home Page</h1>
      <p>this is home</p>

      <table style={{ margin: "20px auto", borderCollapse: "collapse", border: "1px solid pink" }}>
        <tr>
          <td style={{ border: "1px solid pink", padding: "10px" }}>
            <Link href="/student/list" style={{ color: "deeppink", textDecoration: "none" }}>
              Daftar Mahasiswa

            </Link>

          </td>
        </tr>

        <tr>
          <td style={{ border: "1px solid pink", padding: "10px" }}>
            <Link href="/student/register" style={{ color: "deeppink", textDecoration: "none" }}>
              Tambah Mahasiswa
            </Link>

          </td>
        </tr>
        <tr>

          <td style={{ border: "1px solid pink", padding: "10px" }}>

            <Link href="/student/update" style={{ color: "deeppink", textDecoration: "none" }}>
              Update Mahasiswa
            </Link>
          </td>

        </tr>

        <tr>
          <td style={{ border: "1px solid pink", padding: "10px" }}>
            <Link href="/login" style={{ color: "gray", textDecoration: "none" }}>
            
              Logout
            </Link>
          </td>
        </tr>

      </table>
    </div>
  )
}
