import Infocard from "../components/Infocard";


export default function Hero () {
  return (
    <div className="grid px-4 text-white">
      <div className="text-center">
         <h1 className="text-5xl font-bold">Welcome to My Portfolio</h1>
          <p className="mt-4 text-lg">Discover my projects and skills</p>
      </div>
      <div className="max-w-md w-full text-center justify-self-center mt-20 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 shadow-lg">
        <Infocard/>
      </div>
    </div>
  )
}