import { useState } from "react";

interface Props {
  onSubmit: (data: {
    actorName: string;
    type: string;
    entityId: string;
  }) => void;
}

const CreateActivity = ({ onSubmit }: Props) => {
  const [actorName, setActorName] = useState("");
  const [type, setType] = useState("CREATE");
  const [entityId, setEntityId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!actorName || !entityId) return;

    onSubmit({
      actorName,
      type,
      entityId,
    });

    setActorName("");
    setEntityId("");
    setType("CREATE");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: 25,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <input
        placeholder="Actor Name"
        value={actorName}
        onChange={(e) => setActorName(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="LOGIN">LOGIN</option>
        <option value="CREATE">CREATE</option>
        <option value="UPDATE">UPDATE</option>
        <option value="DELETE">DELETE</option>
      </select>

      <input
        placeholder="Entity ID"
        value={entityId}
        onChange={(e) => setEntityId(e.target.value)}
      />

      <button type="submit">
        Create Activity
      </button>
    </form>
  );
};

export default CreateActivity;