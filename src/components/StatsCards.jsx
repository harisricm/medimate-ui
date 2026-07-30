function StatsCards({ medicines }) {

  const total = medicines.length;

  const taken = medicines.filter(
    (medicine) => medicine.taken
  ).length;

  const pending = total - taken;


  return (
    <div className="stats-container">

      <div className="stat-card total">
        <h2>{total}</h2>
        <p>💊 Total</p>
      </div>

      <div className="stat-card taken">
        <h2>{taken}</h2>
        <p>✅ Taken</p>
      </div>

      <div className="stat-card pending">
        <h2>{pending}</h2>
        <p>⏳ Pending</p>
      </div>

    </div>
  );
}

export default StatsCards;