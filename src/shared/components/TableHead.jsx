const TableHead = ({
    headers,
    cellClassName = "px-4 py-5 text-left text-xs font-medium text-white uppercase tracking-wider",
}) => (
    <thead className="bg-emerald-500">
        <tr>
            {headers.map((header) => (
                <th key={header} scope="col" className={cellClassName}>
                    {header}
                </th>
            ))}
        </tr>
    </thead>
);

export default TableHead;
