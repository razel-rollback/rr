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
    role?: string;
    keyFeatures?: string[];
    skillsDemonstrated?: string[];
};

export const allProjects: Project[] = [
    {
        title: "Fruit Stand Inventory & Sales Management System",
        description:
            "Laravel web application for managing fruit retail operations, from inventory and supplier transactions to cashier sales and reporting. Separate admin, manager, and cashier workflows support day-to-day operations, while authentication controls and audit tools help protect administrative access.",
        image: "🍎",
        github: "https://github.com/razel-rollback/IT12FINAL",
        tags: ["PHP", "Laravel", "MySQL", "Blade"],
        liveDemo: "#",
        role: "Developer",
        keyFeatures: [
            "Role-based workflows for administrators, managers, and cashiers",
            "Product inventory, stock-ins, suppliers, and supplier transactions",
            "Customer and walk-in sales, receipts, and sales reports",
            "Inventory reports, exports, and stock edit history",
            "CAPTCHA, two-factor authentication, login auditing, and IP blocking",
        ],
        skillsDemonstrated: [
            "Full-stack web development",
            "Relational database integration",
            "Role-based application workflows",
            "Reporting and authentication",
        ],
    },
    {
        title: "SK Hub - Barangay Service Reservation System",
        description:
            "Laravel platform for residents to browse barangay services and reserve available dates and time slots. An administrative workspace supports service availability, reservation oversight, account review, and reporting.",
        image: "🏛️",
        github: "https://github.com/razel-rollback/SK-HUB-BARANGAY-PROJECT",
        tags: ["PHP", "Laravel", "MySQL", "Blade"],
        liveDemo: "#",
        role: "Developer",
        keyFeatures: [
            "Resident registration, account review, and role-specific experiences",
            "Service reservations with date and time-slot availability",
            "Admin tools for services, reservations, closures, and archives",
            "Reservation history and ticket views for residents",
            "CSV and PDF report exports",
        ],
        skillsDemonstrated: [
            "Full-stack web development",
            "Scheduling and reservation workflows",
            "Role-based access patterns",
            "Database-backed reporting",
        ],
    },
    {
        title: "MGSMS - Inventory & Production Management System",
        description:
            "Laravel application coordinating inventory and production operations. Production staff can submit stock requests, while manager workflows handle approvals across stock movements, purchase orders, deliveries, and adjustments.",
        image: "🏭",
        github: "https://github.com/razel-rollback/MGSMS",
        tags: ["PHP", "Laravel", "MySQL", "Blade"],
        liveDemo: "#",
        role: "Developer",
        keyFeatures: [
            "Production staff stock requests with manager approval workflows",
            "Purchase orders, deliveries, stock-in, and stock-out requests",
            "Inventory and supplier management",
            "Stock adjustments and movement tracking",
            "Low-stock, top-selling, and stock reporting views",
        ],
        skillsDemonstrated: [
            "Full-stack web development",
            "Inventory and workflow modeling",
            "Relational database integration",
            "Role-oriented dashboard development",
        ],
    },
    {
        title: "DriveAway - Enterprise Asset System",
        description:
            "ASP.NET Core web application for vehicle rental and fleet asset management. Centralized asset inventory, rental operations, maintenance tracking, finance integration, and reporting with role-based access and audit logging.",
        image: driveaway,
        github: "https://github.com/razel-rollback/DriveAway",
        tags: ["ASP.NET Core", "C#", "SQL Server", "Razor Pages", "Tailwind", "JavaScript"],
        liveDemo: "https://driveaway.runasp.net/",
        role: "Developer",
        keyFeatures: [
            "Centralized fleet and asset inventory",
            "Vehicle rental operations",
            "Maintenance tracking",
            "Finance integration and reporting",
            "Role-based access and audit logging",
        ],
        skillsDemonstrated: [
            "ASP.NET Core web development",
            "Relational database integration",
            "Fleet and rental workflow development",
            "Role-based access and audit logging",
        ],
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
        github: "https://github.com/razel-rollback/rr",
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
        role: "Developer",
        keyFeatures: [
            "Student registration and enrollment processing",
            "Admission review with enrollment approval and rejection",
            "Section assignment and academic track management",
            "Schedule management for classes",
            "Payment tracking and student payment access",
            "CRUD management for subjects, sections, teachers, strands, and grade levels",
            "Automated report generation",
        ],
        skillsDemonstrated: [
            "Full-stack web development",
            "Student enrollment workflow design",
            "Relational database integration",
            "Administrative CRUD and reporting",
        ],
    },
    {
        title: "Smart Poultry Guardian",
        description:
            "IoT solution for poultry farm automation using Arduino sensors (DHT22, LDR) and actuators controlled via Python-to-Arduino serial bridge. Laravel web dashboard for real-time monitoring, device control, and programmable schedules.",
        image: spg,
        github: "https://github.com/razel-rollback/smart_poultry_guardian",
        tags: ["Arduino", "Python", "Laravel", "IoT", "MySQL"],
        liveDemo: "#",
        role: "Developer",
        keyFeatures: [
            "Poultry environment monitoring with DHT22 and LDR sensors",
            "Arduino actuators controlled through a Python serial bridge",
            "Laravel dashboard for real-time monitoring and device control",
            "Programmable automation schedules",
        ],
        skillsDemonstrated: [
            "IoT system development",
            "Arduino sensor and actuator integration",
            "Python serial communication",
            "Laravel dashboard and database integration",
        ],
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