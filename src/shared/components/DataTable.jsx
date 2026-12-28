/**
 * A table of rows with an _id. columns are { header, cell(row) }. On narrow
 * screens each row turns into a card, with the headers as labels.
 */
const DataTable = ({ label, columns, rows, empty }) => {
    if (rows.length === 0) return <p className="sh-card sh-lead">{empty}</p>;

    return (
        <div className="sh-table-box">
            <div className="sh-table-scroll">
                <table className="sh-table" aria-label={label}>
                    <thead>
                        <tr>
                            {columns.map(({ header }) => (
                                <th key={header} scope="col">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row._id}>
                                {columns.map(({ header, cell }) => (
                                    <td key={header} data-label={header}>
                                        <div>{cell(row)}</div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;
