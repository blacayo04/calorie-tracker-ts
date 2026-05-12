interface CalorieDisplayProps {
  text: string;
  calories: number;
}
export const CalorieDisplay = ({ text, calories }: CalorieDisplayProps) => {
  return (
    <p className="text-hero font-bold rounded-full grid grid-cols-1 gap-3 text-center">
      <span className="font-semibold text-4xl text-text">{calories}</span>
      {text}
    </p>
  );
};
