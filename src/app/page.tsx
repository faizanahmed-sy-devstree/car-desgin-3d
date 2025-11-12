import Configurator from '@/components/configurator';
import Footer from '@/components/footer';
import Header from '@/components/header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen h-screen">
      <Header />
      <Configurator />
      <Footer />
    </div>
  );
}
