const Card = ({ title, value, icon, bgColor }) => {
  return (
    <div className={`p-4 rounded-lg shadow-md ${bgColor}`}>
      <div className="flex items-center justify-between">
        <div>
          {/* Title with small gray text */}
          <p className="text-sm text-gray-600">{title}</p>
          {/* Value with large bold text */}
          <p className="text-2xl font-bold">{value}</p>
        </div>
        {/* Icon on the right, larger size */}
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
};
Card.defaultProps = {
  bgColor: 'bg-gray-100', // default light gray background
  icon: '📦',             // default icon
};
export default Card;
