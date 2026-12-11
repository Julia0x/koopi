import { ArrowRight, Banknote, Check, Instagram, Link2, PackageCheck, Store } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { KoopiBrand } from './koopi-header'

export function KoopiFeatures() {
  return (
    <section className="koopi-container koopi-section" id="features" aria-labelledby="features-heading">
      <div className="koopi-section-heading">
        <p className="koopi-kicker">THE KOOPI TOOLKIT</p>
        <h2 id="features-heading">Less admin. <span>More selling.</span></h2>
        <p>A proper shop for your customers. One place to keep track of it all.</p>
      </div>
      <div className="koopi-feature-grid">
        <article className="koopi-feature koopi-feature--link">
          <span className="koopi-feature-icon"><Link2 size={22} aria-hidden="true" /></span>
          <h3>One link does the work.</h3>
          <p>Give your products a shop of their own. Share the link in your Instagram bio, on Facebook, or in a message.</p>
          <div className="koopi-feature-visual koopi-link-visual" aria-hidden="true">
            <span className="koopi-mini-brand"><Instagram size={22} /></span>
            <span><strong>Link in bio</strong><small>island-studio.koopi.lk</small></span>
            <span className="koopi-mini-check"><Check size={16} /></span>
          </div>
        </article>
        <article className="koopi-feature">
          <span className="koopi-feature-icon"><Banknote size={22} aria-hidden="true" /></span>
          <h3>Checkout, the local way.</h3>
          <p>Show prices in rupees and give shoppers a familiar way to order: cash on delivery.</p>
          <div className="koopi-feature-visual koopi-payment-visual" aria-hidden="true">
            <span>Order total<strong>LKR 2,750</strong></span>
            <span><span className="koopi-radio-mark" /> Cash on delivery</span>
          </div>
        </article>
        <article className="koopi-feature">
          <span className="koopi-feature-icon"><PackageCheck size={22} aria-hidden="true" /></span>
          <h3>Never lose an order in DMs.</h3>
          <p>See what came in, what needs packing, and what’s ready to go without scrolling through old chats.</p>
          <div className="koopi-feature-visual koopi-orders-visual" aria-hidden="true">
            <span><strong>Order #1042</strong><small>Moss glaze mug</small></span>
            <span className="koopi-status"><span /> To pack</span>
          </div>
        </article>
      </div>
    </section>
  )
}

const steps = [
  { title: 'Add your products', description: 'Upload a few photos, write a short description, and set your prices in LKR.', icon: Store },
  { title: 'Share your store link', description: 'Put it in your Instagram bio, pin it on Facebook, or send it straight to a customer.', icon: Link2 },
  { title: 'Pack and send', description: 'See new orders in one place so you know what to pack and where it’s going.', icon: PackageCheck },
]

const questions = [
  { question: 'Who is Koopi for?', answer: 'Koopi is designed for small businesses in Sri Lanka: makers, home businesses, and sellers who already find customers on Instagram or Facebook.' },
  { question: 'Do I need to stop selling on social media?', answer: 'No. Keep posting and talking to customers where they already follow you. Your Koopi store gives them a separate link to browse your catalog and place an order.' },
  { question: 'Do I need to know how to code?', answer: 'No. The idea is to start with your product photos, descriptions, and prices, then share your storefront link.' },
  { question: 'Can I open a real store or take payments yet?', answer: 'This site is a product preview. You can try a sample storefront and cash-on-delivery checkout, but it won’t create a store, charge you, or send a real order.' },
]

export function KoopiGuide() {
  return (
    <>
      <section className="koopi-container koopi-section" id="how-it-works" aria-labelledby="guide-heading">
        <div className="koopi-section-heading">
          <p className="koopi-kicker">HOW IT WORKS</p>
          <h2 id="guide-heading">From first product <span>to first order.</span></h2>
        </div>
        <ol className="koopi-steps">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <li key={title}>
              <div className="koopi-step-top"><Icon size={25} aria-hidden="true" /><span className="font-mono">0{index + 1}</span></div>
              <h3>{title}</h3><p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="koopi-container koopi-faq" id="faq" aria-labelledby="faq-heading">
        <div className="koopi-section-heading">
          <p className="koopi-kicker">GOOD TO KNOW</p>
          <h2 id="faq-heading">A few quick <span>answers.</span></h2>
        </div>
        <Accordion type="single" collapsible className="koopi-accordion">
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  )
}

export function KoopiFooter() {
  return (
    <>
      <section className="koopi-container koopi-final" aria-labelledby="final-heading">
        <div>
          <p className="koopi-kicker">GIVE YOUR BUSINESS A HOME</p>
          <h2 id="final-heading">Your next order<br />could start with a link.</h2>
          <a className="koopi-button koopi-button--primary" href="#demo">Try the Koopi demo <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </section>
      <footer className="koopi-container koopi-footer">
        <KoopiBrand />
        <p>Made for small businesses in Sri Lanka.</p>
        <nav aria-label="Footer navigation"><a href="#features">Features</a><a href="#faq">FAQ</a></nav>
      </footer>
    </>
  )
}
