import { techIcons } from "../data/techIcons"

export default function Footer () {
  return (
    <div>
      <div className="grid grid-cols-6 gap-6 mt-10 place-items-center">
        {techIcons.map(({name, Icon}) => (
          <div key={name} className="text-white/70 hover:text-white hover:scale-110 transition text-4xl">
            <Icon title={name} />
          </div>
        ))}
      </div>
      <div>
        <footer className="text-white text-center py-4">© 2024 My Portfolio</footer>
      </div>      
    </div>
  )
}