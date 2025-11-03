import Quize from "./home/quize";

import { Vazirmatn } from 'next/font/google'
const vazirmatn = Vazirmatn({
  subsets: ['latin'],
  weight:['600']
})

export default function Home() {
  return (
    <div className={vazirmatn.className}>
      <div className="py-10 flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl">Quize Hossein Kermani</h1>
      <Quize/>   
    </div>
    </div>
   
  );
}
