function Dashboard() {
  const today = new Date();

  const date = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hour = today.getHours();

  let greeting = "Good Evening 🌙";

  if (hour < 12) greeting = "Good Morning ☀️";
  else if (hour < 17) greeting = "Good Afternoon 🌤️";

  return (
    <div className="dashboard">
      <h1>🏥 MediMate</h1>
      <h3>{greeting}</h3>
      <p>{date}</p>
    </div>
  );
}

export default Dashboard;