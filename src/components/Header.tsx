import { Link } from '@tanstack/react-router';

export const Header = () => {
  return (
    <header className="min-h-16 flex items-center shadow fixed inset-x-0 bg-background z-40">
      <div className="container flex justify-between items-center">
        <nav className="flex gap-3">
          <Link to="/" className="text-lg text-amber-400 hover:underline">
            Home
          </Link>
           <Link to="/posts" className="text-lg text-amber-400 hover:underline">
            Posts
          </Link>
        </nav>
      </div>
    </header>
  );
};
