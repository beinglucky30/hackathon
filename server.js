const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let slots = [
  { id: "A1", type: "small", occupied: false },
  { id: "A2", type: "small", occupied: false },
  { id: "B1", type: "medium", occupied: false },
  { id: "B2", type: "medium", occupied: false },
  { id: "C1", type: "large", occupied: false }
];

function allocateSlot(vehicleType) {
  const priority = {
    bike: ["small", "medium", "large"],
    car: ["medium", "large"],
    truck: ["large"]
  };

  for (let size of priority[vehicleType]) {
    for (let slot of slots) {
      if (slot.type === size && !slot.occupied) {
        slot.occupied = true;
        return slot;
      }
    }
  }
  return null;
}

app.post("/park", (req, res) => {
  const { vehicleType } = req.body;
  const slot = allocateSlot(vehicleType);

  if (slot) {
    res.json({ success: true, slot });
  } else {
    res.json({ success: false, message: "Parking Full" });
  }
});

app.post("/leave", (req, res) => {
  const { slotId } = req.body;
  const slot = slots.find(s => s.id === slotId);
  if (slot) {
    slot.occupied = false;
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

app.get("/slots", (req, res) => {
  res.json(slots);
});

app.listen(5000, () => console.log("Backend running on port 5000"));
