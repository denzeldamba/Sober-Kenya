# **Sober Kenya Awareness Initiative 🇰🇪**

### **A Multimedia Single-Page Application (SPA) for Substance Abuse Intervention**

## **📖 Project Overview**

**Sober Kenya** is a high-fidelity multimedia application designed to combat the rising trend of substance abuse among Gen Z university students in Nairobi. Unlike static government websites, this Single-Page Application (SPA) uses immersive technologies—3D visualization, interactive audio, and cinematic video—to psychologically engage users and bridge the gap between awareness and professional intervention.

### **🎯 Core Objectives**

1. **Combat Misinformation:** Visualize accurate data (NACADA 2024\) to counter social myths.  
2. **Visualize Impact:** Use WebGL/3D simulations to show the internal chemical instability caused by addiction.  
3. **Humanize the Struggle:** Use audio testimonials to destigmatize recovery.  
4. **Crisis Action:** Provide immediate, barrier-free access to the NACADA 1192 helpline.

## **👨‍🎓 Project Team (BBIT)**

| Name | Student ID | Role |
| :---- | :---- | :---- |
| **Denzel Damba** | **157481** | Lead Developer & UI/UX |
| **Yash Tailor** | **169168** | Multimedia Integration & 3D Logic |

## **🛠️ Technical Stack**

This project uses a modern frontend stack to ensure performance and interactivity:

* **Core Framework:** [React 18](https://react.dev/) \+ [Vite](https://vitejs.dev/) (Fast Hot Module Replacement)  
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Glassmorphism & Dark Mode Aesthetic)  
* **3D Engine:** [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) (Canvas management for WebGL)  
* **Data Visualization:** [Recharts](https://recharts.org/) (Animated Bar Charts)  
* **Icons:** [Lucide React](https://lucide.dev/)

## **🚀 Installation & Setup Guide**

Follow these steps to run the project locally on your machine.

### **Prerequisites**

* Node.js (v16 or higher) installed.

### **Steps**

1. **Clone/Unzip the repository** to your local folder.  
2. **Open the terminal** in the project directory (/sober-kenya).  
3. **Install Dependencies:**  
   npm install

   *This installs React, Three.js, Recharts, and Tailwind.*  
4. **Run the Development Server:**  
   npm run dev

5. Open in Browser:  
   Click the link provided in the terminal (usually http://localhost:5173).

## **📂 Folder Structure**

sober-kenya/  
├── public/                  \# Static Assets (MUST be placed here)  
│   ├── audio/               \# Voice notes (story1.mp3, etc.)  
│   ├── background.mp4       \# (Optional) Veo 3.1 Background Video  
│   └── images/              \# (Optional) Nano Banana Pro Images  
├── src/  
│   ├── components/          \# (Optional) Modular components  
│   ├── App.jsx              \# MAIN LOGIC (Navigation, 3D, Content)  
│   ├── main.jsx             \# Entry point  
│   └── index.css            \# Tailwind directives  
├── index.html               \# App Root  
└── package.json             \# Dependencies

## **🎨 Multimedia Asset Integration**

To achieve the "High Fidelity" look mentioned in the documentation, ensure the following assets are present in the public/ folder:

1. **Audio Stories:**  
   * Place story1.mp3, story2.mp3, story3.mp3 in public/audio/.  
   * *Note: If missing, the AudioPlayer component will show a red error state.*  
2. **AI Generated Assets (Optional):**  
   * **Video:** If you generated a background with Veo 3.1, name it background.mp4 and place it in public/.  
   * **Images:** If you generated images with Nano Banana Pro, place them in public/ and reference them in App.jsx.

## **📚 Academic References**

1. **NACADA (2024).** *Status of Drugs and Substance Abuse among University Students in Kenya*.  
2. **World Health Organization (2023).** *Substance abuse protocols for East Africa*.  
3. **BBC Africa Eye.** *Documentary: "The Zombies of Nairobi"*.

© 2025 Sober Kenya Awareness Initiative. Educational Use Only.