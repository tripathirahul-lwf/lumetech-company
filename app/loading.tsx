import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <section className="container grid gap-6 py-20">
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-6 w-1/2" />
      <div className="grid gap-5 md:grid-cols-3">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    </section>
  );
}
