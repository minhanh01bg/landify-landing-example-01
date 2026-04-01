import Example01Desktop from "./_sections/example01/Example01Desktop";
import Example01Tablet from "./_sections/example01/Example01Tablet";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <div className="hidden lg:block">
        <Example01Desktop />
      </div>
      <div className="block lg:hidden">
        <Example01Tablet />
      </div>
    </div>
  );
}
