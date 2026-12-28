import { formatCompact } from "@/shared/lib/format";

const StatCard = ({ icon, title, prefix, value }) => (
    <div className="h-[15vh] sm:h-[18vh] md:h-[20vh] relative transition-all duration-500 ease-in-out bg-gradient-to-r from-green-400 to-green-600 cursor-pointer hover:scale-105 hover:from-green-500 hover:to-green-700 rounded-xl p-4 sm:p-5 flex items-center justify-between shadow-xl">
        <img
            className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
            src={icon}
            alt={title}
        />
        <div className="flex flex-col text-white items-end">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
                <span className="font-semibold">{prefix}</span>
                {formatCompact(value)}
            </h2>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg font-medium opacity-80">
                {title}
            </p>
        </div>
    </div>
);

export default StatCard;
