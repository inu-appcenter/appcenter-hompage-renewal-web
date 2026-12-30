import { Project } from 'entities/project';
import Link from 'next/link';
import Image from 'next/image';
import { Logo } from 'shared/icon/Logo';

export function ProjectCard({ data, className, isActive }: { data: Project; className?: string; isActive?: boolean }) {
  const imageArray = data.images ? Object.values(data.images) : [];

  return (
    <Link
      href={`/project/${data.id}`}
      className={`group bg-surface-base relative flex h-full flex-col gap-1 overflow-hidden rounded-lg border p-2 transition-all duration-500 sm:gap-4 sm:rounded-xl sm:border-2 sm:px-6 sm:py-5 ${
        isActive
          ? 'border-brand-primary-cta bg-surface-card -translate-y-2 shadow-[0px_0px_20px_0px_#57FF8544]'
          : 'border-line-subtle hover:border-brand-primary-cta hover:bg-surface-card hover:-translate-y-2 hover:shadow-[0px_0px_20px_0px_#57FF8544]'
      } ${className}`}
    >
      {imageArray[0] ? (
        <Image src={imageArray[0]} alt={`${data.title} 대표 이미지`} width={0} height={0} sizes="(max-width: 639px) 50vw, 410px" className="h-auto w-full rounded-md object-cover sm:rounded-xl" />
      ) : (
        <div className="bg-surface-base flex h-90 w-full items-center justify-center rounded-xl p-4">
          <Logo />
        </div>
      )}

      <div className="mt-3 grid grid-cols-1 gap-y-2 sm:grid-cols-[1fr_auto] sm:gap-x-2 sm:gap-y-0">
        <p className="text-brand-primary-cta line-clamp-1 truncate text-base/4 font-semibold sm:col-start-1 sm:row-start-1 sm:text-[1.375rem]/5.5">{data.title}</p>

        <p className="line-clamp-2 text-[0.75rem] font-semibold whitespace-normal text-white sm:col-span-2 sm:col-start-1 sm:row-start-2 sm:mt-2 sm:mb-10 sm:text-[1.25rem]">{data.subTitle}</p>

        <div className="flex items-center justify-end sm:col-start-2 sm:row-start-1">
          {data.isActive ? (
            <div
              className={`border-brand-primary-cta text-brand-primary-cta w-fit rounded-[1.75rem] border px-2 py-1 text-[0.5rem]/2 font-semibold whitespace-nowrap transition-all duration-300 sm:border-[1.6px] sm:py-1.5 sm:text-[1rem]/4 ${
                isActive ? 'bg-brand-primary-cta text-fg-on-brand' : 'group-hover:bg-brand-primary-cta group-hover:text-fg-on-brand'
              }`}
            >
              서비스 이용 가능
            </div>
          ) : (
            <div
              className={`border-line-muted w-fit rounded-[1.75rem] border-[1.6px] px-2 py-1 text-[0.5rem]/2 font-semibold whitespace-nowrap transition-all duration-300 sm:py-1.5 sm:text-[1rem]/4 ${
                isActive ? 'bg-surface-muted text-fg-on-brand' : 'text-fg-subtle group-hover:bg-surface-muted group-hover:text-fg-on-brand'
              }`}
            >
              서비스 종료
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
