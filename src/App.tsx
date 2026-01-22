import { usePokemonList } from "./features/pokemon/hooks/usePokemonList";

const App = () => {
  const { data, isLoading } = usePokemonList();
  if (isLoading) {
    return <div>Loading items from the API...</div>;
  }
  console.log(data);

  return (
    <div className="min-h-screen max-w-full display-flex justify-center items-center">
      Items Loaded: Check the console log.
    </div>
  );
};

export default App;
