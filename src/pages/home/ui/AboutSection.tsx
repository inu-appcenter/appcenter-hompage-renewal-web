import { ListButton, SectionTitle, ShuffleItem } from './Components';
import { memberApi } from 'entities/member';

export async function AboutSection() {
  const data = await memberApi.getStats();

  const ABOUT = [
    { title: '창립 연도', subNumber: new Date().getFullYear() - Math.trunc(data.currentYear) },
    { title: '누적 멤버 수', subNumber: data.totalMemberCount, smallSubtitle: '+' },
    { title: '출시한 서비스 수', subNumber: data.projectCount, smallSubtitle: '+' },
    { title: '전공취업동아리 수상', subNumber: 3, smallSubtitle: '년 연속' }
  ];

  return (
    <section id="about" className="relative flex flex-col justify-center gap-10 py-20 sm:min-h-screen sm:gap-14 sm:pt-44 sm:pb-24">
      <div className="flex flex-col gap-6 sm:gap-5 sm:px-3">
        <div className="flex w-full items-center justify-between gap-4">
          <SectionTitle title="about" />
          <ListButton href="/members" text="멤버 보기" />
        </div>
        <p className="text-fg-caption text-body-4 sm:text-body-1 break-keep">
          오랫동안 사용되어 온 앱센터가 정보전산원 산하 AI 빅데이터 센터 소속 <span className="text-brand-primary-cta">IT 이노베이션 랩</span>으로 명칭이 변경되었습니다.
          <br />
          <br className="sm:hidden" />
          저희는 활동에 필요한 비용의 일부를 소속 기관으로부터 지원받고 있습니다.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-16">
        {ABOUT.map((data, index) => (
          <ShuffleItem key={index} index={index} title={data.title} subNumber={data.subNumber} smallSubtitle={data.smallSubtitle} />
        ))}
      </ul>
    </section>
  );
}
