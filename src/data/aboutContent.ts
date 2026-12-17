export const introduction = [
  "Hello! 你好! こんにちは! Salut!",
  "I'm Ian, a Software and Game Developer with a background in gameplay programming, technical art, real-time simulation, tools development, and UI/UX. But beyond my professional experience, I'm someone who has loved video games for as long as I can remember.",
  "I was fortunate to grow up surrounded by games. At the age of 3, I began exploring game worlds on my GBA and PC, sharing countless wonderful memories with my siblings and friends. During my years at boarding school, when I couldn't play games during the week, I spent my time imagining and designing games of my own. Becoming a game developer was never just a career choice—it was a childhood dream.",
  "Years later, that dream became a reality. Entering the game industry, however, taught me that pursuing a passion isn't always easy. Despite the challenges, my enthusiasm for games has never faded. Every obstacle has given me another reason to grow, improve, and keep pursuing what I love.",
  "As a developer, I always try to see games through the eyes of the player. Beyond writing efficient code, creating beautiful visuals, or building sophisticated systems, I constantly ask myself: Is this fun? Does it feel intuitive? How can I make the experience more memorable?",
  "Ultimately, I hope to create experiences that bring players the same sense of wonder, excitement, and joy that I felt when I first discovered video games as a child.",
] as const;

export const education = [
  {"title":"Bachelor of Arts with Honours","program":"Program - Digital Media Game Arts","organization":"York University ↗","dates":"Toronto, ON · Sep 2019 - Jun 2022","href":"https://www.yorku.ca/"},
  {"title":"College Diploma","program":"Program - Interactive Media Design","organization":"Seneca College ↗","dates":"Toronto, ON · Sep 2017 - Jun 2019","href":"https://www.senecapolytechnic.ca/home.html"},
] as const;

interface WorkExperience {
  title: string;
  organization: string;
  dates: string;
  href?: string;
}

export const work: readonly WorkExperience[] = [
  {"title":"Software Developer - Fulltime","organization":"Tigercat Industries Inc. ↗","dates":"Cambridge, ON · May 2023 - Sep 2025","href":"https://www.tigercat.com/"},
  {"title":"Unreal Developer - Freelance","organization":"OYA Black Arts Coalition ↗","dates":"Toronto, ON · Dec 2022 - Mar 2023","href":"https://oyablackarts.org/"},
  {"title":"Unity Gameplay Programmer - Contract","organization":"Visualhawk Solutions Inc. ↗","dates":"Toronto, ON · Jun 2022 - Mar 2023","href":"https://visualhawksolutions.com/"},
  {"title":"Artist Assistant - Contract","organization":"The Bentway Toronto ↗","dates":"Toronto, ON · Sep 2021 - Oct 2021","href":"https://www.thebentway.ca/"},
  {"title":"Graphic Designer - Intern","organization":"Taoyou Technology Co.,Ltd","dates":"Tianjin, China · May 2020 - Aug 2020"},
  {"title":"Graphic Designer - Intern","organization":"Chengpin Creative Design ↗","dates":"Toronto, ON · Apr 2019 - May 2019","href":"https://www.chengpin.ca/graphic-design"},
] as const;

export const skills = [
  {"title":"Game Engines","lines":["Unity | Unreal Engine 4 | Vortex Studio","Unreal Engine 5"],"professionalLines":1},
  {"title":"Programming Languages","lines":["C# | C++ | Python | OOP Integration | CSS | SQL","JAVA | LUA | HTML | Javascript"],"professionalLines":1},
  {"title":"Gamepay Programming","lines":["UI | AI | 3Cs | Custom Editor Tools | General Gameplay System","Audio | Unity Dots | Unreal Blueprints"],"professionalLines":1},
  {"title":"Game Genres","lines":["Industrial Simulator | VR Advanture Puzzle","ARPG | FPS | Stealth | Local Multiplayer |","Voice-Controlled | AR | 2D Puzzle"],"professionalLines":1},
  {"title":"Graphics & Rendering","lines":["(Unity) URP | HDRP | HLSL | Shader Graph | VFX Graph | Particle Effects","(UE5) Niagara, OpenGL"],"professionalLines":1},
  {"title":"Version Control","lines":["Git | Plastic SCM | Azure DevOps"],"professionalLines":1},
  {"title":"Workflow","lines":["Microsoft Office Suite (Words, Excel,","Outlook, OneDrive, Teams, PowerPoint)","| Jira | Notion","Trello | Discord"],"professionalLines":3},
  {"title":"3D Modelling & Animation","lines":["Blender | 3ds Max","Maya"],"professionalLines":1},
  {"title":"Graphic Design & UI Design","lines":["Adobe Illustrator | Photoshop |","After Effects","Adobe Premiere | Adobe XD | Sketch |","Clip Studio Paint"],"professionalLines":2},
  {"title":"Platforms","lines":["Windows | MacOS | Oculus VR","Linux | Android"],"professionalLines":1},
] as const;
