import Link from "next/link";

export default function Header() {
    return (
        <header>
            {/* Top info bar */}
            <div className="topbar">
                <div className="brand">
                    <img src="/logo.png" alt="Alfamar logo" height={40} />
                    <span className="company">Alfamar Travel USA</span>
                </div>

                <div className="contact">
                    <a href="tel:+14358814321">(435) 881-4321</a>
                    <a href="mailto:alfamarusa@gmail.com">alfamarUSA@gmail.com</a>
                </div>
            </div>


        </header>
    )
}