import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import { FullPageScroll } from 'widgets/scroll';

export function UserLayoutNoScrollAnimation({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-380 px-5 sm:max-w-none sm:px-[max(7.5rem,calc((100%-90rem)/2))]">{children}</main>
      <Footer />
    </>
  );
}

export function UserLayoutScrollAnimation({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <FullPageScroll header={<Header />}>
        <main className="mx-auto w-full max-w-380 overflow-x-clip px-5 sm:max-w-none sm:px-[max(7.5rem,calc((100%-90rem)/2))]">{children}</main>
        <Footer />
      </FullPageScroll>
    </>
  );
}
