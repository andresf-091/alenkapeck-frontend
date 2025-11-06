'use client';
import { useRouter } from 'next/navigation';

export default function Menu() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-evenly text-4xl">
      <button className="cursor-pointer" onClick={() => router.push('/')}>About</button>
      <button className="cursor-pointer" onClick={() => router.push('/')}>Projects</button>
      <button className="cursor-pointer" onClick={() => router.push('/')}>Contact</button>
      <button className="cursor-pointer" onClick={() => router.push('/')}>Blog</button>
      <button className="cursor-pointer" onClick={() => router.push('/')}>Chat</button>
    </div>
  );
}