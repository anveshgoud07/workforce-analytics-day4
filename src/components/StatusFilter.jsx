import "./StatusFilter.css";

const StatusFilter = ({
  status,
  setStatus,
}) => {

  return (

    <div className="status-filter">

      <select
        className="status-select"
        value={status}
        onChange={(event) => setStatus(event.target.value)}
      >

        <option value="All">
          All Status
        </option>

        <option value="Active">
          Active
        </option>

        <option value="Inactive">
          Inactive
        </option>

      </select>

    </div>

  );

};

export default StatusFilter;