function MedicineForm({
  medicineName,
  setMedicineName,
  time,
  setTime,
  category,
  setCategory,
  priority,
  setPriority,
  addMedicine,
  search,
  setSearch,
}) {
  return (
    <div className="form-card">

      <h2>➕ Add Medicine</h2>

      <input
        type="text"
        placeholder="Medicine Name"
        value={medicineName}
        onChange={(e) => setMedicineName(e.target.value)}
      />

      <div className="row">
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Tablet</option>
          <option>Syrup</option>
          <option>Injection</option>
          <option>Capsule</option>
        </select>
      </div>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="add-btn" onClick={addMedicine}>
        Add Medicine
      </button>

      <input
        className="search"
        type="text"
        placeholder="🔍 Search Medicine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default MedicineForm;