import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import MedicineForm from "./components/MedicineForm";
import MedicineList from "./components/MedicineList";
import StatsCards from "./components/StatsCards";

function App() {
  const [medicineName, setMedicineName] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState("Tablet");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");

  const [medicines, setMedicines] = useState([
    {
      name: "Paracetamol",
      time: "08:00",
      category: "Tablet",
      priority: "High",
      taken: false,
    },
    {
      name: "Vitamin C",
      time: "21:00",
      category: "Tablet",
      priority: "Low",
      taken: true,
    },
  ]);

  const addMedicine = () => {
    if (!medicineName || !time) return;

    setMedicines([
      ...medicines,
      {
        name: medicineName,
        time,
        category,
        priority,
        taken: false,
      },
    ]);

    setMedicineName("");
    setTime("");
    setCategory("Tablet");
    setPriority("Medium");
  };

  const deleteMedicine = (index) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const toggleTaken = (index) => {
    const updated = [...medicines];
    updated[index].taken = !updated[index].taken;
    setMedicines(updated);
  };

  const filteredMedicines = medicines.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Dashboard />

      <StatsCards medicines={medicines} />

      <MedicineForm
        medicineName={medicineName}
        setMedicineName={setMedicineName}
        time={time}
        setTime={setTime}
        category={category}
        setCategory={setCategory}
        priority={priority}
        setPriority={setPriority}
        addMedicine={addMedicine}
        search={search}
        setSearch={setSearch}
      />

      <MedicineList
        medicines={filteredMedicines}
        deleteMedicine={deleteMedicine}
        toggleTaken={toggleTaken}
      />
    </div>
  );
}

export default App;