import "./Pagination.css";

const Pagination = ({
  totalEmployees,
  currentPage,
  setCurrentPage,
  employeesPerPage,
  setEmployeesPerPage,
}) => {

  const totalPages = Math.ceil(
    totalEmployees / employeesPerPage
  );

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (

    <div className="pagination-wrapper">

      <div className="rows-container">

        <label>Rows Per Page</label>

        <select
          value={employeesPerPage}
          onChange={(event) => {
            setEmployeesPerPage(Number(event.target.value));
            setCurrentPage(1);
          }}
        >

          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
          <option value={20}>20</option>

        </select>

      </div>

      <div className="pagination">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(1)}
        >
          First
        </button>

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        {pageNumbers.map((page) => (

          <button
            key={page}
            className={
              currentPage === page
                ? "active-page"
                : ""
            }
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>

        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(totalPages)}
        >
          Last
        </button>

      </div>

    </div>

  );

};

export default Pagination;