import { PieChart } from "@mui/x-charts/PieChart";
import useWindowWidth from "@/shared/hooks/useWindowWidth";

export default function PieActiveArc({ data }) {
    const width = useWindowWidth();
    const bottom = width >= 500 && width < 800 ? 60 : 90;

    return (
        <PieChart
            margin={{ top: 0, bottom: bottom, left: 0, right: 0 }}
            series={[
                {
                    data,
                    highlightScope: { faded: "global", highlighted: "item" },
                    faded: {
                        innerRadius: 30,
                        additionalRadius: -30,
                        color: "gray",
                    },
                },
            ]}
            height={300}
            slotProps={{
                legend: {
                    direction: "row",
                    position: { vertical: "bottom", horizontal: "center" },
                    padding: 0,
                },
            }}
        />
    );
}
