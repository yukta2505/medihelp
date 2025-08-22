import { Navbar } from './Navbar';
import { SOSButton } from './SOSButton';

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <SOSButton />
    </div>
  );
}
