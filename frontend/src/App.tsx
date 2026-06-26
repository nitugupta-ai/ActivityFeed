import ActivityFeed from "./components/ActivityFeed";

function App() {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1>Activity Feed</h1>

      <ActivityFeed />
    </div>
  );
}

export default App;