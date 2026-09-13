interface Props {
  children: React.ReactNode;
}

const PokedexLayout = ({
  children,
  backgroundColor,
}: Props & { backgroundColor?: string }) => {
  return (
    <section
      className={`${backgroundColor ?? 'bg-primary'} relative w-full overflow-hidden md:grid md:min-h-150 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:rounded-3xl md:shadow-[0_10px_24px_-12px_oklch(40%_.05_260/0.35)]`}
    >
      {children}
    </section>
  );
};

const Overview = ({ children }: Props) => {
  return (
    <article className="relative px-5 pb-12 pt-6 md:sticky md:top-8 md:self-start md:px-8">
      {children}
    </article>
  );
};

const Content = ({ children }: Props) => {
  return (
    <article className="-mt-6 min-h-[60vh] rounded-t-3xl bg-card px-5 pb-10 pt-6 md:mt-0 md:min-h-0 md:rounded-none md:px-8 md:py-10">
      {children}
    </article>
  );
};

PokedexLayout.Overview = Overview;
PokedexLayout.Content = Content;

export default PokedexLayout;
