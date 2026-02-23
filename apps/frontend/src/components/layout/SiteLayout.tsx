import { getGlobal } from "@/lib/getGlobal";
import Header from "@/components/common/Navbar";
import Footer from "@/components/layout/Footer";

export default async function SiteLayout({
  children,
  pageLayout,
}: {
  children: React.ReactNode;
  pageLayout?: any;
}) {
  const global = await getGlobal();

  const showHeader = pageLayout?.showHeader ?? true;
  const showFooter = pageLayout?.showFooter ?? true;

  return (
    <>
      {showHeader && <Header headerData={global.header} />}
      {children}
      {showFooter && <Footer footer={global.footer} />}
    </>
  );
}