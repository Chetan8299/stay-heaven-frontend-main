import { CgGym } from "react-icons/cg";
import { FaCoffee, FaParking, FaSnowflake, FaUtensils, FaWifi } from "react-icons/fa";

/** The facilities a hotel can have. The gym icon needs a larger size to match. */
export const FACILITIES = [
    { name: "wifi", label: "WiFi", Icon: FaWifi },
    { name: "ac", label: "AC", Icon: FaSnowflake },
    { name: "breakfast", label: "Breakfast", Icon: FaCoffee },
    { name: "parking", label: "Parking", Icon: FaParking },
    { name: "kitchen", label: "Kitchen", Icon: FaUtensils },
    { name: "gym", label: "Gym", Icon: CgGym, size: 36 },
];
