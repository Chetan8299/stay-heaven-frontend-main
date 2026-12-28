import CityMarquee from "@/features/home/components/CityMarquee";
import CityPicker from "@/features/home/components/CityPicker";
import Concierge from "@/features/home/components/Concierge";
import Hero from "@/features/home/components/Hero";
import HomeFooter from "@/features/home/components/HomeFooter";
import HomeHeader from "@/features/home/components/HomeHeader";
import HostEarnings from "@/features/home/components/HostEarnings";
import HowItWorks from "@/features/home/components/HowItWorks";
import RoomSwitches from "@/features/home/components/RoomSwitches";
import SplitBill from "@/features/home/components/SplitBill";
import Stays from "@/features/home/components/Stays";
import useHome from "@/features/home/hooks/useHome";
import useHomeMotion from "@/features/home/hooks/useHomeMotion";
import "./Home.css";

const Home = () => {
    const home = useHome();
    const { rootRef, heroRef, scrollTo, holdScroll } = useHomeMotion();

    return (
        <div className="sh" ref={rootRef}>
            <HomeHeader scrollTo={scrollTo} holdScroll={holdScroll} />
            <Hero
                heroRef={heroRef}
                searchTerm={home.searchTerm}
                setSearchTerm={home.setSearchTerm}
                onSearch={home.search}
                scrollTo={scrollTo}
            />
            <RoomSwitches
                wanted={home.wanted}
                toggleFacility={home.toggleFacility}
                matchText={home.matchText}
                scrollTo={scrollTo}
            />
            <CityPicker hotels={home.hotels} onSearch={home.search} />
            <CityMarquee />
            <Stays {...home.staysProps} />
            <Concierge
                example={home.exampleStay}
                isLoggedIn={home.isLoggedIn}
                askConcierge={home.askConcierge}
            />
            <HowItWorks />
            <SplitBill />
            <HostEarnings
                startHosting={home.startHosting}
                hostButtonText={home.hostButtonText}
            />
            <HomeFooter scrollTo={scrollTo} />
        </div>
    );
};

export default Home;
