import { Text } from "@/shared/ui/Text";
import { StatCard } from "@/shared/ui/StatCard";

{/*заглушка */}
const StatItems = [
  {title: 'Sessions conducted', value: 0}, 
  {title: 'Upcoming classes', value: 3},
  {title: 'Wallet', value: `${0} BYN`}
]

const StatsOverview = () => {
  return (
    <div className="flex flex-col">
        {/*заглушка */}
      <Text variant="h1" as="h1" className="mb-6">Welcome {}</Text> 

      <div className="flex flex-row gap-8">
        {StatItems.map((item) => (
          <StatCard 
            key={item.title}
            title={item.title}
            value={item.value}
          />
        ))}
      </div>
    </div>
  );
}

export default StatsOverview
