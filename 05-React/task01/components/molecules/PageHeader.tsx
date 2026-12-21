type PageHeaderProps = {
  titulo: string;
  descricao: string;
};

export default function PageHeader({ titulo, descricao }: PageHeaderProps) {
  return (
    <div className="mb-10">
      <h1 className="text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
        {titulo}
      </h1>
      <p className="mt-3 max-w-3xl text-lg text-slate-600">{descricao}</p>
    </div>
  );
}
