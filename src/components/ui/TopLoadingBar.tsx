import { useIsFetching } from '@tanstack/react-query';

export function TopLoadingBar() {
  const isFetching = useIsFetching();

  if (!isFetching) return null;

  return (
    <div className="fixed left-0 top-0 z-50 h-0.5 w-full overflow-hidden bg-transparent">
      <div className="h-full animate-progress bg-indigo-500" />
    </div>
  );
}
