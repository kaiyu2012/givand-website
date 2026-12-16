import { CARGO, COMPANY } from '../content'
import ContainerDiagram from './ContainerDiagram'

const Hero = () => (
  <section id="home" className="overflow-hidden bg-mist pb-14 pt-12 sm:pt-16">
    <div className="wrap">
      <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[7fr_5fr]">
        <h1 className="text-[2.5rem] sm:text-6xl">
          Buy from several Chinese factories. Receive one container.
        </h1>
        <div>
          <p className="text-lg text-slate">
            {COMPANY} finds building material suppliers, checks the goods and loads them together. You deal with one
            contact and receive one shipment.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#contact" className="btn">
              Request a quote
            </a>
            <a href="#process" className="text-link">
              How an order works
            </a>
          </div>
        </div>
      </div>

      <figure className="mt-12">
        <div className="-mx-5 flex justify-end overflow-hidden px-5 sm:mx-0 sm:px-0">
          <ContainerDiagram />
        </div>
        <figcaption className="mt-4">
          <p className="font-semibold">Example load: goods from five suppliers in one 40 ft container</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-8">
            {CARGO.map((item) => (
              <li key={item.name} className="flex items-center gap-2.5 text-base leading-snug text-slate">
                <span className={`h-3.5 w-3.5 shrink-0 ${item.color}`} aria-hidden="true" />
                {item.name}
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </div>
  </section>
)

export default Hero
