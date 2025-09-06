import { DeveloperProfilePage } from "@/components/developer-profile-page"

export default function DeveloperProfile({ params }: { params: { address: string } }) {
  return <DeveloperProfilePage address={params.address} />
}
