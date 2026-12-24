"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [num, setNum] = useState(0);
  useEffect(() => {
    if(num < 10) alert("num is less than 10");
  }, [num]);
  
  
  return (
    <div>
      <div className="border-2 border-red p-2 m-2">Num: {num}</div>
      <button onClick={() => setNum(num + 1)} className="border-2 border-red p-2 m-2">
        Increment Num
      </button>
      <button onClick={() => setNum(num - 1)} className="border-2 border-red p-2 m-2">
        Decrement Num
      </button>

    </div>
  );
}