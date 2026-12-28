import { motion } from "framer-motion";

const SellerStatCard = ({ index, isMobile, icon, title, value }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className={`h-[20vh] ${
            isMobile ? "w-full" : "w-1/3"
        } relative transition-all duration-300 ease-in bg-gradient-to-r from-green-400 to-green-600 cursor-pointer hover:shadow-xl rounded-lg p-4 flex gap-5 items-center justify-center`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
    >
        <img className="w-16 h-16" src={icon} alt={title} />
        <div className="flex flex-col gap-2 text-white">
            <h2 className="text-3xl font-semibold">{value}</h2>
            <p className="text-md font-semibold opacity-75">{title}</p>
        </div>
    </motion.div>
);

export default SellerStatCard;
