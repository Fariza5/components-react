import { useState } from 'react';

function CourseDetails() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div style={{ margin: '10px 0', padding: '10px', border: '1px dashed #ccc' }}>
      <h3>Course Details</h3>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? 'Hide details' : 'Show details'}
      </button>
      {showDetails && (
        <p style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f9f9f9', borderLeft: '3px solid #007bff' }}>
          This course provides an in-depth look at React, covering components, props, state, hooks, and more.
          Perfect for beginners and intermediate developers looking to solidify their frontend skills.
        </p>
      )}
    </div>
  );
}

export default CourseDetails;
