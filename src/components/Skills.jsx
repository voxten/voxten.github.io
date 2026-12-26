import { useEffect, useState } from "react";
import { firestore } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

const GROUPS = [
    { title: "Game development", source: "skillsGame" },
    { title: "Web development", source: "skillsWeb" },
    { title: "Other tools", source: "skillsOther" },
];

// Names are stored in capitals in the database
const NAMES = {
    UNITY: "Unity", JAVA: "Java", "UNREAL ENGINE": "Unreal Engine", "next.js": "Next.js", FIREBASE: "Firebase", JS: "JavaScript",
    MONGODB: "MongoDB", REACT: "React", KUBERNETES: "Kubernetes", NPM: "npm", GIT: "Git", PYTHON: "Python", "STABLE DIFFUSION": "Stable Diffusion",
};

const Skills = () => {
    const [skills, setSkills] = useState({});

    useEffect(() => {
        GROUPS.forEach(({ source }) => {
            getDocs(query(collection(firestore, source), orderBy("percentage", "desc")))
                .then((snapshot) => setSkills((old) => ({ ...old, [source]: snapshot.docs.map((doc) => doc.data()) })))
                .catch((error) => console.error("Error fetching skills: ", error));
        });
    }, []);

    return (
        <div id="skills" className="grid gap-7 content-start">
            <h2 className="sr-only">Skills</h2>
            {GROUPS.map(({ title, source }) => (
                <div key={source}>
                    <h3 className="font-black text-xl mb-3">{title}</h3>
                    <ul className="flex flex-wrap gap-2">
                        {(skills[source] || []).map((skill) => (
                            <li key={skill.name} className="flex items-center gap-2.5 bg-white/[0.09] rounded-xl py-2 pl-2.5 pr-3.5 font-bold text-[15px]">
                                <img src={skill.icon} alt="" className="w-7 h-7 object-contain bg-white rounded-lg p-1" />
                                {NAMES[skill.name] || skill.name}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default Skills;
