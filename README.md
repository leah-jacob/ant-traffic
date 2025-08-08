Ant Traffic Controller 🎯
Basic Details
Team Name: Debuggers

Team Members

Team Lead: Leah Ann Jacob – MITS

Member 2: Aneeta Sara Benny – MITS

Project Description
A hilariously over-engineered system that tracks ants in real-time using computer vision, assigns them imaginary “traffic lanes,” and issues voice alerts for breaking ant traffic laws. From suspicious ant behavior to congestion at breadcrumb junctions, we’ve got it covered—whether the ants care or not.

The Problem (that doesn't exist)
For centuries, ants have roamed freely without traffic rules—causing chaos at breadcrumb intersections, blatant lane violations, and complete disrespect for imaginary stop signs. This epidemic of disorder has gone unnoticed… until now.

The Solution (that nobody asked for)
We created a next-gen surveillance and traffic control system for ants, powered by computer vision. We assign ants invisible lanes, give them traffic “penalties,” and send voice alerts like “Maintain lane discipline!” so the tiny citizens of Ant City stay in line.

Technical Details
For Software:
Languages used: Python, JavaScript/TypeScript

Frameworks used: Flask (backend), React.js / Vite (frontend)

Libraries used: OpenCV, YOLO/contour detection, NumPy, Chart.js/Recharts, Pyttsx3/gTTS

Tools used: VS Code, Git & GitHub, Node.js & npm, Python virtual environment


Implementation
For Software:
Installation:

bash
Copy
Edit
# Clone the repository
git clone https://github.com/leah-jacob/ant-traffic-controller.git
cd ant-traffic-controller

# Backend dependencies
pip install -r requirements.txt

# Frontend dependencies
cd frontend
npm install
Run:

bash
Copy
Edit
# Start backend
python app.py

# Start frontend
cd frontend
npm run dev
Project Documentation
For Software:
Screenshots
![Screenshot1](1.png) – Live feed showing ants detected with bounding boxes and lane lines
![Screenshot2](2.png) – Dashboard with ant speed, distance, and congestion stats
![Screenshot3](3.png) – Funny notifications like “Ant #7 ignored stop sign!”

<!-- Diagrams
![Workflow](Add workflow diagram here) – Flow: Camera → OpenCV detection → Flask API → React dashboard + voice alerts -->


Project Demo
Video
[ant-tracker.mp4] – Shows ants being tracked, alerts triggered, and data displayed on the dashboard

Team Contributions
Leah Ann Jacob: Backend, computer vision algorithms, voice alert integration

Aneeta Sara Benny: Frontend dashboard, data visualization, funny notification logic