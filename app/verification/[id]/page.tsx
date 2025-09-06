import { VerificationDetailPage } from "@/components/verification-detail-page"

interface VerificationPageProps {
  params: {
    id: string
  }
}

export default function VerificationPage({ params }: VerificationPageProps) {
  return <VerificationDetailPage contractId={params.id} />
}
