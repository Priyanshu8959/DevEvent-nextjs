 import Link from "next/link"
import Image from "next/image"
 
const Navbar = () => {
  return (
     <header>
      <nav>
        <Link href="/" className="logo">
        <Image src="/icons/logo.png" alt="logo" width={24} height={24}></Image>
        <p>DevEvents</p>
        </Link>
        <ul href="/">Home</ul>
         <ul href="/">Events</ul>
          <ul href="/">Create Event</ul>
            
      </nav>
     </header>

  )
}

export default Navbar
