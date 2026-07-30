function MedicineList({ medicines, deleteMedicine, toggleTaken }) {
  if (medicines.length === 0) {
    return (
      <div className="empty-card">
        <h2>💊 No Medicines Found</h2>
        <p>Add your first medicine to get started.</p>
      </div>
    );
  }

  return (
    <div className="medicine-list">
      <h2>Today's Medicines</h2>

      {medicines.map((item, index) => (
        <div className="medicine-card" key={index}>
          <div className="medicine-info">
            <h3>{item.name}</h3>

            <p>🕒 {item.time}</p>

            <p>📂 {item.category}</p>

            <span
              className={`priority ${
                item.priority.toLowerCase()
              }`}
            >
              {item.priority}
            </span>

            <br />

            <span
              className={`status ${
                item.taken ? "taken" : "pending"
              }`}
            >
              {item.taken ? "✅ Taken" : "⏳ Pending"}
            </span>
          </div>

          <div className="actions">
            <button
              className="done-btn"
              onClick={() => toggleTaken(index)}
            >
              {item.taken ? "Undo" : "Mark as Taken"}
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteMedicine(index)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MedicineList;