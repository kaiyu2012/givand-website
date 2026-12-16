import { SERVICES, STEPS } from '../content'

const Work = () => (
  <>
    <section id="services" className="py-16 sm:py-24">
      <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-[4fr_8fr]">
        <div>
          <h2 className="section-title">What we do for you in China</h2>
          <p className="mt-4 text-slate">
            Use us for a whole project or for one product. We work for importers, wholesalers and contractors.
          </p>
        </div>
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <div key={service.title} className="border-t-2 border-ink pb-9 pt-4">
              <dt className="font-display text-xl font-semibold">{service.title}</dt>
              <dd className="mt-2 text-slate">{service.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="process" className="bg-brand-deep py-16 text-white sm:py-24">
      <div className="wrap">
        <h2 className="section-title">How an order works</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4 lg:block">
              <span className="font-display text-4xl font-semibold leading-none text-cargo-fittings" aria-hidden="true">
                {index + 1}
              </span>
              <div className="lg:mt-4">
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 text-white/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </>
)

export default Work
