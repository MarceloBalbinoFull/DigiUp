
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  color?: string;
  iconColor?: string;
}

const CategoryCard = ({ 
  icon: Icon, 
  title, 
  description, 
  href,
  color = "bg-gray-100",
  iconColor = "text-gray-900"
}: CategoryCardProps) => {
  return (
    <Link 
      to={href}
      className={cn(
        "block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100"
      )}
    >
      <div className={cn("h-14 w-14 rounded-lg flex items-center justify-center mb-4", color)}>
        <Icon className={cn("h-7 w-7", iconColor)} />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
      <div className="mt-4 flex items-center text-brand-blue font-medium">
        <span>Acessar</span>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-5 w-5 ml-1" 
          viewBox="0 0 20 20" 
          fill="currentColor"
        >
          <path 
            fillRule="evenodd" 
            d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" 
            clipRule="evenodd" 
          />
        </svg>
      </div>
    </Link>
  );
};

export default CategoryCard;
