import Link from "next/link";

export default function Page() {
  return (
    <div>

    <a href="/example/image" className= "border-2 border-black p-2 m-2">Go to Image</a>
    <Link href="/example/help" className= "border-2 border-black p-2 m-2">Go to Help</Link>
    </div>
  );
}