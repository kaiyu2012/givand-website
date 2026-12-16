import { FINISHES } from '../content'

const Panels = () => (
  <section id="products" className="py-16 sm:py-24">
    <div className="wrap">
      <div className="grid items-end gap-x-12 gap-y-4 lg:grid-cols-[7fr_5fr]">
        <div>
          <h2 className="section-title">PVC ceiling and wall panels</h2>
          <p className="mt-4 max-w-[62ch] text-slate">
            Our affiliated company, Indeer Industrial and Trading Co., Limited, supplies PVC ceiling panels, wall
            panels, shower panels and doors made in Zhejiang. They can travel in the same container as the rest of your
            order.
          </p>
        </div>
        <p className="lg:text-right">
          <a href="https://indeer.org/products" className="text-link">
            See the full range on indeer.org
          </a>
        </p>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
        {FINISHES.map((finish) => (
          <li key={finish.file}>
            <img
              src={`/finishes/${finish.file}.webp`}
              alt={`${finish.name} PVC panel finish`}
              width={480}
              height={360}
              loading="lazy"
              className="aspect-[4/5] w-full border border-line object-cover"
            />
            <p className="mt-2 text-base">{finish.name}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Panels
