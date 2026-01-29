import Image from "next/image";
import Logo from "@/public/icons/logo.png"
import Link from "next/link";
const Navbar = () => {
    return (
        <header>
            <nav>
                <Link href="/" className = {"logo"}>
                    <Image src={Logo} alt={"Logo"} width = {"25"} height = {"25"} />
                    <p>DevEvents</p>
                </Link>

                <ul>
                    <Link href={"/"}>Home</Link>
                    <Link href={"/"}>Events</Link>
                    <Link href={"/"}>Create Event</Link>
                </ul>
            </nav>
        </header>
    )
}
export default Navbar
