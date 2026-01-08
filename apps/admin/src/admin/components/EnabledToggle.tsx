import React, { useState } from "react";

interface EnabledToggleProps {
  value: boolean;
  documentId: string;
}

const EnabledToggle: React.FC<EnabledToggleProps> = ({ value, documentId }) => {
  const [enabled, setEnabled] = useState(value);
  const [loading, setLoading] = useState(false);

  const API_ROOT = "http://localhost:1337";
  const TOKEN =
    "308642958debddf8a365f6b6b774bb29c67d6f8d02fba571f689c02e3121dec7884c14b2ef695f20355b61cf5fb58ecbc8df13a10bb1b210d67cb50f43c44ac8df7bdf7060ea387471e34851b1da255a47665be6d87858a32b56182ae4a0ded1e814660b8768eddb49d69653658b2780bfcd548a23cc4fd8b1054af907fa6e14";

  const handleToggle = async () => {
    setLoading(true);
    try {
      // Step 1: Find record by documentId
      const getRes = await fetch(
        `${API_ROOT}/api/react-pages?filters[documentId][$eq]=${documentId}`,
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      const getData = await getRes.json();
      const record = getData?.data?.[0];

      if (!record) {
        console.error("No record found for documentId:", documentId);
        return;
      }

      const id = record.id;

      // Step 2: Update enabled status
      const updateRes = await fetch(`${API_ROOT}/api/react-pages/${documentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({
          data: { enabled: !enabled },
        }),
      });
      console.log(updateRes,"asdasdasd")
      if (updateRes.ok) {
        setEnabled(!enabled);
        console.log(`✅ Updated enabled → ${!enabled}`);
      } else {
        console.error("Failed to update entry:", await updateRes.text());
      }
    } catch (err) {
      console.error("Error updating:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        handleToggle();
      }}
      disabled={loading}
      style={{
        width: "44px",
        height: "24px",
        backgroundColor: enabled ? "#28a745" : "red",
        border: "none",
        borderRadius: "12px",
        cursor: loading ? "not-allowed" : "pointer",
        position: "relative",
        transition: "background-color 0.3s",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: enabled ? "22px" : "2px",
          top: "2px",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: "#fff",
          transition: "left 0.3s",
        }}
      />
    </button>
  );
};

export default EnabledToggle;
