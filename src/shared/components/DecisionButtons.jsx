/** Two buttons to say yes or no to a request. */
const DecisionButtons = ({ yes = "Approve", no = "Reject", onYes, onNo }) => (
    <div className="sh-row-actions">
        <button type="button" className="sh-btn" onClick={onYes}>
            {yes}
        </button>
        <button type="button" className="sh-btn sh-btn-pink" onClick={onNo}>
            {no}
        </button>
    </div>
);

export default DecisionButtons;
