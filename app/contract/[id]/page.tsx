import { ContractDetailPage } from "@/components/contract-detail-page"

interface ContractPageProps {
  params: {
    id: string
  }
}

export default function ContractPage({ params }: ContractPageProps) {
  return <ContractDetailPage contractId={params.id} />
}
