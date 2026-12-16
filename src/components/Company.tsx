import { COMPANY, QUESTIONS } from '../content'

const Company = () => (
  <section id="about" className="border-t border-line py-16 sm:py-24">
    <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-2">
      <div>
        <h2 className="section-title">Based in Ningbo since 2014</h2>
        <div className="mt-5 max-w-[60ch] space-y-4 text-slate">
          <p>
            {COMPANY} is a trading company in Ningbo, Zhejiang. We buy building materials in China for customers
            overseas and look after each order from the factory to the ship.
          </p>
          <p>
            Ningbo is one of China’s main container ports, and many building material factories are in the same
            province. Goods can be collected and loaded close to where they are made.
          </p>
        </div>
      </div>
      <div>
        <h2 className="section-title">Common questions</h2>
        <div className="mt-5 space-y-6">
          {QUESTIONS.map((item) => (
            <div key={item.question}>
              <h3 className="text-xl">{item.question}</h3>
              <p className="mt-1.5 max-w-[60ch] text-slate">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Company
