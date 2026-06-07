import premiere from "@/assets/priemere.png";
import spg from "@/assets/poultry.png";
import rr from "@/assets/rr.png";
import farm from "@/assets/farm.png";
import driveaway from "@/assets/driveaway.png";
import weatherly from "@/assets/weather.png";

export type Project = {
    title: string;
    description: string;
    image: string;
    github: string;
    tags: string[];
    liveDemo: string;
};

export const allProjects: Project[] = [
    {
        title: "DriveAway - Enterprise Asset System",
        description:
            "ASP.NET Core web application for vehicle rental and fleet asset management. Centralized asset inventory, rental operations, maintenance tracking, finance integration, and reporting with role-based access and audit logging.",
        image: driveaway,
        github: "https://github.com/razel-rollback/DriveAway",
        tags: ["ASP.NET Core", "C#", "SQL Server", "Razor Pages", "Tailwind", "JavaScript"],
        liveDemo: "https://driveaway.runasp.net/",
    },
    {
        title: "Weatherly - Weather Forecasting App",
        description:
            "Responsive weather app built with React and Vite that fetches real-time current conditions and short-term forecasts using the OpenWeather API. Includes city search, loading and error states, and clean weather detail cards.",
        image: weatherly,
        github: "https://github.com/razel-rollback/weather-app",
        tags: ["React", "Vite", "OpenWeather API", "CSS"],
        liveDemo: "https://weather-app-eight-zeta-97.vercel.app/",
    },
    {
        title: "RR - Portfolio Website",
        description:
            "Sleek, responsive portfolio website with dark mode interface and smooth animations. Built with modern UI/UX principles using shadcn/ui components for optimal user experience.",
        image: rr,
        github: "https://github.com/razel-rollback/razel-rollback.com",
        tags: ["React", "TypeScript", "Tailwind", "Vite", "Shadcn/UI"],
        liveDemo: "https://razel-rollback.github.io/rr/",
    },
    {
        title: "Premiere - SHS Student Registration System",
        description:
            "Comprehensive Laravel-based platform that automates student enrollment, section assignment, and payment tracking with secure role-based access. Features dynamic scheduling, CRUD management for academic components, and automated report generation.",
        image: premiere,
        github: "https://github.com/razel-rollback/Premiere",
        tags: ["Laravel", "MySQL", "PHP", "Bootstrap", "JavaScript"],
        liveDemo: "#",
    },
    {
        title: "Smart Poultry Guardian",
        description:
            "IoT solution for poultry farm automation using Arduino sensors (DHT22, LDR) and actuators controlled via Python-to-Arduino serial bridge. Laravel web dashboard for real-time monitoring, device control, and programmable schedules.",
        image: spg,
        github: "https://github.com/razel-rollback/smart_poultry_guardian",
        tags: ["Arduino", "Python", "Laravel", "IoT", "MySQL"],
        liveDemo: "#",
    },
    {
        title: "Web Development Learning Farm",
        description:
            "A  collection of projects documenting my basic HTML/CSS journey. Includes Frontend Mentor challenges, FreeCodeCamp certifications, and personal portfolio projects.",
        image: farm,
        github: "https://github.com/razel-rollback/web-farm",
        tags: ["HTML", "CSS"],
        liveDemo: "https://www.freecodecamp.org/certification/fcc-fde2e398-faa3-4262-bebf-c9049a1e3b61/responsive-web-design",
    },
    {
        title: "Evergarden - Flower Shop Management System",
        description:
            "A comprehensive JavaFX desktop application for managing flower shop inventory, orders, and transactions. Features include product management, real-time stock tracking, sales processing, and transaction history with MySQL database integration.",
        image: "🌺",
        github: "https://github.com/razel-rollback/Evergarden",
        tags: ["Java", "JavaFX", "MySQL", "Desktop Application", "Database", "CRUD Operations"],
        liveDemo: "#",
    },
    {
        title: "Fitbuddy - Social Fitness Companion App",
        description:
            "Flutter mobile application that connects fitness enthusiasts through workout sharing and community engagement. Features include workout buddy matching via QR codes, custom workout creation, exercise library with GIF demonstrations, progress tracking, and social motivation features.",
        image: "💪",
        github: "https://github.com/razel-rollback/FitBuddy",
        tags: ["Dart", "Flutter", "Firebase", "Firebase Auth", "Cloudinary", "QR Code", "Mobile App"],
        liveDemo: "#",
    },
];

export const featuredProjects = allProjects.slice(0, 3);