import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          <Image src="/icons/logo.png" alt="Logo" width={60} height={40} />
          <p>DevEvents</p>
        </Link>
        <ul>
          <Link href="/"> Home</Link>
          <Link href="/"> Events</Link>
          <Link href="/"> Add Events</Link>
          <Link href="/"> Home</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
