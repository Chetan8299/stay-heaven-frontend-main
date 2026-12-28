/** A user's picture, name and username. */
const Person = ({ user }) => (
    <div className="sh-person">
        <img src={user.avatar} alt="" />
        <div>
            <strong>{user.fullName}</strong>
            <small>{user.username}</small>
        </div>
    </div>
);

export default Person;
