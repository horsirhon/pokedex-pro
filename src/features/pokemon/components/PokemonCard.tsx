import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { usePokemonPreview } from "../hooks/usePokemonPreview";
import { usePrefetchPokemon } from "../hooks/usePrefetchPokemon";
import { getPokemonTheme } from "../theme/getPokemonTheme";
import clsx from "clsx";

type Props = {
  name: string;
  id?: number | string;
};

export default function PokemonCard({ name, id }: Props) {
  const { data, isLoading } = usePokemonPreview(name);
  const prefetchPokemon = usePrefetchPokemon();

  const theme = data ? getPokemonTheme(data.types) : null;

  return (
    <Link
      to={`/pokemon/${id || 0}`}
      onMouseEnter={() => prefetchPokemon(name)}
      onFocus={() => prefetchPokemon(name)}
    >
      <Card
        className={clsx(
          "h-full transition hover:scale-[1.02] hover:shadow-md",
          theme?.border,
          theme?.bg,
        )}
      >
        <CardContent className="flex flex-col items-center gap-3 p-4">
          {isLoading ? (
            <>
              <Skeleton className="h-32 w-32 rounded-full" />
              <Skeleton className="h-5 w-24" />
            </>
          ) : (
            <>
              {data?.image && (
                <img src={data?.image} alt={data?.name} className="h-32 w-32" />
              )}

              <h3 className="capitalize font-semibold text-lg">{data!.name}</h3>

              <div className="flex gap-2">
                {data!.types.map((type) => (
                  <Badge key={type} className={theme?.badge}>
                    {type}
                  </Badge>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
