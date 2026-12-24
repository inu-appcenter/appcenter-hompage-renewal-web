'use client';
import { Map, CustomOverlayMap, useKakaoLoader } from 'react-kakao-maps-sdk';
import { SectionTitle } from './Components';
import { Logo } from 'shared/icon/Logo';

const POSITION = { lat: 37.37658, lng: 126.6358 }; // 인천대학교 앱센터 위치

export const LocationSection = () => {
  const [loading] = useKakaoLoader({
    appkey: process.env.NEXT_PUBLIC_KAKAO_MAP_KEY || ''
  });

  return (
    <section id="location" className="flex flex-col gap-8 pt-35 pb-30 sm:h-screen sm:min-h-180 sm:gap-14 sm:pt-44 sm:pb-24">
      <div className="flex flex-col gap-4 sm:px-3">
        <SectionTitle title="Location" />
        <p className="text-fg-caption text-title-1 font-semibold">찾아오는 길</p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-10 sm:flex-row sm:items-center sm:gap-16">
        <div className="bg-surface-card relative h-70 w-full overflow-hidden rounded-2xl sm:h-full sm:min-w-0 sm:flex-1 sm:rounded-3xl">
          {loading ? (
            <div className="bg-surface-card h-full w-full animate-pulse" />
          ) : (
            <Map center={POSITION} style={{ width: '100%', height: '100%' }} level={3}>
              <CustomOverlayMap position={POSITION}>
                <div className="flex flex-col items-center">
                  <span className="bg-surface-base text-brand-primary-cta text-caption-2 mb-2 rounded-lg px-4 py-2 whitespace-nowrap shadow-lg">인천대학교 앱센터</span>
                  <div className="relative flex h-10 w-10 items-center justify-center">
                    <div className="bg-brand-primary-cta absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                    <div className="bg-surface-base relative flex h-10 w-10 items-center justify-center rounded-full shadow-md">
                      <Logo className="h-6 w-6" />
                    </div>
                  </div>
                </div>
              </CustomOverlayMap>
            </Map>
          )}
        </div>

        <dl className="flex flex-col gap-8 sm:grid sm:shrink-0 sm:grid-cols-[auto_auto] sm:gap-x-6 sm:gap-y-14">
          <div className="flex flex-col gap-2 sm:contents">
            <dt className="text-brand-primary-cta text-body-1 h-fit font-semibold whitespace-nowrap sm:flex sm:w-25 sm:justify-between sm:self-start">
              주소
              <span aria-hidden className="hidden sm:inline">
                |
              </span>
            </dt>
            <dd className="text-fg-primary text-body-3 sm:whitespace-nowrap">인천광역시 아카데미로119 4호관 정보전산원(BM컨텐츠관) 107호</dd>
          </div>

          <div className="flex flex-col gap-2 sm:contents">
            <dt className="text-brand-primary-cta text-body-1 h-fit font-semibold whitespace-nowrap sm:flex sm:w-25 sm:justify-between sm:self-start">
              오시는 길
              <span aria-hidden className="hidden sm:inline">
                |
              </span>
            </dt>
            <dd>
              <ul className="text-fg-primary text-body-3 flex flex-col gap-2 sm:whitespace-nowrap">
                <li className="flex items-center gap-2">
                  지하철 <span className="rounded-lg bg-sky-600 px-1.5 text-white">인천1</span> 인천대입구역 하차 후
                </li>
                <li>• 도보로 약 10분 소요</li>
                <li className="flex items-center gap-2">
                  • <span className="rounded-lg bg-blue-700 px-1.5 text-white">간선</span> 8, 16, 58 인천대정문 하차
                </li>
                <li className="flex items-center gap-2">
                  • <span className="rounded-lg bg-green-700 px-1.5 text-white">지선</span> 41, 46 인천대학교송도캠퍼스 하차
                </li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
