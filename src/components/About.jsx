import { useEffect, useState } from "react";
import { firestore } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import Skills from "./Skills";

const About = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        getDocs(collection(firestore, "aboutServices"))
            .then((snapshot) => setServices(snapshot.docs.map((doc) => doc.data())))
            .catch((error) => console.error("Error fetching services: ", error));
    }, []);

    return (
        <section id="about" className="page-gutter py-[clamp(56px,8vw,120px)] bg-black/30 grid min-[900px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-[clamp(36px,6vw,100px)]">
            <div>
                <h2 className="section-title">About me</h2>
                <p className="mt-6 max-w-[30em] text-[clamp(20px,2.2vw,30px)] leading-[1.38]">
                    Creating games in Unity is something I aspire to do full-time, no matter what.
                    Although it's not my primary occupation, I really enjoy coding clean, interactive web pages.
                </p>
                <ul className="mt-9 grid gap-4">
                    {services.map((service) => (
                        <li key={service.title} className="flex items-center gap-4 font-black text-xl">
                            <img src={service.icon} alt="" className="w-11 h-11 object-contain bg-white rounded-xl p-1.5" />
                            {service.title}
                        </li>
                    ))}
                </ul>
            </div>
            <Skills />
        </section>
    );
};

export default About;
