import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [slots, setSlots] = useState([]);
  const [vehicle, setVehicle] = useState("car");

  const fetchSlots = async () => {
    const res = await axios.get("http://localhost:5000/slots");
    setSlots(res.data);
  };

  const parkVehicle = async () => {
    await axios.post("http://localhost:5000/park", {
      vehicleType: vehicle
    });
    fetchSlots();
  };

  const leaveSlot = async (id) => {
    await axios.post("http://localhost:5000/leave", {
      slotId: id
    });
    fetchSlots();
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  return (
    <div className="container">
      <h1>Smart Parking Simulator</h1>

      <select onChange={(e) => setVehicle(e.target.value)}>
        <option value="bike">Bike</option>
        <option value="car">Car</option>
        <option value="truck">Truck</option>
      </select>

      <button onClick={parkVehicle}>Park</button>

      <div className="grid">
        {slots.map((slot) => (
          <div key={slot.id} className={slot.occupied ? "occupied" : "free"}>
            {slot.id} - {slot.type} - {slot.occupied ? "Occupied" : "Free"}
            {slot.occupied && (
              <button onClick={() => leaveSlot(slot.id)}>Leave</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
