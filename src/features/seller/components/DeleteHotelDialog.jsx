import Dialog from "@/shared/components/Dialog";

const DeleteHotelDialog = ({ onClose, onSubmit }) => (
    <Dialog title="Delete this hotel?" onClose={onClose}>
        <form onSubmit={onSubmit}>
            <p>
                An admin looks at your request first. Until then you can change your
                mind.
            </p>
            <div className="sh-field w-full">
                <label htmlFor="reason">Why do you want to delete it?</label>
                <textarea id="reason" name="reason" rows={4} required />
            </div>
            <button className="sh-btn">Ask to delete</button>
        </form>
    </Dialog>
);

export default DeleteHotelDialog;
