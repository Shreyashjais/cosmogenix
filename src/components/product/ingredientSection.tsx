interface Props {
    ingredients: string[];
  }
  
  function IngredientsSection({ ingredients }: Props) {
    return (
      <div>
        <h2 className="text-2xl font-serif mb-6">Ingredients</h2>
        <div className="flex flex-wrap gap-3">
          {ingredients.map((item: string) => (
            <span
              key={item}
              className="px-4 py-2 text-brand bg-[#f2dadf] rounded-full text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }
  
  export default IngredientsSection;