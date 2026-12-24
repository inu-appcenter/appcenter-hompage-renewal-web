import { ListButton, SectionTitle, ShuffleItem } from './Components';
import { memberApi } from 'entities/member';

export async function AboutSection() {
  const data = await memberApi.getStats();

  const ABOUT = [
    { title: '창립연도', subNumber: new Date().getFullYear() - Math.trunc(data.currentYear) },
    { title: '누적 멤버 수', subNumber: data.totalMemberCount, smallSubtitle: '+' },
    { title: '출시한 서비스 수', subNumber: data.projectCount, smallSubtitle: '+' },
    { title: '전공취업동아리 수상', subNumber: 3, smallSubtitle: '년 연속' }
  ];

  return (
    <section id="about" className="relative flex h-[45vh] flex-col justify-end gap-8 sm:h-auto sm:min-h-screen sm:justify-center sm:gap-14 sm:pt-44 sm:pb-24">
      <div className="flex w-full items-end justify-between gap-4">
        <div className="flex flex-col gap-4">
          <SectionTitle title="about" />
          <p className="text-fg-caption hidden text-xl/8 font-semibold sm:block">
            오랫동안 사용되어 온 앱센터가 정보전산원 산하 AI 빅데이터 센터 소속 <span className="text-brand-primary-cta">IT 이노베이션 랩</span>으로 명칭이 변경되었습니다.
            <br />
            저희는 활동에 필요한 비용의 일부를 소속 기관으로부터 지원받고 있습니다.
          </p>
        </div>
        <ListButton href="/members" text="멤버 보기" />
      </div>
      <ul className="grid grid-cols-2 justify-between gap-4 sm:grid-cols-4 sm:gap-20">
        {ABOUT.map((data, index) => (
          <ShuffleItem key={index} index={index} title={data.title} subNumber={data.subNumber} smallSubtitle={data.smallSubtitle} />
        ))}
      </ul>
    </section>
  );
}
