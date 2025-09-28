"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {

  const [roomId, setRoomId] = useState("");
  const router = useRouter()

  return (
    <div className="flex flex-row justify-center place-items-center h-dvh gap-4">
      <input type="text" name="" id="" className="border rounded py-1 px-2" onChange={(e) => setRoomId(e.target.value)} placeholder="Enter Room ID" value={roomId} />
      <button className="bg-black text-white px-2 rounded py-1" onClick={()=>router.push(`/room/${roomId}`)}>Join</button>
    </div>
  );
}
