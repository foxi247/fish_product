import Navbar from '@/components/website/Navbar'
import Footer from '@/components/website/Footer'
import AIChat from '@/components/website/AIChat'
import PresentationMode from '@/components/presentation/PresentationMode'

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <AIChat />
      <PresentationMode />
    </>
  )
}
