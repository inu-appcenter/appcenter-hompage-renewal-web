import { activityApi } from 'entities/activity';
import { workShopApi } from 'entities/workshop';
import { ScrollToBottomButton } from 'entities/scroll';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BLUR_DATA_URL } from 'shared/constants/blur';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: '활동 | 인천대학교 앱센터',
    description: '앱센터에서 진행한 다양한 활동과 워크샵을 확인해보세요.',
    openGraph: {
      title: '활동 | 인천대학교 앱센터',
      description: '앱센터에서 진행한 다양한 활동과 워크샵을 확인해보세요.'
    }
  };
}

const byNewest = (a: { createdDate: string }, b: { createdDate: string }) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();

export async function ActivityListPage() {
  const [activities, workshops] = await Promise.all([activityApi.getAll(), workShopApi.getAll()]);

  return (
    <div className="flex flex-col items-center py-30 sm:py-40">
      <h1 className="font-product-design text-[1.5rem]/6 text-white sm:text-[4rem]/16">
        <span className="text-brand-primary-cta">A</span>ctivity
      </h1>

      <div className="mt-10 flex w-full flex-col gap-16 sm:mt-20 sm:gap-30">
        <ListSection id="activity" title="정기 활동">
          {[...activities].sort(byNewest).map((item) => (
            <li key={item.id}>
              <Link href={`/activity/${item.id}`}>
                <Card title={item.title} date={item.createdDate.slice(0, 10)} image={item.thumbnail} />
              </Link>
            </li>
          ))}
        </ListSection>

        <ListSection id="workshop" title="정기 워크샵">
          {[...workshops].sort(byNewest).map((item) => (
            <li key={item.id}>
              <Card title={item.title} date={item.eventDate} image={item.imageUrl} />
            </li>
          ))}
        </ListSection>
      </div>
      <ScrollToBottomButton />
    </div>
  );
}

const ListSection = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-4 sm:scroll-mt-44 sm:gap-10">
      <h2 className="text-fg-caption text-title-2 sm:text-title-1 sm:font-semibold">{title}</h2>
      <ul className="grid w-full grid-cols-2 gap-3 sm:gap-8 lg:grid-cols-3">{children}</ul>
    </section>
  );
};

const Card = ({ title, date, image }: { title: string; date: string; image: string }) => {
  return (
    <div className="group border-line-subtle/30 sm:border-line-subtle hover:bg-surface-card flex flex-col rounded-lg border p-2 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-white hover:shadow-lg sm:rounded-2xl sm:p-8">
      <div className="w-full overflow-hidden rounded-sm sm:rounded-2xl">
        <Image src={image} alt={title} width={0} height={0} quality={75} sizes="(max-width: 1023px) 50vw, 400px" className="h-auto w-full" placeholder="blur" blurDataURL={BLUR_DATA_URL} />
      </div>
      <div className="mt-2 flex flex-col gap-0.5 sm:mt-11 sm:gap-3">
        <h3 className="text-brand-primary-cta line-clamp-1 text-[0.75rem]/3 font-semibold sm:text-[1.75rem]/7">{title}</h3>
        <span className="text-[0.625rem]/2.5 font-semibold text-white sm:text-[1.25rem]/5">{date}</span>
      </div>
    </div>
  );
};
