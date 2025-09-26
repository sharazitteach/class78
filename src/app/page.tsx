import Image from "next/image";

const Home = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-8">Welcome to My Site</h1>
      <Image
        className="rounded-xl hover:rotate-2 transition-transform duration-300 mx-auto"
        src="/shari.jpg"
        alt="Homepage image"
        width={400}
        height={300}
        priority
      />
      <p className="mt-8 text-lg">This is the home page.</p>
    </div>
  );
};

export default Home;
