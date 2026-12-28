import { bookingSteps } from "@/features/home/data/bookingSteps";
import Art from "@/shared/components/Art";
import PopHeading from "@/shared/components/PopHeading";

const HowItWorks = () => (
    <section id="how" className="sh-band sh-scallop sh-how">
        <div className="sh-in">
            <div className="sh-head">
                <PopHeading>From search to room key</PopHeading>
            </div>
            <div className="sh-steps">
                {bookingSteps.map(({ title, text, color, art }, index) => (
                    <article
                        key={title}
                        style={{ background: color, "--i": index }}
                        data-step
                    >
                        <div>
                            <h3>{title}</h3>
                            <p className="sh-lead">{text}</p>
                        </div>
                        <Art markup={art} viewBox="0 0 290 260" />
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default HowItWorks;
