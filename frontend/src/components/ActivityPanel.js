import React from "react";

export default function ActivityPanel() {
  return (
    <div className="card shadow-sm mb-4 p-3">
      <h6>Activity</h6>
      <ul className="list-unstyled text-muted small">
        <li>• 2 new apps added</li>
        <li>• SSL expiring: 3 certs</li>
        <li>• DR test scheduled</li>
      </ul>
    </div>
  );
}
