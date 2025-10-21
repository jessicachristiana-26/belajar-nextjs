import Link from "next/link"

export default function Page(){
return(

<div style={{textAlign:"center",marginTop:"100px"}}>

<h2 style={{color:"pink"}}>login</h2>

<input placeholder="username" style={{margin:"5px",padding:"5px",border:"1px solid pink",borderRadius:"4px",outline:"none",color:"black"

}}/>
<br/>
<input placeholder="password" style={{margin:"5px",padding:"5px",border:"1px solid pink",borderRadius:"4px",outline:"none",color:"black"}}/>
<br/>

<Link href="/home">

<button style={{background:"pink",border:"1px solid pink",borderRadius:"4px",padding:"5px 10px",cursor:"pointer",color:"black"}}>masuk</button>
</Link>
</div>
)
}
