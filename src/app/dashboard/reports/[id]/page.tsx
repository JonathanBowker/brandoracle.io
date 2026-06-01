type ReportDetailPageProps = {
  params: {
    id: string;
  };
};

export default function ReportDetailPage({ params }: ReportDetailPageProps) {
  return (
    <h1 className="text-3xl font-semibold text-white">Report {params.id}</h1>
  );
}
