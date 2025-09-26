import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-black text-orange p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">My Site</div>
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="hover:text-white">Home</Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-white">About</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;