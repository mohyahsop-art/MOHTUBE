import Sidebar from "./Sidebar";
import Header from "./Header";
import Vodios from "./Vodios";
import CategoryBar from "./CategoryBar";


export default function Home() {
  return (
    <div className="flex bg-black text-white font-sans min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 sm:items-start">
        <Header />
        <CategoryBar />
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Vodios />
          <Vodios />
          <Vodios />
          <Vodios />
          <Vodios />
          <Vodios />
        </div>
      </main>
    </div>
  );
}
