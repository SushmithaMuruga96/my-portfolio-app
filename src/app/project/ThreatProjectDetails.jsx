// components/ThreatProjectDetails.js
export default function ThreatProjectDetails() {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-8 my-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        Threat Intelligence & Governance Dashboard
      </h2>

      <p className="text-gray-600 mb-4">
        Developed an advanced <strong>cybersecurity analytics dashboard</strong>{" "}
        that helps organizations monitor and analyze threats in real time. The
        dashboard includes multiple modules such as:
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
        <li>
          <strong>Threat Intelligence</strong> – Provides detailed insights into
          potential risks and suspicious activities.
        </li>
        <li>
          <strong>Source-to-Destination IP Traffic</strong> – Interactive maps
          to track and visualize network traffic flows.
        </li>
        <li>
          <strong>Authentication Success vs Failure Map</strong> – Displays
          login attempts to identify unusual patterns and prevent brute-force
          attacks.
        </li>
        <li>
          <strong>Governance & Risk Category</strong> – Categorizes risks for
          compliance and governance reporting.
        </li>
        <li>
          <strong>Custom Modules</strong> – VASolutions and client-specific
          extensions.
        </li>
      </ul>

      <p className="text-gray-600 mb-4">
        To ensure better data visualization, I integrated{" "}
        <strong>AmCharts</strong> for building a wide variety of charts,
        including maps, line charts, bar charts, and pie charts, offering
        interactive and user-friendly analytics.
      </p>

      <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
        Real-World Use Case
      </h3>
      <p className="text-gray-600 mb-4">
        A large enterprise cybersecurity team uses the dashboard to detect
        abnormal login patterns, identify malicious IP addresses, and track
        suspicious traffic flows across regions. This enables{" "}
        <strong>
          faster threat detection, incident response, and risk governance
        </strong>
        , reducing potential breaches and ensuring compliance.
      </p>

      <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
        Tech Stack
      </h3>
      <ul className="list-disc list-inside text-gray-700 space-y-1">
        <li>
          <strong>Frontend:</strong> React.js, Material UI
        </li>
        <li>
          <strong>Charts & Maps:</strong> AmCharts
        </li>
        <li>
          <strong>Performance:</strong> Webpack bundling, Code Splitting,
          Performance Optimization
        </li>
      </ul>
    </div>
  );
}
