import { memberApi } from 'entities/member';
import { ScrambleText } from 'shared/animation/ScrambleText';
import { MembersList } from './MembersList';
import { generationApi } from 'entities/generation/api';

export async function MembersPage() {
  const [data, memberData, generationData] = await Promise.all([memberApi.getStats(), memberApi.getMembersInfo(), generationApi.getGroupYears()]);

  const ABOUT = [
    { title: 'TOTAL MEMBERS', subNumber: data.totalMemberCount },
    { title: 'CURRENT GEN', subNumber: `${data.currentYear}TH` },
    { title: 'PARTS', subNumber: data.partCount },
    { title: 'LEADERS', subNumber: data.leaderCount }
  ];

  return (
    <>
      <section className="flex flex-col justify-end gap-10 pt-40 pb-16 sm:h-[65vh] sm:pt-0">
        <h1 aria-label="APP CENTER" className="text-brand-hero text-fg-secondary font-product-design pl-2 whitespace-nowrap uppercase">
          <span className="text-brand-primary-light">
            <ScrambleText text="M" />
          </span>
          <ScrambleText text="EMBERS" />
        </h1>
        <div className="flex flex-row gap-5 sm:gap-20">
          {ABOUT.map((item, index) => (
            <div key={index} className="text-body-3 flex flex-col gap-6">
              <span className="text-display-1 text-brand-primary-light font-tokyo">
                <ScrambleText text={item.subNumber.toString()} />
              </span>
              <span className="text-title-2 text-fg-faint">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      <MembersList initialMembers={memberData} generationData={generationData.yearList} />
    </>
  );
}
