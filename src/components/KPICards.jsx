import "./KPICards.css";

const KPICards = ({ kpi }) => {

  const cards = [

    {
      title: "Total Employees",
      value: kpi.totalEmployees,
      icon: "👨‍💼",
      color: "#2563eb",
    },

    {
      title: "Active Employees",
      value: kpi.activeEmployees,
      icon: "✅",
      color: "#16a34a",
    },

    {
      title: "Inactive Employees",
      value: kpi.inactiveEmployees,
      icon: "❌",
      color: "#ef4444",
    },

    {
      title: "Departments",
      value: kpi.totalDepartments,
      icon: "🏢",
      color: "#9333ea",
    },

    {
      title: "Male Employees",
      value: kpi.maleEmployees,
      icon: "👨",
      color: "#0891b2",
    },

    {
      title: "Female Employees",
      value: kpi.femaleEmployees,
      icon: "👩",
      color: "#db2777",
    },

    {
      title: "Average Age",
      value: `${kpi.averageAge} Years`,
      icon: "🎂",
      color: "#f59e0b",
    },

    {
      title: "Average Salary",
      value: `$${kpi.averageSalary}`,
      icon: "💰",
      color: "#14b8a6",
    },

    {
      title: "Attrition Rate",
      value: kpi.attritionRate,
      icon: "📉",
      color: "#ea580c",
    },

    {
      title: "Skill Coverage",
      value: kpi.skillCoverage,
      icon: "🎯",
      color: "#7c3aed",
    },

  ];

  return (

    <div className="kpi-container">

      {cards.map((card, index) => (

        <div
          className="kpi-card"
          key={index}
          style={{
            borderLeft: `6px solid ${card.color}`,
          }}
        >

          <div className="kpi-header">

            <span
              className="kpi-icon"
              style={{
                background: card.color,
              }}
            >
              {card.icon}
            </span>

            <h4>{card.title}</h4>

          </div>

          <h2>{card.value}</h2>

        </div>

      ))}

    </div>

  );

};

export default KPICards;