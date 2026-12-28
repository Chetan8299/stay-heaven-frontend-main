import { motion } from "framer-motion";

const SellerDurationSelect = ({ duration, onChange }) => (
    <motion.select
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="border-2 border-green-500 rounded-md bg-white px-4 py-2 text-gray-700 shadow-lg focus:ring-2 focus:ring-green-300 transition-all ease-in-out duration-200 hover:border-green-600 cursor-pointer w-3/4 md:w-auto"
        name="filter"
        id="filter"
        value={duration}
        onChange={(e) => onChange(e.target.value)}
    >
        <option value="overall">Overall</option>
        <option value="This Week">This Week</option>
        <option value="This Month">This Month</option>
        <option value="This Year">This Year</option>
    </motion.select>
);

export default SellerDurationSelect;
