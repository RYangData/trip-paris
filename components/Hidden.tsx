// A value hidden for privacy. The real value is not in the source or the build;
// this only shows that something was left out on purpose.
export function Hidden({
  what,
  className = "",
}: {
  what: string;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`${what} hidden for privacy`}
      title={`${what} hidden for privacy`}
      className={`hidden-value ${className}`}
    />
  );
}
