import MapComponent from './MapComponent';
import "./fonts/Nechlas Demo.ttf";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";


export default function App() {
  const firebaseConfig = {
  apiKey: "AIzaSyAnXsD-wV--0zY4V_vr14SOrPC-B-nkrV8",
  authDomain: "travel-tracker-8f711.firebaseapp.com",
  projectId: "travel-tracker-8f711",
  storageBucket: "travel-tracker-8f711.firebasestorage.app",
  messagingSenderId: "619743822536",
  appId: "1:619743822536:web:17f37a6e2e5c85160edbfd",
  measurementId: "G-7431DPKSDV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
  return (
    <div>
      <div className="header">
        <h1 className='header-left'>Travel Tracker</h1>
        {/* <div className="header-right">
          <a href='#'>About me</a>
        </div> */}
      </div>
      <div className='body-style'>
        <MapComponent />
      </div>
    </div>

  )
}