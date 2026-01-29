// const FeatureCard = ({ icon, title, description }) => (
//   <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
//     <div className="text-purple-400 flex justify-center mb-2">{icon}</div>
//     <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
//     <p className="text-purple-200/70 text-xs">{description}</p>
//   </div>
// );
import { ReactNode } from "react";

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
    <div className="text-purple-400 flex justify-center mb-2">{icon}</div>
    <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
    <p className="text-purple-200/70 text-xs">{description}</p>
  </div>
);


export default FeatureCard;