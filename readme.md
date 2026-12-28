
# 👤 Face Recognition Attendance System

A web-based Face Recognition Attendance System developed using **HTML, CSS, and JavaScript**. This project provides a webcam-based face detection interface, participant registration demo, attendance dashboard, search functionality, and CSV download.

## 🚀 Features

- 📷 Webcam Access
- 👤 Face Detection Interface
- 📝 Participant Registration
- 📅 Attendance Dashboard
- 📊 Attendance Statistics
- 🔍 Search Attendance Records
- 📥 Download Attendance as CSV
- 💾 Local Storage Support
- 📱 Responsive User Interface
- 🎨 Modern Dashboard Design

## 🛠️ Technologies Used

- **HTML5** – Structure of the application.
- **CSS3** – Styling and responsive design.
- **JavaScript** – Frontend functionality.
- **Face-api.js** – Browser-based face detection.
- **Local Storage** – Stores demo participant information.

## 📂 Project Structure

```text
Face-Recognition-Attendance/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── models/
    ├── tiny_face_detector_model-shard1
    └── tiny_face_detector_model-weights_manifest.json
```

## 💻 How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/Face-Recognition-Attendance-System.git
   ```

2. Open the project folder in Visual Studio Code.

3. Download and configure the required face detection model files.

4. Place the model files inside the `models` folder.

5. Update the model URL in `script.js`:

   ```javascript
   const MODEL_URL = "/models";
   ```

6. Run the project using VS Code Live Server.

7. Allow webcam permissions in your browser.

8. Start the camera and test the face detection interface.

## 📊 Application Modules

| Module | Description |
|---|---|
| Camera Access | Accesses the webcam |
| Face Detection | Detects a visible face |
| Registration | Adds participant names |
| Attendance Dashboard | Displays attendance information |
| Search | Searches attendance records |
| CSV Export | Downloads attendance records |

## 🎯 Project Objective

The main objective of this project is to demonstrate how web technologies and face detection can be combined to develop a smart attendance management interface.

It helps users understand webcam integration, JavaScript DOM manipulation, browser storage, and attendance dashboard development.

## 🌟 Future Enhancements

- Real face recognition.
- Backend integration using Python Flask.
- Database integration using MySQL or SQLite.
- Secure participant authentication.
- Automatic attendance recording after identity verification.
- Attendance reports and analytics.
- Admin dashboard.
- Liveness detection.
- Email notifications.

## ⚠️ Important Note

This project is a frontend demonstration.

- Face detection does not identify a person's identity.
- Participant registration stores names only.
- Attendance is not automatically recorded based on face detection.
- Actual identity recognition requires a secure backend and biometric verification system.

Obtain informed consent before collecting biometric information and provide an alternative attendance method.

## 👨‍💻 Author

**Your Name**

## ⭐ Support

If you find this project useful, please give this repository a star ⭐ on GitHub.

---

**Made with ❤️ using HTML, CSS & JavaScript.**

*Smart Recognition, Better Attendance, Smarter Management!* 👤
