import "./Footer.css";

const Footer = () => {

  const year = new Date().getFullYear();

  return (

    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">

          <h2>📊 Workforce Analytics Dashboard</h2>

          <p>
            Enterprise Workforce Analytics Platform built using
            React, React Query, Axios and Recharts.
          </p>

        </div>

        <div className="footer-section">

          <h3>Technologies</h3>

          <ul>

            <li>⚛️ React 19</li>

            <li>⚡ React Query</li>

            <li>🌐 Axios</li>

            <li>📈 Recharts</li>

            <li>🪝 React Hooks</li>

          </ul>

        </div>

        <div className="footer-section">

          <h3>Dashboard Modules</h3>

          <ul>

            <li>📋 Workforce Dashboard</li>

            <li>📊 KPI Dashboard</li>

            <li>👨‍💼 Employee Analytics</li>

            <li>🎯 Skill Analytics</li>

            <li>📈 Recruitment Analytics</li>

            <li>📉 Attrition Prediction</li>

          </ul>

        </div>

        <div className="footer-section">

          <h3>Features</h3>

          <ul>

            <li>🔍 Search</li>

            <li>🏢 Department Filter</li>

            <li>✅ Status Filter</li>

            <li>📑 Pagination</li>

            <li>📊 Interactive Charts</li>

            <li>📱 Responsive Design</li>

          </ul>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>

          © {year} Workforce Analytics Dashboard.
          All Rights Reserved.

        </p>

        <span>

          Version 1.0.0

        </span>

      </div>

    </footer>

  );

};

export default Footer;