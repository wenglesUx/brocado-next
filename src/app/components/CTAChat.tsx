
import Image from 'next/image';

export default function CTAChat() {
  return (
    <section id="section-cta-chat" className="cta-chat-section ">
      <div className="container cta-chat-container">
        <div className="chat-bubbles-wrapper my-5">
          <div className="chat-bubble bubble-1">
            <p>Chega de explorar quem entrega</p>
          </div>
          <div className="chat-bubble bubble-2">
            <p>Chega de dificultar quem vende</p>
          </div>
          <div className="chat-bubble bubble-3">
            <p>Comece hoje um novo ciclo com a Brocado</p>
          </div>
        </div>
        <div className="cta-image-wrapper overflow-hidden h-full relative w-full py-5">
          <Image src="/images/689_138.svg" alt="Waving chef illustration" className='absolute' width={500} height={500} /> {/* Adjust width/height as needed */}
        </div>
      </div>
    </section>
  );
}

