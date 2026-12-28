import { lampsArt } from "@/shared/art/buildings";
import Art from "@/shared/components/Art";
import "@/shared/styles/site.css";
import "./Preloader.css";

/** Shown while the app starts. The windows of the hotel light up in turn. */
const Preloader = () => (
    <main className="sh sh-loading">
        <Art markup={lampsArt} viewBox="0 -16 300 316" />
        <div role="status">
            <h1>Opening the doors...</h1>
            <p className="sh-lead">
                Our server naps when it&apos;s quiet, so the first visit can take a
                moment.
            </p>
        </div>
    </main>
);

export default Preloader;
