
"use client";

import { useRouter } from "next/navigation";

export default function Page() {
  console.log("client action page");
  const router = useRouter();
  const handleClick = () => {
    router.push("/example/image");
  };
  return (
    <div>
      <button onClick={handleClick} className="border-2 border-black p-2 m-2">
        Go to Image
      </button>
    </div>
  );
}
