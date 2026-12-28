/** A labelled input. Children go under it, such as a hint. */
const TextField = ({ id, label, children, ...input }) => (
    <div className="sh-field">
        <label htmlFor={id}>{label}</label>
        <input id={id} type="text" {...input} />
        {children}
    </div>
);

export default TextField;
