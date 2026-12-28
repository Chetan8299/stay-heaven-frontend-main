/** One page of a dashboard. actions sit beside the heading. */
const DashboardPage = ({ title, actions, isLoading, children }) => (
    <main>
        <div className="sh-desk-head">
            <h1>{title}</h1>
            {actions}
        </div>
        {isLoading ? (
            <p className="sh-lead" role="status">
                Opening the books...
            </p>
        ) : (
            children
        )}
    </main>
);

export default DashboardPage;
